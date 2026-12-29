import { create } from 'zustand';

export interface SettingsState {
  soundEnabled: boolean;
  mapTheme: 'dark' | 'satellite' | 'streets';
  animationsEnabled: boolean;
  theme: 'dark' | 'light' | 'system';
  highContrast: boolean;
  reducedMotion: boolean;

  toggleSound: () => void;
  setMapTheme: (theme: 'dark' | 'satellite' | 'streets') => void;
  toggleAnimations: () => void;
  setTheme: (theme: 'dark' | 'light' | 'system') => void;
  toggleHighContrast: () => void;
  toggleReducedMotion: () => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  soundEnabled: true,
  mapTheme: 'dark',
  animationsEnabled: true,
  theme: 'dark',
  highContrast: false,
  reducedMotion: false,

  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  setMapTheme: (mapTheme) => set({ mapTheme }),
  toggleAnimations: () => set((state) => ({ animationsEnabled: !state.animationsEnabled })),
  setTheme: (theme) => set({ theme }),
  toggleHighContrast: () => set((state) => ({ highContrast: !state.highContrast })),
  toggleReducedMotion: () => set((state) => ({ reducedMotion: !state.reducedMotion })),
}));
