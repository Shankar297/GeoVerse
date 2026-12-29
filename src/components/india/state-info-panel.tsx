import React from 'react';
import { X, MapPin, Users, Maximize2, Waves, Mountain, Trees, Building, ArrowRight, GitCompare } from 'lucide-react';
import { IndiaStateExtended, INDIA_STATES } from '../../data/india/statesData';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

export interface StateInfoPanelProps {
  state: IndiaStateExtended | null;
  onClose: () => void;
  onSelectState: (state: IndiaStateExtended) => void;
  onOpenCompare: (state: IndiaStateExtended) => void;
}

export const StateInfoPanel: React.FC<StateInfoPanelProps> = ({
  state,
  onClose,
  onSelectState,
  onOpenCompare,
}) => {
  if (!state) return null;

  const neighborStates = INDIA_STATES.filter((s) => state.neighborStateIds?.includes(s.id));

  return (
    <div className="glass-panel p-6 rounded-3xl border border-slate-700/80 shadow-2xl space-y-6 max-h-[80vh] overflow-y-auto">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="gold">🇮🇳 {state.region} India</Badge>
            <Badge variant="cyan">{state.type}</Badge>
            <span className="text-xs font-mono text-slate-400">{state.code}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">{state.name}</h2>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Key Stats Grid */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <MapPin className="w-3.5 h-3.5 text-amber-400" /> Capital
          </div>
          <div className="font-bold text-slate-100 text-sm">{state.capital}</div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <Building className="w-3.5 h-3.5 text-cyan-400" /> Largest City
          </div>
          <div className="font-bold text-slate-100 text-sm">{state.largestCity}</div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <Users className="w-3.5 h-3.5 text-purple-400" /> Population
          </div>
          <div className="font-bold text-slate-100 text-sm font-mono">
            {(state.population / 1000000).toFixed(1)} Million
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <Maximize2 className="w-3.5 h-3.5 text-emerald-400" /> Total Area
          </div>
          <div className="font-bold text-slate-100 text-sm font-mono">
            {state.areaSqKm.toLocaleString()} sq km
          </div>
        </div>
      </div>

      {/* Rivers & Mountains */}
      {state.rivers && state.rivers.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Waves className="w-3.5 h-3.5 text-cyan-400" /> Major River Basins
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {state.rivers.map((r, idx) => (
              <Badge key={idx} variant="cyan">
                {r}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {state.mountains && state.mountains.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Mountain className="w-3.5 h-3.5 text-emerald-400" /> Mountains & Ranges
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {state.mountains.map((m, idx) => (
              <Badge key={idx} variant="emerald">
                {m}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {state.nationalParks && state.nationalParks.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Trees className="w-3.5 h-3.5 text-lime-400" /> National Parks & Reserves
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {state.nationalParks.map((p, idx) => (
              <Badge key={idx} variant="slate">
                {p}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Neighboring States */}
      {neighborStates.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Neighboring States ({neighborStates.length})
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {neighborStates.map((n) => (
              <button
                key={n.id}
                onClick={() => onSelectState(n)}
                className="flex items-center justify-between p-2 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 text-xs text-left transition-colors group"
              >
                <span className="text-slate-200 group-hover:text-amber-300 font-medium">
                  {n.name}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-amber-400 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="pt-3 border-t border-slate-800 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 border-amber-500/40 text-amber-400 hover:bg-amber-500/10"
          onClick={() => onOpenCompare(state)}
        >
          <GitCompare className="w-4 h-4 mr-1" /> Compare State
        </Button>
      </div>
    </div>
  );
};
