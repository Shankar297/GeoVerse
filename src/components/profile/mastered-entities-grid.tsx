import React from 'react';
import { Badge } from '../ui/badge';
import { Compass, CheckCircle2 } from 'lucide-react';

export interface MasteredEntitiesGridProps {
  masteredEntities: string[];
}

export const MasteredEntitiesGrid: React.FC<MasteredEntitiesGridProps> = ({ masteredEntities }) => {
  return (
    <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Compass className="w-4 h-4 text-cyan-400" /> Mastered Geographic Entities ({masteredEntities.length})
        </h3>
        <Badge variant="cyan">Mastery Showcase</Badge>
      </div>

      <div className="flex flex-wrap gap-2">
        {masteredEntities.map((entity, idx) => (
          <div
            key={idx}
            className="px-3 py-1.5 rounded-xl bg-slate-900/80 border border-cyan-500/40 text-xs font-bold text-slate-200 flex items-center gap-1.5 shadow-sm"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>{entity}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
