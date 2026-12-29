import React, { useState } from 'react';
import { Modal } from '../ui/modal';
import { Badge } from '../ui/badge';
import { River, RIVERS_DATA } from '../../data/rivers/riversData';

export interface RiverComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRiverA?: River | null;
}

export const RiverComparisonModal: React.FC<RiverComparisonModalProps> = ({
  isOpen,
  onClose,
  initialRiverA,
}) => {
  const [riverA, setRiverA] = useState<River>(initialRiverA || RIVERS_DATA[0]);
  const [riverB, setRiverB] = useState<River>(RIVERS_DATA[2] || RIVERS_DATA[1]); // Godavari by default

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="🌊 River Hydrology Laboratory — Side-by-Side Comparison">
      <div className="space-y-6">
        {/* River Selectors */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-cyan-400 uppercase tracking-wider">River System A</label>
            <select
              value={riverA.id}
              onChange={(e) => {
                const match = RIVERS_DATA.find((r) => r.id === e.target.value);
                if (match) setRiverA(match);
              }}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              {RIVERS_DATA.map((r) => (
                <option key={r.id} value={r.id}>
                  💧 {r.name} ({r.category})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-amber-400 uppercase tracking-wider">River System B</label>
            <select
              value={riverB.id}
              onChange={(e) => {
                const match = RIVERS_DATA.find((r) => r.id === e.target.value);
                if (match) setRiverB(match);
              }}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 focus:outline-none focus:border-amber-500"
            >
              {RIVERS_DATA.map((r) => (
                <option key={r.id} value={r.id}>
                  💧 {r.name} ({r.category})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Side-by-Side Comparison Matrix */}
        <div className="grid grid-cols-2 gap-4 text-xs">
          {/* River A Card */}
          <div className="glass-card p-5 rounded-2xl border-cyan-500/30 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <Badge variant="cyan">River A</Badge>
                <h3 className="text-lg font-bold text-white mt-1">{riverA.name}</h3>
              </div>
              <span className="text-2xl font-black text-cyan-400 font-mono">{riverA.lengthKm.toLocaleString()} km</span>
            </div>

            <div className="space-y-2">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Origin / Source</span>
                <span className="font-semibold text-slate-200">{riverA.origin}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Outflow / Delta</span>
                <span className="font-semibold text-slate-200">{riverA.outflow}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Basin Area</span>
                <span className="font-mono text-cyan-300 font-bold">{riverA.basinAreaSqKm.toLocaleString()} sq km</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Major Dams</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {riverA.majorDams.map((d, i) => (
                    <Badge key={i} variant="cyan">
                      {d}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* River B Card */}
          <div className="glass-card p-5 rounded-2xl border-amber-500/30 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <Badge variant="gold">River B</Badge>
                <h3 className="text-lg font-bold text-white mt-1">{riverB.name}</h3>
              </div>
              <span className="text-2xl font-black text-amber-400 font-mono">{riverB.lengthKm.toLocaleString()} km</span>
            </div>

            <div className="space-y-2">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Origin / Source</span>
                <span className="font-semibold text-slate-200">{riverB.origin}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Outflow / Delta</span>
                <span className="font-semibold text-slate-200">{riverB.outflow}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Basin Area</span>
                <span className="font-mono text-amber-300 font-bold">{riverB.basinAreaSqKm.toLocaleString()} sq km</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Major Dams</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {riverB.majorDams.map((d, i) => (
                    <Badge key={i} variant="gold">
                      {d}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Insight Summary Banner */}
        <div className="glass-card p-4 rounded-2xl border-slate-800 text-xs space-y-1">
          <div className="font-bold text-slate-300">📊 Key Hydrological Metrics Comparison:</div>
          <div className="text-slate-400">
            • {riverA.lengthKm > riverB.lengthKm ? riverA.name : riverB.name} is longer by{' '}
            <strong className="text-white font-mono">{Math.abs(riverA.lengthKm - riverB.lengthKm).toLocaleString()} km</strong>.
            <br />• {riverA.basinAreaSqKm > riverB.basinAreaSqKm ? riverA.name : riverB.name} has a larger basin area by{' '}
            <strong className="text-white font-mono">{Math.abs(riverA.basinAreaSqKm - riverB.basinAreaSqKm).toLocaleString()} sq km</strong>.
          </div>
        </div>
      </div>
    </Modal>
  );
};
