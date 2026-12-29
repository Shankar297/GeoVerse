import React, { useState } from 'react';
import { Modal } from '../ui/modal';
import { Badge } from '../ui/badge';
import { IndiaStateExtended, INDIA_STATES } from '../../data/india/statesData';

export interface StateComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialStateA?: IndiaStateExtended | null;
}

export const StateComparisonModal: React.FC<StateComparisonModalProps> = ({
  isOpen,
  onClose,
  initialStateA,
}) => {
  const [stateA, setStateA] = useState<IndiaStateExtended>(
    initialStateA || INDIA_STATES[0] // Maharashtra
  );
  const [stateB, setStateB] = useState<IndiaStateExtended>(
    INDIA_STATES[1] // Gujarat
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="⚔️ State Comparison Laboratory"
      className="max-w-4xl"
    >
      <div className="space-y-6">
        {/* State Selectors */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">
              Select State A
            </label>
            <select
              value={stateA.id}
              onChange={(e) => {
                const match = INDIA_STATES.find((s) => s.id === e.target.value);
                if (match) setStateA(match);
              }}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-amber-500"
            >
              {INDIA_STATES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">
              Select State B
            </label>
            <select
              value={stateB.id}
              onChange={(e) => {
                const match = INDIA_STATES.find((s) => s.id === e.target.value);
                if (match) setStateB(match);
              }}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-cyan-500"
            >
              {INDIA_STATES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Side-by-side Metric Table */}
        <div className="glass-card rounded-2xl p-4 border-slate-800 space-y-3 text-xs">
          {/* Header Row */}
          <div className="grid grid-cols-3 gap-2 pb-2 border-b border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
            <div>Metric</div>
            <div className="text-amber-400 flex items-center gap-1">
              <span>🇮🇳 {stateA.name}</span>
            </div>
            <div className="text-cyan-400 flex items-center gap-1">
              <span>🇮🇳 {stateB.name}</span>
            </div>
          </div>

          {/* Capital */}
          <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-slate-800/60">
            <div className="text-slate-400 font-medium">Capital</div>
            <div className="font-bold text-slate-100">{stateA.capital}</div>
            <div className="font-bold text-slate-100">{stateB.capital}</div>
          </div>

          {/* Population */}
          <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-slate-800/60">
            <div className="text-slate-400 font-medium">Population</div>
            <div className="font-mono text-slate-100 font-bold">
              {(stateA.population / 1000000).toFixed(1)} Million
              {stateA.population > stateB.population && (
                <Badge variant="gold" className="ml-2 text-[9px]">
                  Larger
                </Badge>
              )}
            </div>
            <div className="font-mono text-slate-100 font-bold">
              {(stateB.population / 1000000).toFixed(1)} Million
              {stateB.population > stateA.population && (
                <Badge variant="cyan" className="ml-2 text-[9px]">
                  Larger
                </Badge>
              )}
            </div>
          </div>

          {/* Area sq km */}
          <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-slate-800/60">
            <div className="text-slate-400 font-medium">Total Area</div>
            <div className="font-mono text-slate-100 font-bold">
              {stateA.areaSqKm.toLocaleString()} sq km
              {stateA.areaSqKm > stateB.areaSqKm && (
                <Badge variant="gold" className="ml-2 text-[9px]">
                  Bigger
                </Badge>
              )}
            </div>
            <div className="font-mono text-slate-100 font-bold">
              {stateB.areaSqKm.toLocaleString()} sq km
              {stateB.areaSqKm > stateA.areaSqKm && (
                <Badge variant="cyan" className="ml-2 text-[9px]">
                  Bigger
                </Badge>
              )}
            </div>
          </div>

          {/* Major Rivers */}
          <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-slate-800/60">
            <div className="text-slate-400 font-medium">Major Rivers</div>
            <div className="text-slate-300">
              {stateA.rivers?.join(', ') || 'N/A'}
            </div>
            <div className="text-slate-300">
              {stateB.rivers?.join(', ') || 'N/A'}
            </div>
          </div>

          {/* Mountain Ranges */}
          <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-slate-800/60">
            <div className="text-slate-400 font-medium">Mountains / Terrain</div>
            <div className="text-slate-300">
              {stateA.mountains?.join(', ') || 'N/A'}
            </div>
            <div className="text-slate-300">
              {stateB.mountains?.join(', ') || 'N/A'}
            </div>
          </div>

          {/* Districts */}
          <div className="grid grid-cols-3 gap-2 py-1.5">
            <div className="text-slate-400 font-medium">District Count</div>
            <div className="font-mono font-bold text-amber-400">
              {stateA.districtCount} Districts
            </div>
            <div className="font-mono font-bold text-cyan-400">
              {stateB.districtCount} Districts
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
