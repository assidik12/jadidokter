"use client";

import { create } from "zustand";
import type { EducationLevel, GameMode, ReproViewFilter } from "@/types/anatomy";

interface GameState {
  selectedMesh: string | null;
  educationLevel: EducationLevel;
  explodeFactor: number;
  gameMode: GameMode;
  score: number;
  xp: number;
  quizAnswers: Record<string, string>;
  isMuted: boolean;
  exploredMeshes: string[];
  viewResetToken: number;
  physiologyAnim: boolean;
  reproFilter: ReproViewFilter;
  setSelectedMesh: (meshName: string | null) => void;
  setEducationLevel: (level: EducationLevel) => void;
  setExplodeFactor: (factor: number) => void;
  setGameMode: (mode: GameMode) => void;
  recordQuizAnswer: (questionId: string, meshName: string) => void;
  setScore: (score: number) => void;
  addXp: (earned: number) => void;
  setMuted: (muted: boolean) => void;
  setPhysiologyAnim: (enabled: boolean) => void;
  setReproFilter: (filter: ReproViewFilter) => void;
  resetQuiz: () => void;
  resetView: () => void;
  resetExplored: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  selectedMesh: null,
  educationLevel: "SMA",
  explodeFactor: 0,
  gameMode: "EXPLORE",
  score: 0,
  xp: 0,
  quizAnswers: {},
  isMuted: false,
  exploredMeshes: [],
  viewResetToken: 0,
  physiologyAnim: true,
  reproFilter: "ALL",

  setSelectedMesh: (meshName) =>
    set((state) => ({
      selectedMesh: meshName,
      // Only exploration (not quiz clicks) counts toward learning progress
      exploredMeshes:
        meshName &&
        state.gameMode === "EXPLORE" &&
        !state.exploredMeshes.includes(meshName)
          ? [...state.exploredMeshes, meshName]
          : state.exploredMeshes,
    })),
  setEducationLevel: (level) => set({ educationLevel: level }),
  setExplodeFactor: (factor) =>
    set({ explodeFactor: Math.min(1, Math.max(0, factor)) }),
  setGameMode: (mode) => set({ gameMode: mode }),
  recordQuizAnswer: (questionId, meshName) =>
    set((state) => ({
      quizAnswers: {
        ...state.quizAnswers,
        [questionId]: meshName,
      },
    })),
  setScore: (score) => set({ score }),
  addXp: (earned) => set((state) => ({ xp: state.xp + earned })),
  setMuted: (muted) => set({ isMuted: muted }),
  setPhysiologyAnim: (enabled) => set({ physiologyAnim: enabled }),
  setReproFilter: (filter) => set({ reproFilter: filter }),
  resetQuiz: () => set({ quizAnswers: {}, score: 0 }),
  resetView: () =>
    set((state) => ({
      selectedMesh: null,
      explodeFactor: 0,
      viewResetToken: state.viewResetToken + 1,
    })),
  resetExplored: () => set({ exploredMeshes: [] }),
}));
