"use client";

import { Activity, RotateCcw, Target, Volume2, VolumeX, X } from "lucide-react";
import { useState } from "react";
import { soundManager } from "@/lib/audio/soundManager";
import { useGameStore } from "@/stores/useGameStore";
import type { OrganHotspotDTO } from "@/types/anatomy";

interface ViewerHudProps {
  moduleSlug: string;
  hotspots: OrganHotspotDTO[];
  hasQuiz: boolean;
}

export function ViewerHud({ moduleSlug, hotspots, hasQuiz }: ViewerHudProps) {
  const selectedMesh = useGameStore((s) => s.selectedMesh);
  const explodeFactor = useGameStore((s) => s.explodeFactor);
  const gameMode = useGameStore((s) => s.gameMode);
  const isMuted = useGameStore((s) => s.isMuted);
  const physiologyAnim = useGameStore((s) => s.physiologyAnim);
  const setExplodeFactor = useGameStore((s) => s.setExplodeFactor);
  const setGameMode = useGameStore((s) => s.setGameMode);
  const setSelectedMesh = useGameStore((s) => s.setSelectedMesh);
  const setMuted = useGameStore((s) => s.setMuted);
  const setPhysiologyAnim = useGameStore((s) => s.setPhysiologyAnim);
  const resetView = useGameStore((s) => s.resetView);
  const resetQuiz = useGameStore((s) => s.resetQuiz);

  const [heartbeatOn, setHeartbeatOn] = useState(false);

  const activeHotspot = hotspots.find((h) => h.meshName === selectedMesh);
  const inQuiz = gameMode === "QUIZ";

  const handleToggleMute = () => {
    const next = !isMuted;
    setMuted(next);
    soundManager.setMuted(next);
  };

  const handleToggleHeartbeat = () => {
    setHeartbeatOn(soundManager.toggleHeartbeat());
  };

  const handleToggleQuiz = () => {
    if (inQuiz) {
      setGameMode("EXPLORE");
      return;
    }
    resetQuiz();
    setSelectedMesh(null);
    setGameMode("QUIZ");
  };

  const iconButtonClass =
    "pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-cream/15 text-cream backdrop-blur transition hover:bg-cream/25";

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {/* Selected structure label (hidden during quiz so it never reveals answers) */}
      {activeHotspot && !inQuiz && (
        <div
          className="absolute left-1/2 top-16 -translate-x-1/2 rounded-2xl bg-cream px-5 py-3 text-center shadow-lg"
          aria-live="polite"
        >
          <div className="font-serif text-[22px] font-semibold leading-tight text-ink">
            {activeHotspot.nameId}
          </div>
          <div className="text-[15px] italic text-teal">
            {activeHotspot.nameLatin}
          </div>
        </div>
      )}

      {/* Audio controls */}
      <div className="absolute right-4 top-4 flex gap-2">
        {moduleSlug === "jantung" && (
          <button
            type="button"
            onClick={handleToggleHeartbeat}
            aria-pressed={heartbeatOn}
            aria-label="Detak jantung"
            title="Detak jantung"
            className={`${iconButtonClass} ${heartbeatOn ? "!bg-crimson" : ""}`}
          >
            <Activity className="h-4 w-4" />
          </button>
        )}
        <button
          type="button"
          onClick={handleToggleMute}
          aria-pressed={isMuted}
          aria-label={isMuted ? "Aktifkan suara" : "Bisukan suara"}
          title={isMuted ? "Aktifkan suara" : "Bisukan suara"}
          className={iconButtonClass}
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Bottom control bar */}
      <div className="pointer-events-auto absolute bottom-6 left-1/2 flex max-w-[calc(100%-2rem)] -translate-x-1/2 flex-wrap items-center justify-center gap-x-5 gap-y-1 rounded-[28px] bg-cream px-5 py-1.5 text-sm font-semibold shadow-lg">
        <button
          type="button"
          onClick={resetView}
          className="inline-flex min-h-11 items-center gap-2 text-ink hover:text-crimson"
        >
          <RotateCcw className="h-4 w-4" />
          Putar ulang
        </button>

        <label className="flex min-h-11 items-center gap-2.5 text-ink">
          Mode pisah
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={explodeFactor}
            onChange={(e) => setExplodeFactor(Number(e.target.value))}
            aria-label="Mode pisah"
            className="w-32 cursor-pointer sm:w-36"
          />
        </label>

        {(moduleSlug === "jantung" || moduleSlug === "pernapasan") && (
          <button
            type="button"
            onClick={() => setPhysiologyAnim(!physiologyAnim)}
            aria-pressed={physiologyAnim}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition ${
              physiologyAnim
                ? "bg-rose-soft text-crimson-dark"
                : "bg-sand text-muted"
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            {moduleSlug === "jantung" ? "Aliran Darah" : "Ventilasi"}
          </button>
        )}

        <button
          type="button"
          onClick={handleToggleQuiz}
          disabled={!hasQuiz}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-[18px] font-semibold text-cream transition hover:opacity-90 disabled:opacity-40"
        >
          {inQuiz ? (
            <>
              <X className="h-4 w-4" />
              Keluar Misi
            </>
          ) : (
            <>
              <Target className="h-4 w-4" />
              Mulai Misi
            </>
          )}
        </button>
      </div>
    </div>
  );
}
