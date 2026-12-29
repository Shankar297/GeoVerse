import { create } from 'zustand';
import { UserAchievement } from '../types/user';

interface GamificationState {
  xp: number;
  level: number;
  coins: number;
  streakDays: number;
  achievements: UserAchievement[];
  addXp: (amount: number) => void;
  addCoins: (amount: number) => void;
  updateStreak: () => void;
  unlockAchievement: (id: string) => void;
}

const INITIAL_ACHIEVEMENTS: UserAchievement[] = [
  { id: 'world-explorer', title: 'World Explorer', description: 'Explore at least 10 countries on the 2D map', icon: 'Globe', progress: 8, maxProgress: 10 },
  { id: 'india-expert', title: 'India Expert', description: 'Master all Indian States and Union Territories', icon: 'Map', progress: 10, maxProgress: 36 },
  { id: 'river-master', title: 'River Navigator', description: 'Trace and follow 5 major river systems from source to mouth', icon: 'Waves', progress: 2, maxProgress: 5 },
  { id: 'mountain-climber', title: 'Peak Conqueror', description: 'Discover top peak elevations in the Himalayas', icon: 'Mountain', progress: 3, maxProgress: 5 },
  { id: 'quiz-champion', title: 'Quiz Master', description: 'Score 100% on 5 geography quizzes', icon: 'Trophy', progress: 3, maxProgress: 5 },
];

export const useGamificationStore = create<GamificationState>((set) => ({
  xp: 820,
  level: 7,
  coins: 450,
  streakDays: 7,
  achievements: INITIAL_ACHIEVEMENTS,
  addXp: (amount) =>
    set((state) => {
      const newXp = state.xp + amount;
      const nextLevelXp = state.level * 200;
      if (newXp >= nextLevelXp) {
        return { xp: newXp - nextLevelXp, level: state.level + 1 };
      }
      return { xp: newXp };
    }),
  addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),
  updateStreak: () => set((state) => ({ streakDays: state.streakDays + 1 })),
  unlockAchievement: (id) =>
    set((state) => ({
      achievements: state.achievements.map((a) =>
        a.id === id ? { ...a, progress: a.maxProgress, unlockedAt: new Date().toISOString() } : a
      ),
    })),
}));
