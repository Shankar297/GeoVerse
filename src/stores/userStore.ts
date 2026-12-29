import { create } from 'zustand';
import { AudienceLevel, UserProfile } from '../types/user';

interface UserState {
  profile: UserProfile;
  setAudienceLevel: (level: AudienceLevel) => void;
  updateProfileName: (name: string) => void;
}

const DEFAULT_PROFILE: UserProfile = {
  id: 'usr_default',
  name: 'Explorer Alex',
  avatarUrl: 'https://api.dicebear.com/7.x/bottts/svg?seed=GeoExplorer',
  audienceLevel: 'students',
  xp: 820,
  level: 7,
  coins: 450,
  streakDays: 7,
  completedLessons: ['earth-basics', 'india-overview'],
  masteredEntities: ['MH', 'GJ', 'KA', 'DL', 'Ganga', 'Godavari'],
  achievements: [],
};

export const useUserStore = create<UserState>((set) => ({
  profile: DEFAULT_PROFILE,
  setAudienceLevel: (audienceLevel) =>
    set((state) => ({
      profile: { ...state.profile, audienceLevel },
    })),
  updateProfileName: (name) =>
    set((state) => ({
      profile: { ...state.profile, name },
    })),
}));
