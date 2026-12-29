import React from 'react';
import { Map, MapPin } from 'lucide-react';

export interface StateSearchFilterProps {
  selectedRegion: string;
  onSelectRegion: (region: string) => void;
  counts: Record<string, number>;
}

const REGIONS = [
  'All',
  'North',
  'South',
  'East',
  'West',
  'Central',
  'North-East',
  'Union Territory',
];

export const StateSearchFilter: React.FC<StateSearchFilterProps> = ({
  selectedRegion,
  onSelectRegion,
  counts,
}) => {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
      {REGIONS.map((r) => {
        const isSelected = selectedRegion === r;
        const count = counts[r] || 0;

        return (
          <button
            key={r}
            onClick={() => onSelectRegion(r)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all flex items-center gap-1.5 ${
              isSelected
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 shadow-lg shadow-amber-500/10'
                : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            {r === 'All' ? (
              <Map className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <MapPin className="w-3.5 h-3.5 text-amber-400/70" />
            )}
            <span>{r}</span>
            <span className="px-1.5 py-0.2 text-[10px] rounded-md bg-slate-950/80 font-mono text-slate-400">
              {r === 'All' ? Object.values(counts).reduce((a, b) => a + b, 0) : count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
