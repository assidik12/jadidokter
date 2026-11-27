import { NextResponse } from "next/server";
import { z } from "zod";

const ttsRequestSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, "Teks narasi tidak boleh kosong.")
    .max(2500, "Teks narasi maksimal 2500 karakter."),
  voiceId: z.string().trim().min(1).max(100).optional(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Payload JSON tidak valid.", code: "INVALID_JSON" },
      { status: 400 }
    );
  }

  const parsed = ttsRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? "Permintaan TTS tidak valid.",
        code: "VALIDATION_ERROR",
      },
      { status: 400 }
    );
  }

  const apiKey = process.env.ELEVENLABS_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        error: "ELEVENLABS_API_KEY belum diisi di .env.local.",
        code: "TTS_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const voiceId =
    parsed.data.voiceId ||
    process.env.ELEVENLABS_VOICE_ID?.trim() ||
    "EXAVITQu4vr4xnSDxMaL";
  const modelId =
    process.env.ELEVENLABS_MODEL_ID?.trim() || "eleven_flash_v2_5";

  try {
    const upstream = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`,
      {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
        },
        body: JSON.stringify({
          text: parsed.data.text,
          model_id: modelId,
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
          },
        }),
      }
    );

    if (!upstream.ok) {
      const errBody = (await upstream.json().catch(() => null)) as {
        detail?: { message?: string } | string;
      } | null;
      const upstreamDetail =
        typeof errBody?.detail === "string"
          ? errBody.detail
          : errBody?.detail?.message;

      let friendlyMsg = "Gagal menghasilkan suara dari ElevenLabs.";
      if (upstream.status === 401) {
        friendlyMsg = "ELEVENLABS_API_KEY tidak valid atau kedaluwarsa.";
      } else if (upstream.status === 402) {
        friendlyMsg = upstreamDetail
          ? `Voice/model ElevenLabs memerlukan paket berbayar atau kuota karakter habis (${upstreamDetail}).`
          : "Voice/model ElevenLabs memerlukan paket berbayar atau kuota karakter habis.";
      } else if (upstream.status === 429) {
        friendlyMsg = "Kuota karakter ElevenLabs habis atau terlalu banyak permintaan.";
      }
      return NextResponse.json(
        { error: friendlyMsg, code: "UPSTREAM_TTS_ERROR" },
        { status: upstream.status }
      );
    }

    const audioBuffer = await upstream.arrayBuffer();
    return new Response(audioBuffer, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "private, max-age=3600",
      },
    });
  } catch {
    return NextResponse.json(
      {
        error: "Tidak dapat terhubung ke layanan ElevenLabs.",
        code: "NETWORK_ERROR",
      },
      { status: 502 }
    );
  }
}
