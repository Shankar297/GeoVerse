import React from 'react';
import { Globe, MapPin } from 'lucide-react';

export interface ContinentFilterProps {
  selectedContinent: string;
  onSelectContinent: (continent: string) => void;
  counts: Record<string, number>;
}

const CONTINENTS = [
  'All',
  'Asia',
  'Africa',
  'Europe',
  'North America',
  'South America',
  'Australia / Oceania',
  'Antarctica',
];

export const ContinentFilter: React.FC<ContinentFilterProps> = ({
  selectedContinent,
  onSelectContinent,
  counts,
}) => {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
      {CONTINENTS.map((c) => {
        const isSelected = selectedContinent === c;
        const count = counts[c] || 0;

        return (
          <button
            key={c}
            onClick={() => onSelectContinent(c)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all flex items-center gap-1.5 ${
              isSelected
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/60 shadow-lg shadow-cyan-500/10'
                : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            {c === 'All' ? <Globe className="w-3.5 h-3.5 text-cyan-400" /> : <MapPin className="w-3.5 h-3.5 text-cyan-400/70" />}
            <span>{c}</span>
            <span className="px-1.5 py-0.2 text-[10px] rounded-md bg-slate-950/80 font-mono text-slate-400">
              {c === 'All' ? Object.values(counts).reduce((a, b) => a + b, 0) : count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
