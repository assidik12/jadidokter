"use client";

export interface TtsSpeakOptions {
  onLoading?: () => void;
  onPlaying?: () => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

/**
 * Normalizes markdown and common medical/anatomy symbols into clean
 * Indonesian prose to save ElevenLabs characters and improve pronunciation.
 */
export function cleanTextForSpeech(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s*[-*•]\s+/gm, "")
    .replace(/O₂/g, "oksigen")
    .replace(/CO₂/g, "karbon dioksida")
    .replace(/\bO2\b/g, "oksigen")
    .replace(/\bCO2\b/g, "karbon dioksida")
    .replace(/\s*·\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

function speakWithWebSpeechFallback(
  cleanedText: string,
  options?: TtsSpeakOptions
): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return false;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(cleanedText);
  utterance.lang = "id-ID";

  const voices = window.speechSynthesis.getVoices();
  const idVoices = voices.filter((v) => v.lang.toLowerCase().startsWith("id"));
  const preferred =
    idVoices.find((v) => {
      const n = v.name.toLowerCase();
      return n.includes("google") || n.includes("microsoft");
    }) ?? idVoices[0];
  if (preferred) {
    utterance.voice = preferred;
  }

  utterance.onend = () => options?.onEnd?.();
  utterance.onerror = () =>
    options?.onError?.("Gagal memutar suara narasi browser.");

  options?.onPlaying?.();
  window.speechSynthesis.speak(utterance);
  return true;
}

class TTSManager {
  private audioCache = new Map<string, string>();
  private currentAudio: HTMLAudioElement | null = null;
  private abortController: AbortController | null = null;

  public isSupported(): boolean {
    return (
      typeof window !== "undefined" &&
      (typeof Audio !== "undefined" || "speechSynthesis" in window)
    );
  }

  public stop(): void {
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }

    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio.onended = null;
      this.currentAudio.onerror = null;
      this.currentAudio = null;
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  public speak(text: string, options?: TtsSpeakOptions): void {
    if (!this.isSupported()) {
      options?.onError?.("Pemutaran audio tidak didukung di browser ini.");
      return;
    }

    const cleaned = cleanTextForSpeech(text);
    if (!cleaned) {
      options?.onEnd?.();
      return;
    }

    this.stop();

    const playBlobUrl = (blobUrl: string) => {
      const audio = new Audio(blobUrl);
      this.currentAudio = audio;
      audio.onended = () => {
        if (this.currentAudio === audio) {
          this.currentAudio = null;
        }
        options?.onEnd?.();
      };
      audio.onerror = () => {
        if (this.currentAudio === audio) {
          this.currentAudio = null;
        }
        options?.onError?.("Gagal memutar audio narasi.");
      };
      options?.onPlaying?.();
      void audio.play().catch(() => {
        if (this.currentAudio === audio) {
          this.currentAudio = null;
        }
        options?.onError?.("Browser memblokir pemutaran audio otomatis.");
      });
    };

    const cachedUrl = this.audioCache.get(cleaned);
    if (cachedUrl) {
      playBlobUrl(cachedUrl);
      return;
    }

    const controller = new AbortController();
    this.abortController = controller;
    options?.onLoading?.();

    fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: cleaned.slice(0, 2500) }),
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) {
          const payload = (await res.json().catch(() => null)) as {
            error?: string;
          } | null;
          const err = new Error(
            payload?.error ?? "Gagal menghasilkan suara ElevenLabs."
          ) as Error & { status?: number };
          err.status = res.status;
          throw err;
        }
        return res.blob();
      })
      .then((blob) => {
        if (controller.signal.aborted) return;
        const blobUrl = URL.createObjectURL(blob);
        this.audioCache.set(cleaned, blobUrl);
        this.abortController = null;
        playBlobUrl(blobUrl);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        this.abortController = null;

        const status = (err as { status?: number })?.status;
        if (
          (status === 402 || status === 429 || status === 503) &&
          speakWithWebSpeechFallback(cleaned, options)
        ) {
          return;
        }

        options?.onError?.(
          err instanceof Error
            ? err.message
            : "Terjadi kendala saat memuat suara ElevenLabs."
        );
      });
  }
}

export const ttsManager = new TTSManager();
