"use client";

import {
  Activity,
  RotateCcw,
  Target,
  Volume2,
  VolumeX,
  Wind,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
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
  const [breathingOn, setBreathingOn] = useState(false);

  useEffect(() => {
    return () => {
      soundManager.stopAllAmbience();
    };
  }, [moduleSlug]);

  const activeHotspot = hotspots.find((h) => h.meshName === selectedMesh);
  const inQuiz = gameMode === "QUIZ";

  const handleToggleMute = () => {
    const next = !isMuted;
    setMuted(next);
    soundManager.setMuted(next);
  };

  const handleToggleHeartbeat = () => {
    setBreathingOn(false);
    setHeartbeatOn(soundManager.toggleHeartbeat());
  };

  const handleToggleBreathing = () => {
    setHeartbeatOn(false);
    setBreathingOn(soundManager.toggleBreathing());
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
        {moduleSlug === "pernapasan" && (
          <button
            type="button"
            onClick={handleToggleBreathing}
            aria-pressed={breathingOn}
            aria-label="Suara napas paru"
            title="Suara napas paru"
            className={`${iconButtonClass} ${breathingOn ? "!bg-crimson" : ""}`}
          >
            <Wind className="h-4 w-4" />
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
      <div className="pointer-events-auto absolute inset-x-2.5 bottom-2.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-2xl bg-cream/95 px-3 py-1.5 text-xs font-semibold shadow-lg backdrop-blur sm:inset-x-auto sm:bottom-5 sm:left-1/2 sm:max-w-[calc(100%-2rem)] sm:-translate-x-1/2 sm:gap-x-4 sm:rounded-[28px] sm:px-5 sm:text-sm">
        <button
          type="button"
          onClick={resetView}
          className="inline-flex min-h-9 items-center gap-1.5 text-ink hover:text-crimson sm:min-h-11 sm:gap-2"
        >
          <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span>Putar ulang</span>
        </button>

        <label className="flex min-h-9 items-center gap-1.5 text-ink sm:min-h-11 sm:gap-2.5">
          <span>Pisah</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={explodeFactor}
            onChange={(e) => setExplodeFactor(Number(e.target.value))}
            aria-label="Mode pisah"
            className="w-20 cursor-pointer sm:w-32"
          />
        </label>

        {(moduleSlug === "jantung" || moduleSlug === "pernapasan") && (
          <button
            type="button"
            onClick={() => setPhysiologyAnim(!physiologyAnim)}
            aria-pressed={physiologyAnim}
            className={`inline-flex min-h-8 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition sm:min-h-9 sm:gap-1.5 sm:px-3 sm:text-xs ${
              physiologyAnim
                ? "bg-rose-soft text-crimson-dark"
                : "bg-sand text-muted"
            }`}
          >
            <Activity className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            {moduleSlug === "jantung" ? "Aliran Darah" : "Ventilasi"}
          </button>
        )}

        <button
          type="button"
          onClick={handleToggleQuiz}
          disabled={!hasQuiz}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-ink px-3.5 font-semibold text-cream transition hover:opacity-90 disabled:opacity-40 sm:min-h-11 sm:gap-2 sm:px-[18px]"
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
