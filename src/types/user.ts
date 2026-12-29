export type AudienceLevel = 'kids' | 'students' | 'adults' | 'exams';

export interface UserAchievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  progress: number; // 0 - 100
  maxProgress: number;
}

export interface UserProfile {
  id: string;
  name: string;
  avatarUrl: string;
  audienceLevel: AudienceLevel;
  xp: number;
  level: number;
  coins: number;
  streakDays: number;
  completedLessons: string[];
  masteredEntities: string[];
  achievements: UserAchievement[];
}
