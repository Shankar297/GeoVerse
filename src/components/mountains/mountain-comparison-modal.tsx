import React, { useState } from 'react';
import { Modal } from '../ui/modal';
import { Badge } from '../ui/badge';
import { Landform, MOUNTAINS_DATA } from '../../data/mountains/mountainsData';

export interface MountainComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialLandformA?: Landform | null;
}

export const MountainComparisonModal: React.FC<MountainComparisonModalProps> = ({
  isOpen,
  onClose,
  initialLandformA,
}) => {
  const [landformA, setLandformA] = useState<Landform>(initialLandformA || MOUNTAINS_DATA[0]);
  const [landformB, setLandformB] = useState<Landform>(MOUNTAINS_DATA[1] || MOUNTAINS_DATA[2]); // K2 by default

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="🏔️ Orography Laboratory — Peak & Landform Comparison">
      <div className="space-y-6">
        {/* Selectors */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-amber-400 uppercase tracking-wider">Landform A</label>
            <select
              value={landformA.id}
              onChange={(e) => {
                const match = MOUNTAINS_DATA.find((m) => m.id === e.target.value);
                if (match) setLandformA(match);
              }}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 focus:outline-none focus:border-amber-500"
            >
              {MOUNTAINS_DATA.map((m) => (
                <option key={m.id} value={m.id}>
                  🏔️ {m.name} ({m.elevationMeters.toLocaleString()}m)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Landform B</label>
            <select
              value={landformB.id}
              onChange={(e) => {
                const match = MOUNTAINS_DATA.find((m) => m.id === e.target.value);
                if (match) setLandformB(match);
              }}
              className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              {MOUNTAINS_DATA.map((m) => (
                <option key={m.id} value={m.id}>
                  🏔️ {m.name} ({m.elevationMeters.toLocaleString()}m)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Side-by-Side Matrix */}
        <div className="grid grid-cols-2 gap-4 text-xs">
          {/* Card A */}
          <div className="glass-card p-5 rounded-2xl border-amber-500/30 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <Badge variant="gold">Summit A</Badge>
                <h3 className="text-lg font-bold text-white mt-1">{landformA.name}</h3>
              </div>
              <span className="text-2xl font-black text-amber-400 font-mono">{landformA.elevationMeters.toLocaleString()} m</span>
            </div>

            <div className="space-y-2">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Mountain Range</span>
                <span className="font-semibold text-slate-200">{landformA.rangeName}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Location</span>
                <span className="font-semibold text-slate-200">{landformA.locationName}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Geology Type</span>
                <span className="font-semibold text-amber-300">{landformA.geologicalClassification}</span>
              </div>
            </div>
          </div>

          {/* Card B */}
          <div className="glass-card p-5 rounded-2xl border-cyan-500/30 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <Badge variant="cyan">Summit B</Badge>
                <h3 className="text-lg font-bold text-white mt-1">{landformB.name}</h3>
              </div>
              <span className="text-2xl font-black text-cyan-400 font-mono">{landformB.elevationMeters.toLocaleString()} m</span>
            </div>

            <div className="space-y-2">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Mountain Range</span>
                <span className="font-semibold text-slate-200">{landformB.rangeName}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Location</span>
                <span className="font-semibold text-slate-200">{landformB.locationName}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase">Geology Type</span>
                <span className="font-semibold text-cyan-300">{landformB.geologicalClassification}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Insight Summary */}
        <div className="glass-card p-4 rounded-2xl border-slate-800 text-xs space-y-1">
          <div className="font-bold text-slate-300">📊 Elevation Height Insight:</div>
          <div className="text-slate-400">
            • {landformA.elevationMeters > landformB.elevationMeters ? landformA.name : landformB.name} is higher by{' '}
            <strong className="text-white font-mono">{Math.abs(landformA.elevationMeters - landformB.elevationMeters).toLocaleString()} meters</strong> (
            {Math.abs(landformA.elevationFeet - landformB.elevationFeet).toLocaleString()} feet).
          </div>
        </div>
      </div>
    </Modal>
  );
};
