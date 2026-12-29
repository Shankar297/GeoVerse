import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, Command, Zap, Trophy, Sparkles } from 'lucide-react';
import { useGamificationStore } from '../../stores/gamificationStore';
import { useUserStore } from '../../stores/userStore';
import { useSearchStore } from '../../stores/searchStore';
import { Badge } from '../ui/badge';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { xp, level, streakDays } = useGamificationStore();
  const { profile } = useUserStore();
  const { openSearch } = useSearchStore();

  const isRouteActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 bg-slate-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Globe className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
            </div>
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-white font-display">
              Geo<span className="text-gradient-cyan">Verse</span>
            </span>
            <span className="hidden sm:inline-block text-[10px] font-medium text-slate-400 block -mt-1 tracking-widest uppercase">
              Explore • Discover • Learn
            </span>
          </div>
        </Link>

        {/* Quick Nav Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800">
          {[
            { path: '/story', label: 'Story 📖' },
            { path: '/3d', label: '3D Earth 🌐' },
            { path: '/3d-india', label: '3D India 🏔️' },
            { path: '/world', label: 'World Atlas' },
            { path: '/india', label: 'India' },
            { path: '/rivers', label: 'Rivers' },
            { path: '/mountains', label: 'Mountains' },
            { path: '/quiz', label: 'Quizzes' },
            { path: '/learn', label: 'Lessons' },
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                isRouteActive(item.path)
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Gamification & Search Shortcuts */}
        <div className="flex items-center gap-3">
          {/* Cmd+K Quick Search Trigger */}
          <button
            onClick={openSearch}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400 hover:border-cyan-500/40 hover:text-slate-200 transition-colors cursor-pointer"
          >
            <Command className="w-3.5 h-3.5 text-cyan-400" />
            <span>Search...</span>
            <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-800 rounded border border-slate-700 font-mono text-slate-400">
              Ctrl K
            </kbd>
          </button>

          {/* User Gamification Stats */}
          <div className="flex items-center gap-2">
            <Badge variant="gold" className="gap-1 font-mono">
              <Zap className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span>{streakDays}d Streak</span>
            </Badge>

            <Badge variant="purple" className="hidden sm:inline-flex gap-1 font-mono">
              <Trophy className="w-3 h-3 text-purple-400" />
              <span>Lvl {level}</span>
            </Badge>

            <Badge variant="cyan" className="hidden sm:inline-flex gap-1 font-mono">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span>{xp} XP</span>
            </Badge>
          </div>

          {/* Profile Shortcut */}
          <Link to="/profile">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 p-0.5 hover:ring-2 hover:ring-cyan-400 transition-all">
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="w-full h-full rounded-[10px] bg-slate-900 object-cover"
              />
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
};
