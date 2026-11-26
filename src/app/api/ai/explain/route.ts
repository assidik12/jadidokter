import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { streamText } from "ai";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  buildAnatomySystemPrompt,
  buildMockExplanation,
} from "@/lib/ai/prompts";
import { db } from "@/lib/db";
import { findAnyMockHotspotByMesh } from "@/lib/mock/modulesRegistry";
import { checkRateLimit } from "@/lib/rateLimit";
import { getRedisClient } from "@/lib/redis";
import type { CameraPosition, OrganHotspotDTO } from "@/types/anatomy";

const explainRequestSchema = z.object({
  meshName: z.string().trim().min(1, "Nama mesh organ wajib disertakan."),
  level: z.enum(["SMP", "SMA"], {
    message: "Jenjang edukasi harus bernilai SMP atau SMA.",
  }),
  question: z
    .string()
    .trim()
    .max(500, "Pertanyaan maksimal 500 karakter.")
    .optional(),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(2000),
      })
    )
    .max(10, "Riwayat percakapan maksimal 10 pesan terakhir.")
    .optional()
    .default([]),
});

function encodeSseEvent(payload: Record<string, unknown>): Uint8Array {
  return new TextEncoder().encode(`data: ${JSON.stringify(payload)}\n\n`);
}

function createSseStreamResponse(
  producer: (controller: ReadableStreamDefaultController<Uint8Array>) => Promise<void>
): Response {
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        await producer(controller);
      } catch {
        controller.enqueue(
          encodeSseEvent({
            delta:
              "\n\nMaaf, terjadi gangguan saat memproses penjelasan AI Tutor. Silakan coba lagi.",
          })
        );
        controller.enqueue(encodeSseEvent({ done: true, cached: false }));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

async function resolveGroundTruthHotspot(
  meshName: string
): Promise<OrganHotspotDTO | null> {
  if (process.env.DATABASE_URL) {
    try {
      const record = await db.organHotspot.findFirst({
        where: { meshName },
      });
      if (record) {
        return {
          id: record.id,
          meshName: record.meshName,
          nameId: record.nameId,
          nameLatin: record.nameLatin,
          summarySmp: record.summarySmp,
          summarySma: record.summarySma,
          cameraPosJson: record.cameraPosJson as unknown as CameraPosition,
        };
      }
    } catch {
      // Fallback to mock ground-truth metadata during local Sprint 1 dev
    }
  }

  return findAnyMockHotspotByMesh(meshName) ?? null;
}

export async function POST(request: Request) {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  const rateLimit = await checkRateLimit(clientIp, 20, 60);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: `Terlalu banyak permintaan ke AI Tutor. Silakan tunggu ${rateLimit.resetInSeconds} detik sebelum mencoba lagi.`,
        code: "RATE_LIMIT_EXCEEDED",
      },
      { status: 429 }
    );
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        error: "Format JSON permintaan tidak valid.",
        code: "INVALID_JSON",
      },
      { status: 400 }
    );
  }

  const parsed = explainRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Permintaan tidak valid.",
        code: "VALIDATION_ERROR",
      },
      { status: 400 }
    );
  }

  const { meshName, level, question, history } = parsed.data;
  const hotspot = await resolveGroundTruthHotspot(meshName);

  if (!hotspot) {
    return NextResponse.json(
      {
        error: `Struktur anatomi "${meshName}" tidak terdaftar pada data modul terverifikasi.`,
        code: "HOTSPOT_NOT_FOUND",
      },
      { status: 404 }
    );
  }

  const isStandardExplain = !question && history.length === 0;
  const cacheKey = `ai:explain:${meshName}:${level}`;
  const redis = getRedisClient();

  if (isStandardExplain && redis) {
    try {
      const cachedText = await redis.get(cacheKey);
      if (cachedText) {
        return createSseStreamResponse(async (controller) => {
          controller.enqueue(encodeSseEvent({ delta: cachedText }));
          controller.enqueue(encodeSseEvent({ done: true, cached: true }));
        });
      }
    } catch {
      // Continue without cache if Redis is temporarily unavailable
    }
  }

  const apiKey =
    process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (!apiKey) {
    const mockText = buildMockExplanation(level, hotspot, question);
    const words = mockText.split(" ");

    return createSseStreamResponse(async (controller) => {
      for (let i = 0; i < words.length; i += 4) {
        const slice = words.slice(i, i + 4).join(" ");
        const suffix = i + 4 < words.length ? " " : "";
        controller.enqueue(encodeSseEvent({ delta: `${slice}${suffix}` }));
        await new Promise((resolve) => setTimeout(resolve, 25));
      }
      controller.enqueue(encodeSseEvent({ done: true, cached: false }));
    });
  }

  const googleProvider = createGoogleGenerativeAI({ apiKey });
  const systemPrompt = buildAnatomySystemPrompt(level, hotspot);
  const userPrompt = question
    ? question
    : `Jelaskan secara ringkas dan edukatif tentang ${hotspot.nameId} (${hotspot.nameLatin}) untuk jenjang ${level}.`;

  const result = streamText({
    model: googleProvider("gemini-2.5-flash"),
    system: systemPrompt,
    messages: [
      ...history.map((item) => ({
        role: item.role,
        content: item.content,
      })),
      {
        role: "user" as const,
        content: userPrompt,
      },
    ],
  });

  return createSseStreamResponse(async (controller) => {
    let fullResponse = "";

    for await (const chunk of result.textStream) {
      if (chunk) {
        fullResponse += chunk;
        controller.enqueue(encodeSseEvent({ delta: chunk }));
      }
    }

    if (isStandardExplain && redis && fullResponse.trim().length > 0) {
      try {
        await redis.set(cacheKey, fullResponse, "EX", 60 * 60 * 24 * 7);
      } catch {
        // Non-blocking cache write failure
      }
    }

    controller.enqueue(encodeSseEvent({ done: true, cached: false }));
  });
}
