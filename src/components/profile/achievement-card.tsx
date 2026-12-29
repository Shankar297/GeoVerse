import React from 'react';
import { Globe, Map, Waves, Mountain, Trophy, Award, Lock, CheckCircle2 } from 'lucide-react';
import { UserAchievement } from '../../types/user';
import { Badge } from '../ui/badge';

export interface AchievementCardProps {
  achievement: UserAchievement;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Globe,
  Map,
  Waves,
  Mountain,
  Trophy,
};

export const AchievementCard: React.FC<AchievementCardProps> = ({ achievement }) => {
  const Icon = ICON_MAP[achievement.icon] || Award;
  const isUnlocked = achievement.progress >= achievement.maxProgress || !!achievement.unlockedAt;
  const percent = Math.min(100, Math.round((achievement.progress / achievement.maxProgress) * 100));

  return (
    <div
      className={`glass-card p-5 rounded-2xl border transition-all duration-300 space-y-3 ${
        isUnlocked
          ? 'border-amber-500/40 bg-amber-500/5 shadow-lg shadow-amber-500/5'
          : 'border-slate-800/80 opacity-70 bg-slate-950/40'
      }`}
    >
      <div className="flex items-center justify-between">
        <div
          className={`p-3 rounded-2xl border ${
            isUnlocked
              ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
              : 'bg-slate-900 border-slate-800 text-slate-500'
          }`}
        >
          {isUnlocked ? <CheckCircle2 className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
        </div>

        <Badge variant={isUnlocked ? 'gold' : 'purple'}>
          {isUnlocked ? 'UNLOCKED' : `${achievement.progress}/${achievement.maxProgress}`}
        </Badge>
      </div>

      <div>
        <h4 className="text-base font-bold text-white flex items-center gap-1.5">
          <Icon className="w-4 h-4 text-amber-400" /> {achievement.title}
        </h4>
        <p className="text-xs text-slate-400 leading-relaxed mt-0.5">{achievement.description}</p>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1 pt-1">
        <div className="flex justify-between text-[10px] font-mono text-slate-400">
          <span>Progress</span>
          <span className="font-bold text-amber-400">{percent}%</span>
        </div>
        <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
          <div
            className="bg-amber-500 h-full transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
};
