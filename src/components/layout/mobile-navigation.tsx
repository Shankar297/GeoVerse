import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Globe, Map, Waves, Trophy, BookOpen } from 'lucide-react';
import { cn } from '../../utils/cn';

export const MobileNavigation: React.FC = () => {
  const items = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/world', label: 'World', icon: Globe },
    { path: '/india', label: 'India', icon: Map },
    { path: '/rivers', label: 'Rivers', icon: Waves },
    { path: '/quiz', label: 'Quizzes', icon: Trophy },
    { path: '/learn', label: 'Learn', icon: BookOpen },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 glass-panel border-t border-slate-800 bg-slate-950/90 px-2 py-2">
      <nav className="flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] font-medium transition-all',
                  isActive
                    ? 'text-cyan-400 font-bold bg-cyan-500/10 border border-cyan-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                )
              }
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};
