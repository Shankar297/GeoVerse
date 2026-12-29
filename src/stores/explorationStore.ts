import { create } from 'zustand';
import { GeoCategory } from '../types/geography';

interface ActiveEntity {
  id: string;
  category: GeoCategory;
  name: string;
  metadata?: Record<string, unknown>;
}

interface ExplorationState {
  activeEntity: ActiveEntity | null;
  history: ActiveEntity[];
  searchQuery: string;
  isInfoPanelOpen: boolean;
  setActiveEntity: (entity: ActiveEntity | null) => void;
  setSearchQuery: (query: string) => void;
  toggleInfoPanel: (open?: boolean) => void;
  goBack: () => void;
}

export const useExplorationStore = create<ExplorationState>((set) => ({
  activeEntity: null,
  history: [],
  searchQuery: '',
  isInfoPanelOpen: false,
  setActiveEntity: (entity) =>
    set((state) => ({
      activeEntity: entity,
      isInfoPanelOpen: !!entity,
      history: entity ? [...state.history, entity] : state.history,
    })),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  toggleInfoPanel: (open) =>
    set((state) => ({ isInfoPanelOpen: open ?? !state.isInfoPanelOpen })),
  goBack: () =>
    set((state) => {
      if (state.history.length <= 1) return { activeEntity: null, isInfoPanelOpen: false };
      const newHistory = [...state.history];
      newHistory.pop(); // Remove current
      const prev = newHistory[newHistory.length - 1];
      return { activeEntity: prev, history: newHistory, isInfoPanelOpen: true };
    }),
}));
