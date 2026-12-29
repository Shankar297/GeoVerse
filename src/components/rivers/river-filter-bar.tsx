import React from 'react';
import { Waves, Mountain, Globe, Compass } from 'lucide-react';

export interface RiverFilterBarProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  counts: Record<string, number>;
}

const CATEGORIES = [
  { id: 'All', label: 'All Rivers', icon: Waves },
  { id: 'Himalayan', label: 'Himalayan Rivers', icon: Mountain },
  { id: 'Peninsular East', label: 'East-Flowing', icon: Compass },
  { id: 'Peninsular West', label: 'West-Flowing', icon: Compass },
  { id: 'Global', label: 'Global Rivers', icon: Globe },
];

export const RiverFilterBar: React.FC<RiverFilterBarProps> = ({
  selectedCategory,
  onSelectCategory,
  counts,
}) => {
  const totalCount = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
      {CATEGORIES.map((cat) => {
        const Icon = cat.icon;
        const isSelected = selectedCategory === cat.id;
        const count = cat.id === 'All' ? totalCount : counts[cat.id] || 0;

        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all flex items-center gap-1.5 ${
              isSelected
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/60 shadow-lg shadow-cyan-500/10 font-bold'
                : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <Icon className="w-3.5 h-3.5 text-cyan-400" />
            <span>{cat.label}</span>
            <span className="px-1.5 py-0.2 text-[10px] rounded-md bg-slate-950/80 font-mono text-slate-400">
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
