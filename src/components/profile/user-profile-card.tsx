import React, { useState } from 'react';
import { UserProfile, AudienceLevel } from '../../types/user';
import { Badge } from '../ui/badge';
import { Flame, Award, Edit2, Check, Sparkles, GraduationCap, Compass, BookOpen } from 'lucide-react';

export interface UserProfileCardProps {
  profile: UserProfile;
  onUpdateName: (name: string) => void;
  onSetAudienceLevel: (level: AudienceLevel) => void;
}

const AUDIENCE_MODES: { id: AudienceLevel; title: string; desc: string; icon: React.ElementType }[] = [
  { id: 'students', title: 'School Students (K-12)', desc: 'Simplified concepts & visual maps', icon: BookOpen },
  { id: 'exams', title: 'UPSC / Competitive Exams', desc: 'In-depth physical & political geography', icon: GraduationCap },
  { id: 'adults', title: 'General Explorers', desc: 'Zen exploration & interactive world atlas', icon: Compass },
];

export const UserProfileCard: React.FC<UserProfileCardProps> = ({
  profile,
  onUpdateName,
  onSetAudienceLevel,
}) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [nameInput, setNameInput] = useState<string>(profile.name);

  const handleSaveName = () => {
    if (nameInput.trim()) {
      onUpdateName(nameInput.trim());
      setIsEditing(false);
    }
  };

  const nextLevelXp = profile.level * 200;
  const xpPercent = Math.min(100, Math.round((profile.xp / nextLevelXp) * 100));

  return (
    <div className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-6 animate-fadeIn">
      {/* Profile Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Avatar & User Info */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="w-20 h-20 rounded-3xl bg-slate-900 border-2 border-cyan-500/60 p-1 shadow-xl shadow-cyan-500/20"
            />
            <div className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-lg bg-amber-500 text-slate-950 font-black text-[10px] font-mono shadow-md">
              LVL {profile.level}
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              {isEditing ? (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="px-2.5 py-1 rounded-xl bg-slate-900 border border-cyan-500/80 text-sm font-bold text-white focus:outline-none"
                  />
                  <button
                    onClick={handleSaveName}
                    className="p-1.5 rounded-xl bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-extrabold text-white font-display">{profile.name}</h2>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs">
              <Badge variant="cyan">Master Explorer</Badge>
              <span className="text-slate-400">• Member of GeoVerse</span>
            </div>
          </div>
        </div>

        {/* Gamification Badges Grid */}
        <div className="flex items-center gap-3">
          <div className="glass-card px-4 py-3 rounded-2xl border-slate-800 text-center">
            <div className="text-[10px] text-slate-400 uppercase font-mono">GeoCoins</div>
            <div className="text-xl font-black text-amber-400 font-mono">{profile.coins} 🪙</div>
          </div>

          <div className="glass-card px-4 py-3 rounded-2xl border-slate-800 text-center">
            <div className="text-[10px] text-slate-400 uppercase font-mono">Daily Streak</div>
            <div className="text-xl font-black text-cyan-400 font-mono flex items-center justify-center gap-1">
              <Flame className="w-5 h-5 text-amber-400" /> {profile.streakDays} Days
            </div>
          </div>
        </div>
      </div>

      {/* XP Level Progress Bar */}
      <div className="space-y-2 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-slate-400 flex items-center gap-1">
            <Award className="w-4 h-4 text-amber-400" /> Level {profile.level} Progress
          </span>
          <span className="font-bold text-amber-400">
            {profile.xp} / {nextLevelXp} XP ({xpPercent}%)
          </span>
        </div>

        <div className="w-full bg-slate-950 rounded-full h-3 overflow-hidden border border-slate-800">
          <div
            className="bg-gradient-to-r from-amber-500 to-cyan-500 h-full transition-all duration-500 shadow-lg shadow-amber-500/20"
            style={{ width: `${xpPercent}%` }}
          />
        </div>
      </div>

      {/* Audience Mode Switcher */}
      <div className="space-y-3 pt-2 border-t border-slate-800">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-400" /> Target Audience Curriculum Mode
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {AUDIENCE_MODES.map((mode) => {
            const Icon = mode.icon;
            const isSelected = profile.audienceLevel === mode.id;

            return (
              <button
                key={mode.id}
                onClick={() => onSetAudienceLevel(mode.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-2 ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500/80 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className={`w-5 h-5 ${isSelected ? 'text-amber-400' : 'text-slate-400'}`} />
                  {isSelected && <Badge variant="gold">ACTIVE</Badge>}
                </div>
                <div>
                  <div className={`text-sm font-bold ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                    {mode.title}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{mode.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
