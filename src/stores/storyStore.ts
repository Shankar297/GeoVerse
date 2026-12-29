import { create } from 'zustand';

export interface StoryState {
  currentChapterIndex: number;
  isPlaying: boolean;
  isMuted: boolean;
  autoPlayDurationSeconds: number;
  setChapterIndex: (index: number) => void;
  nextChapter: (totalChapters: number) => void;
  prevChapter: () => void;
  togglePlay: () => void;
  toggleMute: () => void;
}

export const useStoryStore = create<StoryState>((set) => ({
  currentChapterIndex: 0,
  isPlaying: false,
  isMuted: false,
  autoPlayDurationSeconds: 10,
  setChapterIndex: (currentChapterIndex) => set({ currentChapterIndex }),
  nextChapter: (totalChapters) =>
    set((state) => ({
      currentChapterIndex: (state.currentChapterIndex + 1) % totalChapters,
    })),
  prevChapter: () =>
    set((state) => ({
      currentChapterIndex: Math.max(0, state.currentChapterIndex - 1),
    })),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
}));
