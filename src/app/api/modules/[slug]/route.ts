import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import {
  ALL_MOCK_MODULES,
  getMockModulePayloadBySlug,
} from "@/lib/mock/modulesRegistry";
import type {
  CameraPosition,
  ModulePayloadResponse,
  QuizQuestionDTO,
} from "@/types/anatomy";

const slugParamsSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, "Slug modul tidak boleh kosong.")
    .regex(/^[a-z0-9-]+$/, "Format slug modul tidak valid."),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const rawParams = await context.params;
  const parsed = slugParamsSchema.safeParse(rawParams);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Slug modul tidak valid.",
        code: "VALIDATION_ERROR",
      },
      { status: 400 }
    );
  }

  const { slug } = parsed.data;
  const mockPayload = getMockModulePayloadBySlug(slug);

  // Try database first when DATABASE_URL is configured; fall back to local mock registry
  if (process.env.DATABASE_URL) {
    try {
      const dbModule = await db.anatomyModule.findUnique({
        where: { slug },
        include: {
          hotspots: true,
          questions: {
            select: {
              id: true,
              questionText: true,
              type: true,
            },
          },
        },
      });

      if (dbModule && dbModule.hotspots.length > 0) {
        const mockHotspotMap = new Map(
          (mockPayload?.hotspots ?? []).map((h) => [h.meshName, h])
        );

        const payload: ModulePayloadResponse = {
          module: {
            id: dbModule.id,
            slug: dbModule.slug,
            titleId: dbModule.titleId,
            glbUrl: dbModule.glbUrl,
            difficulty: dbModule.difficulty,
            orderIndex: dbModule.orderIndex,
          },
          hotspots: dbModule.hotspots.map((hotspot) => {
            const enrichment = mockHotspotMap.get(hotspot.meshName);
            return {
              id: hotspot.id,
              meshName: hotspot.meshName,
              nameId: hotspot.nameId,
              nameLatin: hotspot.nameLatin,
              summarySmp: hotspot.summarySmp,
              summarySma: hotspot.summarySma,
              cameraPosJson: hotspot.cameraPosJson as unknown as CameraPosition,
              category: enrichment?.category,
              bloodType: enrichment?.bloodType,
              abbreviation: enrichment?.abbreviation,
              physiologicalTag: enrichment?.physiologicalTag,
            };
          }),
          questions: dbModule.questions.map(
            (q): QuizQuestionDTO => ({
              id: q.id,
              questionText: q.questionText,
              type: q.type,
            })
          ),
        };

        return NextResponse.json(payload);
      }
    } catch {
      // Fallback to mock registry if database is unreachable
    }
  }

  if (!mockPayload) {
    const availableSlugs = ALL_MOCK_MODULES.map((m) => m.module.slug).join(", ");
    return NextResponse.json(
      {
        error: `Modul anatomi "${slug}" belum tersedia. Modul aktif saat ini: ${availableSlugs}.`,
        code: "MODULE_NOT_FOUND",
      },
      { status: 404 }
    );
  }

  return NextResponse.json(mockPayload);
}
