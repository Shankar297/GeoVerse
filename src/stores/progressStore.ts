import { create } from 'zustand';

interface CategoryProgress {
  totalItems: number;
  exploredItems: number;
  masteredItems: number;
}

interface ProgressState {
  categoryProgress: Record<string, CategoryProgress>;
  markExplored: (category: string, entityId: string) => void;
  markMastered: (category: string, entityId: string) => void;
}

export const useProgressStore = create<ProgressState>((set) => ({
  categoryProgress: {
    world: { totalItems: 195, exploredItems: 24, masteredItems: 12 },
    india: { totalItems: 28, exploredItems: 18, masteredItems: 10 },
    rivers: { totalItems: 14, exploredItems: 6, masteredItems: 4 },
    mountains: { totalItems: 10, exploredItems: 4, masteredItems: 2 },
  },
  markExplored: (category) =>
    set((state) => {
      const current = state.categoryProgress[category] || { totalItems: 50, exploredItems: 0, masteredItems: 0 };
      return {
        categoryProgress: {
          ...state.categoryProgress,
          [category]: { ...current, exploredItems: Math.min(current.totalItems, current.exploredItems + 1) },
        },
      };
    }),
  markMastered: (category) =>
    set((state) => {
      const current = state.categoryProgress[category] || { totalItems: 50, exploredItems: 0, masteredItems: 0 };
      return {
        categoryProgress: {
          ...state.categoryProgress,
          [category]: { ...current, masteredItems: Math.min(current.totalItems, current.masteredItems + 1) },
        },
      };
    }),
}));
