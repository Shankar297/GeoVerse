import React from 'react';
import { X, Waves, MapPin, Maximize2, GitFork, Building2, Landmark, GitCompare } from 'lucide-react';
import { River } from '../../data/rivers/riversData';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

export interface RiverInfoPanelProps {
  river: River | null;
  onClose: () => void;
  onOpenCompare: () => void;
}

export const RiverInfoPanel: React.FC<RiverInfoPanelProps> = ({
  river,
  onClose,
  onOpenCompare,
}) => {
  if (!river) return null;

  return (
    <div className="glass-panel p-6 rounded-3xl border border-cyan-500/30 shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto animate-fadeIn">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="cyan">💧 {river.category} River System</Badge>
            <Badge variant="gold">{river.lengthKm.toLocaleString()} km Length</Badge>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Waves className="w-6 h-6 text-cyan-400" /> {river.name}
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="sm"
            className="border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/10 text-xs py-1 px-2.5"
            onClick={onOpenCompare}
          >
            <GitCompare className="w-3.5 h-3.5 mr-1" /> Compare
          </Button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Overview text */}
      <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
        {river.overview}
      </p>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Origin / Source
          </div>
          <div className="font-bold text-slate-100 text-xs leading-snug">{river.origin}</div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <Waves className="w-3.5 h-3.5 text-cyan-400" /> Outflow / Mouth
          </div>
          <div className="font-bold text-slate-100 text-xs leading-snug">{river.outflow}</div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <Maximize2 className="w-3.5 h-3.5 text-amber-400" /> Basin Area
          </div>
          <div className="font-bold text-slate-100 text-sm font-mono">
            {river.basinAreaSqKm.toLocaleString()} sq km
          </div>
        </div>

        {river.dischargeM3s && (
          <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="text-slate-400 flex items-center gap-1 mb-1">
              <Waves className="w-3.5 h-3.5 text-purple-400" /> Water Discharge
            </div>
            <div className="font-bold text-slate-100 text-sm font-mono">
              {river.dischargeM3s.toLocaleString()} m³/s
            </div>
          </div>
        )}
      </div>

      {/* Basin States / Countries */}
      <div>
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
          Basin States & Territories
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {river.basinStatesOrCountries.map((st, idx) => (
            <Badge key={idx} variant="gold">
              {st}
            </Badge>
          ))}
        </div>
      </div>

      {/* Tributaries Breakdown */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
          <GitFork className="w-3.5 h-3.5 text-cyan-400" /> Major Tributary System
        </h4>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
            <div className="font-bold text-cyan-300 text-[11px] mb-1">← Left Bank Tributaries</div>
            <div className="flex flex-wrap gap-1">
              {river.leftBankTributaries.map((t, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-950 text-[10px] text-slate-300">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
            <div className="font-bold text-amber-300 text-[11px] mb-1">Right Bank Tributaries →</div>
            <div className="flex flex-wrap gap-1">
              {river.rightBankTributaries.map((t, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-950 text-[10px] text-slate-300">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dams & Reservoirs */}
      {river.majorDams && river.majorDams.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Landmark className="w-3.5 h-3.5 text-amber-400" /> Major Dams & Hydro-power Reservoirs
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {river.majorDams.map((d, idx) => (
              <Badge key={idx} variant="cyan">
                {d}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Cities along the River */}
      {river.riparianCities && river.riparianCities.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5 text-emerald-400" /> Major Cities Along Riverbanks
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {river.riparianCities.map((c, idx) => (
              <Badge key={idx} variant="purple">
                {c}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
