"use client";

import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { shortName } from "@/components/hud/anatomyMeta";
import { soundManager } from "@/lib/audio/soundManager";
import { useGameStore } from "@/stores/useGameStore";
import type {
  OrganHotspotDTO,
  QuizQuestionDTO,
  QuizSubmitResponse,
} from "@/types/anatomy";

interface QuizOverlayProps {
  moduleId: string;
  questions: QuizQuestionDTO[];
  hotspots: OrganHotspotDTO[];
}

export function QuizOverlay({
  moduleId,
  questions,
  hotspots,
}: QuizOverlayProps) {
  const gameMode = useGameStore((s) => s.gameMode);
  const selectedMesh = useGameStore((s) => s.selectedMesh);
  const quizAnswers = useGameStore((s) => s.quizAnswers);
  const recordQuizAnswer = useGameStore((s) => s.recordQuizAnswer);
  const setScore = useGameStore((s) => s.setScore);
  const addXp = useGameStore((s) => s.addXp);
  const resetQuiz = useGameStore((s) => s.resetQuiz);
  const setGameMode = useGameStore((s) => s.setGameMode);
  const setSelectedMesh = useGameStore((s) => s.setSelectedMesh);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<QuizSubmitResponse | null>(null);
  const [minimized, setMinimized] = useState(false);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (gameMode === "QUIZ" && currentQuestion && selectedMesh && !result) {
      recordQuizAnswer(currentQuestion.id, selectedMesh);
    }
  }, [gameMode, currentQuestion, selectedMesh, result, recordQuizAnswer]);

  if (gameMode !== "QUIZ" || questions.length === 0) {
    return null;
  }

  const chosenMesh = currentQuestion ? quizAnswers[currentQuestion.id] : undefined;
  const chosenHotspot = hotspots.find((h) => h.meshName === chosenMesh);
  const allAnswered = questions.every((q) => Boolean(quizAnswers[q.id]));

  const handleSubmitQuiz = async () => {
    if (!allAnswered || submitting) return;
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          moduleId,
          answers: questions.map((q) => ({
            qId: q.id,
            selectedMesh: quizAnswers[q.id],
          })),
        }),
      });

      if (!res.ok) {
        const errPayload = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(
          errPayload?.error ?? "Gagal mengirim jawaban kuis. Coba lagi."
        );
      }

      const data = (await res.json()) as QuizSubmitResponse;
      setResult(data);
      setScore(data.score);
      addXp(data.xpEarned);

      if (data.score >= 80) {
        soundManager.playLevelUp();
      } else if (data.correctCount > 0) {
        soundManager.playCorrect();
      } else {
        soundManager.playWrong();
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Terjadi kesalahan saat menilai kuis."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleRestart = () => {
    resetQuiz();
    setResult(null);
    setCurrentIndex(0);
    setSelectedMesh(null);
  };

  const primaryButton =
    "inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold transition disabled:opacity-40";

  return (
    <div className="pointer-events-auto absolute inset-x-2.5 top-11 z-20 rounded-2xl bg-cream/95 p-3.5 text-ink shadow-xl backdrop-blur sm:inset-x-auto sm:left-3 sm:top-12 sm:w-[330px] sm:p-4">
      {!result && currentQuestion ? (
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-crimson">
              <HelpCircle className="h-3.5 w-3.5" />
              Misi · {currentIndex + 1}/{questions.length}
            </span>
            <button
              type="button"
              onClick={() => setMinimized((prev) => !prev)}
              aria-label={minimized ? "Perluas kartu kuis" : "Kecilkan kartu kuis"}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-sand text-ink hover:bg-line"
            >
              {minimized ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronUp className="h-4 w-4" />
              )}
            </button>
          </div>
          {!minimized && (
            <>

          <p className="mt-2 text-[15px] font-medium leading-relaxed">
            {currentQuestion.questionText}
          </p>

          <div className="mt-3 rounded-xl border border-line bg-white px-3.5 py-2.5 text-[13px] text-muted">
            Pilihanmu saat ini:{" "}
            <strong className="text-ink">
              {chosenHotspot
                ? `${shortName(chosenHotspot.nameId)} (${chosenHotspot.nameLatin})`
                : "Klik struktur pada model 3D"}
            </strong>
          </div>

          {errorMsg && (
            <p role="alert" className="mt-2 text-[13px] text-crimson-dark">
              {errorMsg}
            </p>
          )}

          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className={`${primaryButton} border border-line bg-white hover:bg-sand`}
            >
              Sebelumnya
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                disabled={!chosenMesh}
                onClick={() => {
                  setSelectedMesh(null);
                  setCurrentIndex((i) => i + 1);
                }}
                className={`${primaryButton} bg-ink text-cream hover:opacity-90`}
              >
                Soal berikutnya
              </button>
            ) : (
              <button
                type="button"
                disabled={!allAnswered || submitting}
                onClick={handleSubmitQuiz}
                className={`${primaryButton} bg-crimson text-white hover:bg-crimson-dark`}
              >
                {submitting ? "Menilai…" : "Kumpulkan jawaban"}
              </button>
            )}
          </div>
            </>
          )}
        </div>
      ) : result ? (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-crimson" />
              <h3 className="font-serif text-xl font-semibold">
                Hasil misi diagnostik
              </h3>
            </div>
            <span className="rounded-full bg-rose-soft px-3 py-1.5 text-[13px] font-bold text-crimson-dark">
              Skor {result.score}% · +{result.xpEarned} XP
            </span>
          </div>

          {result.badgeUnlocked && (
            <p className="mt-2.5 rounded-xl bg-[#E4F1E8] px-3.5 py-2 text-[13px] font-semibold text-[#1E6B3A]">
              Lencana terbuka: {result.badgeUnlocked}
            </p>
          )}

          <div className="mt-3 max-h-48 space-y-2 overflow-y-auto pr-1">
            {result.feedback.map((item, idx) => (
              <div
                key={item.qId}
                className="flex items-start gap-2.5 rounded-xl border border-line bg-white p-3 text-[13px]"
              >
                {item.isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E6B3A]" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                )}
                <div>
                  <p className="font-semibold">Soal {idx + 1}</p>
                  <p className="text-muted">{item.explanation}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap justify-end gap-2">
            <button
              type="button"
              onClick={handleRestart}
              className={`${primaryButton} gap-1.5 border border-line bg-white hover:bg-sand`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ulangi misi
            </button>
            <button
              type="button"
              onClick={() => setGameMode("EXPLORE")}
              className={`${primaryButton} bg-ink text-cream hover:opacity-90`}
            >
              Kembali eksplorasi
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
