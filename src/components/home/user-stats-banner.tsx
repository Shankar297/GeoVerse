import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Zap, Coins, BookOpen, ArrowRight } from 'lucide-react';
import { useGamificationStore } from '../../stores/gamificationStore';
import { useUserStore } from '../../stores/userStore';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

export const UserStatsBanner: React.FC = () => {
  const { xp, level, coins, streakDays } = useGamificationStore();
  const { profile } = useUserStore();

  const nextLevelXp = level * 200;
  const progressPercent = Math.min(100, Math.round((xp / nextLevelXp) * 100));

  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-800/80 mb-8 bg-slate-900/80">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left User Overview */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="w-12 h-12 rounded-xl bg-slate-950 border border-cyan-500/40 p-0.5 object-cover"
            />
            <span className="absolute -bottom-1 -right-1 bg-amber-500 text-slate-950 text-[10px] font-black px-1.5 py-0.2 rounded-full font-mono">
              L{level}
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-100">{profile.name}</h3>
              <Badge variant="cyan" className="capitalize text-[10px] py-0 px-2">
                {profile.audienceLevel} Level
              </Badge>
            </div>
            <p className="text-xs text-slate-400">Current Unit: Indian States & Union Territories</p>
          </div>
        </div>

        {/* Middle Stats Bar */}
        <div className="flex-1 max-w-md space-y-1">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400 flex items-center gap-1">
              <Trophy className="w-3.5 h-3.5 text-purple-400" /> Level {level} Explorer
            </span>
            <span className="text-cyan-400 font-bold">
              {xp} / {nextLevelXp} XP ({progressPercent}%)
            </span>
          </div>
          <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800 p-0.5">
            <div
              className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Right Action Widgets */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-xs">
            <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-slate-200 font-bold">{streakDays}d</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-xs">
            <Coins className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-slate-200 font-bold">{coins}</span>
          </div>

          <Link to="/learn">
            <Button size="sm" variant="primary" className="whitespace-nowrap">
              <BookOpen className="w-4 h-4 mr-1" /> Resume Lesson <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
