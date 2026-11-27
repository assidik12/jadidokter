"use client";

import { Bot, Send, Sparkles, Square, Volume2 } from "lucide-react";
import {
  type FormEvent,
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { FormattedAIText } from "@/components/hud/FormattedAIText";
import { getStructureBadge, shortName } from "@/components/hud/anatomyMeta";
import { ttsManager } from "@/lib/audio/ttsManager";
import { useGameStore } from "@/stores/useGameStore";
import type { OrganHotspotDTO } from "@/types/anatomy";

function subscribeNoop() {
  return () => {};
}

interface AITutorPanelProps {
  hotspots: OrganHotspotDTO[];
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

/**
 * Docked AI tutor. Parent should pass `key={selectedMesh}` so the chat
 * resets whenever a different structure is selected.
 */
export function AITutorPanel({ hotspots }: AITutorPanelProps) {
  const selectedMesh = useGameStore((s) => s.selectedMesh);
  const educationLevel = useGameStore((s) => s.educationLevel);
  const setEducationLevel = useGameStore((s) => s.setEducationLevel);
  const isMuted = useGameStore((s) => s.isMuted);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [cachedHint, setCachedHint] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [ttsLoadingId, setTtsLoadingId] = useState<string | null>(null);
  const [autoRead, setAutoRead] = useState(false);

  const ttsSupported = useSyncExternalStore(
    subscribeNoop,
    () => ttsManager.isSupported(),
    () => false
  );

  useEffect(() => {
    return () => {
      ttsManager.stop();
    };
  }, []);

  const startSpeaking = useCallback((id: string, text: string) => {
    setErrorMsg(null);
    ttsManager.speak(text, {
      onLoading: () => {
        setTtsLoadingId(id);
        setSpeakingId(null);
      },
      onPlaying: () => {
        setTtsLoadingId((cur) => (cur === id ? null : cur));
        setSpeakingId(id);
      },
      onEnd: () => {
        setTtsLoadingId((cur) => (cur === id ? null : cur));
        setSpeakingId((cur) => (cur === id ? null : cur));
      },
      onError: (message) => {
        setTtsLoadingId((cur) => (cur === id ? null : cur));
        setSpeakingId((cur) => (cur === id ? null : cur));
        setErrorMsg(message);
      },
    });
  }, []);

  const handleToggleSpeak = useCallback(
    (id: string, text: string) => {
      if (speakingId === id || ttsLoadingId === id) {
        ttsManager.stop();
        setSpeakingId(null);
        setTtsLoadingId(null);
        return;
      }
      startSpeaking(id, text);
    },
    [speakingId, ttsLoadingId, startSpeaking]
  );

  const hotspot = hotspots.find((h) => h.meshName === selectedMesh);
  const badge = hotspot ? getStructureBadge(hotspot) : null;

  const ask = async (question?: string) => {
    if (!selectedMesh || loading) return;

    const history = messages.filter((m) => m.content.trim()).slice(-10);
    const base: ChatMessage[] = question
      ? [...history, { role: "user", content: question }]
      : history;

    setLoading(true);
    setErrorMsg(null);
    setCachedHint(false);
    setMessages([...base, { role: "assistant", content: "" }]);

    try {
      const res = await fetch("/api/ai/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          meshName: selectedMesh,
          level: educationLevel,
          question,
          history,
        }),
      });

      if (!res.ok || !res.body) {
        const errPayload = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(
          errPayload?.error ?? "Gagal menghubungi AI Tutor. Silakan coba lagi."
        );
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const blocks = buffer.split("\n\n");
        buffer = blocks.pop() ?? "";

        for (const block of blocks) {
          const dataLine = block
            .split("\n")
            .find((line) => line.startsWith("data: "));
          if (!dataLine) continue;

          const payload = JSON.parse(dataLine.slice(6)) as {
            delta?: string;
            done?: boolean;
            cached?: boolean;
          };

          if (payload.delta) {
            accumulated += payload.delta;
            setMessages([
              ...base,
              { role: "assistant", content: accumulated },
            ]);
          }
          if (payload.done && payload.cached) {
            setCachedHint(true);
          }
        }
      }

      if (accumulated.trim() && autoRead && !isMuted && ttsSupported) {
        startSpeaking(`msg-${base.length}`, accumulated);
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Terjadi kendala saat memuat penjelasan AI."
      );
      setMessages(base);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput("");
    void ask(trimmed);
  };

  const name = hotspot ? shortName(hotspot.nameId) : "";
  const chips = hotspot
    ? [
        `Apa fungsi ${name}?`,
        `Apa fakta klinis tentang ${name}?`,
        `Apa bedanya dengan struktur di dekatnya?`,
      ]
    : [];

  return (
    <section
      aria-label="AI Medical Tutor"
      className="flex min-h-[480px] flex-col gap-4 overflow-hidden rounded-3xl border border-line bg-white p-6 lg:h-full lg:min-h-0 lg:flex-1"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-[15px] font-bold">
          <Bot className="h-4 w-4 text-crimson" />
          AI Medical Tutor
        </span>
        <div className="flex items-center gap-2">
          {ttsSupported && (
            <button
              type="button"
              aria-pressed={autoRead}
              onClick={() => setAutoRead((prev) => !prev)}
              title="Bacakan jawaban AI otomatis"
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition ${
                autoRead
                  ? "border-crimson bg-rose-soft text-crimson-dark"
                  : "border-line bg-cream text-muted hover:text-ink"
              }`}
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Auto Suara</span>
            </button>
          )}
          <div
            role="group"
            aria-label="Jenjang pendidikan"
            className="flex rounded-full bg-sand p-1 text-[13px] font-semibold"
          >
            {(["SMP", "SMA"] as const).map((level) => (
              <button
                key={level}
                type="button"
                aria-pressed={educationLevel === level}
                onClick={() => setEducationLevel(level)}
                className={`min-h-10 rounded-full px-4 transition ${
                  educationLevel === level
                    ? "bg-ink text-cream"
                    : "text-muted hover:text-ink"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-1">
        {hotspot && badge ? (
          <>
            <div>
              <h2 className="font-serif text-[28px] font-semibold leading-tight">
                {name}
              </h2>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <span className="text-[15px] italic text-teal">
                  {hotspot.nameLatin}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${badge.pillClass}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${badge.dotClass}`} />
                  {badge.label}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-[15px] leading-[1.65] text-muted">
                {educationLevel === "SMP"
                  ? hotspot.summarySmp
                  : hotspot.summarySma}
              </p>
              {ttsSupported && (
                <button
                  type="button"
                  onClick={() => {
                    const summary =
                      educationLevel === "SMP"
                        ? hotspot.summarySmp
                        : hotspot.summarySma;
                    handleToggleSpeak("summary", `${name}. ${summary}`);
                  }}
                  className={`inline-flex min-h-8 items-center gap-1.5 self-start rounded-full border px-3 text-xs font-semibold transition ${
                    speakingId === "summary" || ttsLoadingId === "summary"
                      ? "border-crimson bg-rose-soft text-crimson-dark"
                      : "border-line bg-cream text-ink hover:border-crimson"
                  }`}
                >
                  {ttsLoadingId === "summary" ? (
                    <>
                      <Volume2 className="h-3.5 w-3.5 animate-pulse text-crimson" />
                      Memuat suara…
                    </>
                  ) : speakingId === "summary" ? (
                    <>
                      <Square className="h-3 w-3 fill-current" />
                      Hentikan suara
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5 text-crimson" />
                      Bacakan ringkasan
                    </>
                  )}
                </button>
              )}
            </div>

            {messages.length === 0 && (
              <button
                type="button"
                onClick={() => void ask()}
                disabled={loading}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-[1.5px] border-crimson px-4 text-sm font-semibold text-crimson transition hover:bg-rose-soft disabled:opacity-50"
              >
                <Sparkles className="h-4 w-4" />
                Jelaskan lebih dalam dengan AI
              </button>
            )}

            {messages.length > 0 && (
              <div className="flex flex-col gap-3">
                {cachedHint && (
                  <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#E4F1E8] px-2.5 py-1 text-[11px] font-semibold text-[#1E6B3A]">
                    <Sparkles className="h-3 w-3" />
                    Dijawab cepat dari cache terverifikasi
                  </span>
                )}
                {messages.map((msg, idx) =>
                  msg.role === "user" ? (
                    <div
                      key={`u-${idx}`}
                      className="ml-8 whitespace-pre-wrap rounded-2xl bg-ink px-4 py-2.5 text-sm font-medium text-cream"
                    >
                      {msg.content}
                    </div>
                  ) : (
                    <div
                      key={`a-${idx}`}
                      className="mr-2 rounded-2xl border border-line bg-cream/60 p-4"
                    >
                      {msg.content ? (
                        <div className="flex flex-col gap-2.5">
                          <FormattedAIText text={msg.content} />
                          {ttsSupported &&
                            !(loading && idx === messages.length - 1) && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleToggleSpeak(`msg-${idx}`, msg.content)
                                }
                                className={`inline-flex min-h-8 items-center gap-1.5 self-start rounded-full border px-3 text-xs font-semibold transition ${
                                  speakingId === `msg-${idx}` ||
                                  ttsLoadingId === `msg-${idx}`
                                    ? "border-crimson bg-rose-soft text-crimson-dark"
                                    : "border-line bg-white text-ink hover:border-crimson"
                                }`}
                              >
                                {ttsLoadingId === `msg-${idx}` ? (
                                  <>
                                    <Volume2 className="h-3.5 w-3.5 animate-pulse text-crimson" />
                                    Memuat suara…
                                  </>
                                ) : speakingId === `msg-${idx}` ? (
                                  <>
                                    <Square className="h-3 w-3 fill-current" />
                                    Hentikan
                                  </>
                                ) : (
                                  <>
                                    <Volume2 className="h-3.5 w-3.5 text-crimson" />
                                    Bacakan
                                  </>
                                )}
                              </button>
                            )}
                        </div>
                      ) : (
                        <span className="text-sm text-muted">
                          {loading ? "Menyusun penjelasan…" : ""}
                        </span>
                      )}
                    </div>
                  )
                )}
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl bg-rose-soft p-3.5 text-sm text-[#5A1317]"
              >
                {errorMsg}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {chips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => void ask(chip)}
                  disabled={loading}
                  className="min-h-11 rounded-full border border-line bg-white px-3.5 text-[13px] font-medium transition hover:border-crimson disabled:opacity-50"
                >
                  {chip}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-2xl bg-cream/60 p-6 text-center">
            <span className="font-serif text-xl font-semibold">
              Pilih sebuah struktur
            </span>
            <p className="max-w-[300px] text-[15px] leading-relaxed text-muted">
              Klik bagian pada model 3D atau pilih dari daftar di samping untuk
              melihat nama Indonesia, istilah Latin, dan penjelasannya.
            </p>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-auto flex flex-col gap-2">
        <div className="flex gap-2.5">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Pertanyaan untuk AI Tutor"
            placeholder={
              hotspot
                ? "Tanyakan fungsi atau istilah klinis…"
                : "Pilih struktur terlebih dahulu…"
            }
            disabled={!hotspot || loading}
            className="min-h-12 flex-1 rounded-xl border border-line bg-white px-4 text-[15px] placeholder:text-muted/70 focus:border-crimson focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            aria-label="Kirim pertanyaan"
            disabled={!hotspot || loading || input.trim().length === 0}
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-crimson text-white transition hover:bg-crimson-dark disabled:opacity-40"
          >
            <Send className="h-[18px] w-[18px]" />
          </button>
        </div>
        <p className="text-[11px] text-muted">
          Untuk tujuan edukasi pra-kedokteran, bukan alat diagnosis medis.
        </p>
      </form>
    </section>
  );
}
