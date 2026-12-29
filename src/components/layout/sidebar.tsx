import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Compass,
  Globe,
  Map,
  Waves,
  Mountain,
  Trophy,
  BookOpen,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { cn } from '../../utils/cn';

export interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const navItems = [
    { path: '/explore', label: 'Explore Hub', icon: Compass },
    { path: '/story', label: 'Map Story Mode', icon: Waves },
    { path: '/3d', label: '3D Earth Globe', icon: Sparkles },
    { path: '/3d-india', label: '3D India Terrain', icon: Mountain },
    { path: '/world', label: 'World Atlas', icon: Globe },
    { path: '/india', label: 'India Explorer', icon: Map },
    { path: '/rivers', label: 'River Explorer', icon: Waves },
    { path: '/mountains', label: 'Mountain Ranges', icon: Mountain },
    { path: '/quiz', label: 'Quiz Engine', icon: Trophy },
    { path: '/learn', label: 'Learning Path', icon: BookOpen },
    { path: '/profile', label: 'Learner Profile', icon: User },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside
      className={cn(
        'hidden md:flex flex-col sticky top-16 h-[calc(100vh-4rem)] glass-panel border-r border-slate-800/80 bg-slate-950/70 transition-all duration-300 z-30',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      <div className="flex items-center justify-between p-3 border-b border-slate-800/60">
        {!collapsed && <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2">Navigation</span>}
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors mx-auto"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group',
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/10 text-cyan-400 border border-cyan-500/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                )
              }
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-5 h-5 shrink-0 text-slate-400 group-hover:text-cyan-400 transition-colors" />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="p-3 m-3 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 text-center">
          <div className="text-xs font-semibold text-cyan-400 mb-1">🌍 GeoVerse v0.1</div>
          <p className="text-[10px] text-slate-500">Living Interactive Geography Platform</p>
        </div>
      )}
    </aside>
  );
};
