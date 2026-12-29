import React from 'react';
import { Mountain, Globe, Sun, Compass } from 'lucide-react';

export interface MountainFilterBarProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  counts: Record<string, number>;
}

const CATEGORIES = [
  { id: 'All', label: 'All Landforms', icon: Mountain },
  { id: 'Himalayan', label: 'Himalayan Peaks', icon: Mountain },
  { id: 'Peninsular', label: 'Peninsular Ranges', icon: Compass },
  { id: 'Global', label: 'Global Summits', icon: Globe },
  { id: 'Plateau & Desert', label: 'Plateaus & Deserts', icon: Sun },
];

export const MountainFilterBar: React.FC<MountainFilterBarProps> = ({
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
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 shadow-lg shadow-amber-500/10 font-bold'
                : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <Icon className="w-3.5 h-3.5 text-amber-400" />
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
