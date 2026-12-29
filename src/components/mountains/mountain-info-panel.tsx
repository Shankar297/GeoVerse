import React from 'react';
import { X, Mountain, MapPin, Layers, Compass, Snowflake, Waves, GitCompare } from 'lucide-react';
import { Landform } from '../../data/mountains/mountainsData';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

export interface MountainInfoPanelProps {
  landform: Landform | null;
  onClose: () => void;
  onOpenCompare: () => void;
}

export const MountainInfoPanel: React.FC<MountainInfoPanelProps> = ({
  landform,
  onClose,
  onOpenCompare,
}) => {
  if (!landform) return null;

  return (
    <div className="glass-panel p-6 rounded-3xl border border-amber-500/30 shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto animate-fadeIn">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="gold">🏔️ {landform.rangeName}</Badge>
            <Badge variant="cyan">{landform.elevationMeters.toLocaleString()}m ({landform.elevationFeet.toLocaleString()}ft)</Badge>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Mountain className="w-6 h-6 text-amber-400" /> {landform.name}
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="sm"
            className="border-amber-500/40 text-amber-300 hover:bg-amber-500/10 text-xs py-1 px-2.5"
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

      {/* Overview */}
      <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
        {landform.overview}
      </p>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <Mountain className="w-3.5 h-3.5 text-amber-400" /> Peak Elevation
          </div>
          <div className="font-bold text-white text-sm font-mono">
            {landform.elevationMeters.toLocaleString()} m
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Location
          </div>
          <div className="font-bold text-slate-100 text-xs leading-snug">{landform.locationName}</div>
        </div>
      </div>

      {/* Geology Type */}
      <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
        <div className="text-slate-400 flex items-center gap-1 text-xs font-semibold">
          <Layers className="w-3.5 h-3.5 text-emerald-400" /> Geological Classification
        </div>
        <div className="text-xs text-slate-200 font-medium">{landform.geologicalClassification}</div>
      </div>

      {/* Mountain Passes */}
      {landform.passes && landform.passes.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-amber-400" /> Mountain Passes & Trails
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {landform.passes.map((p, idx) => (
              <Badge key={idx} variant="gold">
                {p}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Glaciers */}
      {landform.glaciers && landform.glaciers.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Snowflake className="w-3.5 h-3.5 text-cyan-400" /> Glaciers & Ice Sheets
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {landform.glaciers.map((g, idx) => (
              <Badge key={idx} variant="cyan">
                {g}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Origin Rivers */}
      {landform.originRivers && landform.originRivers.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Waves className="w-3.5 h-3.5 text-teal-400" /> Origin Rivers & Headwaters
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {landform.originRivers.map((r, idx) => (
              <Badge key={idx} variant="purple">
                {r}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Key Highlights */}
      <div>
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
          Key Geographic Highlights
        </h4>
        <ul className="space-y-1.5 text-xs text-slate-300">
          {landform.keyFeatures.map((kf, idx) => (
            <li key={idx} className="flex items-start gap-2 bg-slate-900/60 p-2 rounded-xl border border-slate-800">
              <span className="text-amber-400 font-bold">•</span>
              <span>{kf}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
