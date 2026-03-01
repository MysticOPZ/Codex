import { create } from "zustand";

interface GameState {
  readonly roundTimeRemaining: number;
  readonly prepPhaseActive: boolean;
}

export const useGameStore = create<GameState>(() => ({
  roundTimeRemaining: 180,
  prepPhaseActive: true
}));
