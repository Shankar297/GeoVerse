import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Globe, Map, Waves, Mountain, Trophy, BookOpen, Command } from 'lucide-react';
import { Modal } from './modal';

export const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const commands = [
    { title: 'Explore World Atlas', route: '/world', icon: Globe, cat: 'Navigation' },
    { title: 'Explore India & States', route: '/india', icon: Map, cat: 'Navigation' },
    { title: 'River Systems Explorer', route: '/rivers', icon: Waves, cat: 'Navigation' },
    { title: 'Mountain Ranges & Peaks', route: '/mountains', icon: Mountain, cat: 'Navigation' },
    { title: 'Geography Quizzes', route: '/quiz', icon: Trophy, cat: 'Games & Quizzes' },
    { title: 'Structured Lessons', route: '/learn', icon: BookOpen, cat: 'Curriculum' },
  ];

  const filtered = commands.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (route: string) => {
    setIsOpen(false);
    setQuery('');
    navigate(route);
  };

  return (
    <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} className="max-w-xl p-0 overflow-hidden">
      <div className="p-4 border-b border-slate-800 flex items-center gap-3">
        <Search className="w-5 h-5 text-cyan-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a command or location..."
          className="w-full bg-transparent border-none text-slate-100 placeholder-slate-400 focus:outline-none text-base"
          autoFocus
        />
        <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs text-slate-400 bg-slate-800 rounded border border-slate-700">
          <Command className="w-3 h-3" /> K
        </kbd>
      </div>
      <div className="max-h-72 overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <div className="p-4 text-center text-sm text-slate-400">
            No matching location or feature found.
          </div>
        ) : (
          filtered.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                onClick={() => handleSelect(item.route)}
                className="w-full flex items-center justify-between p-3 rounded-xl text-left hover:bg-slate-800/80 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-800 group-hover:bg-cyan-500/20 text-cyan-400 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium text-slate-200 group-hover:text-cyan-300">
                    {item.title}
                  </span>
                </div>
                <span className="text-xs text-slate-500">{item.cat}</span>
              </button>
            );
          })
        )}
      </div>
    </Modal>
  );
};
