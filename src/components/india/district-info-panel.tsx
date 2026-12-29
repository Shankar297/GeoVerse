import React from 'react';
import { X, MapPin, Users, Maximize2, Waves, Compass, Landmark, Building2 } from 'lucide-react';
import { DistrictExtended } from '../../data/india/districtsData';
import { Badge } from '../ui/badge';

export interface DistrictInfoPanelProps {
  district: DistrictExtended | null;
  onClose: () => void;
}

export const DistrictInfoPanel: React.FC<DistrictInfoPanelProps> = ({
  district,
  onClose,
}) => {
  if (!district) return null;

  return (
    <div className="glass-panel p-6 rounded-3xl border border-cyan-500/30 shadow-2xl space-y-5 max-h-[80vh] overflow-y-auto animate-fadeIn">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="cyan">📍 {district.stateName} District</Badge>
            <Badge variant="gold">HQ: {district.headquarters}</Badge>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">{district.name} District</h2>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Overview text */}
      <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
        {district.overview}
      </p>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Headquarters
          </div>
          <div className="font-bold text-slate-100 text-sm">{district.headquarters}</div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <Users className="w-3.5 h-3.5 text-amber-400" /> Population
          </div>
          <div className="font-bold text-slate-100 text-sm font-mono">
            {(district.population / 1000000).toFixed(2)} Million
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <Maximize2 className="w-3.5 h-3.5 text-emerald-400" /> Area
          </div>
          <div className="font-bold text-slate-100 text-sm font-mono">
            {district.areaSqKm.toLocaleString()} sq km
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <Compass className="w-3.5 h-3.5 text-purple-400" /> Terrain Type
          </div>
          <div className="font-bold text-slate-100 text-xs truncate">
            {district.geographyType}
          </div>
        </div>
      </div>

      {/* Major Cities & Towns */}
      {district.majorCities && district.majorCities.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5 text-cyan-400" /> Major Towns & Cities
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {district.majorCities.map((c, idx) => (
              <Badge key={idx} variant="cyan">
                {c}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Rivers */}
      {district.rivers && district.rivers.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Waves className="w-3.5 h-3.5 text-teal-400" /> Rivers & Waterways
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {district.rivers.map((r, idx) => (
              <Badge key={idx} variant="purple">
                {r}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Landmarks */}
      {district.landmarks && district.landmarks.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Landmark className="w-3.5 h-3.5 text-amber-400" /> Famous Landmarks & Geography
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {district.landmarks.map((l, idx) => (
              <Badge key={idx} variant="gold">
                {l}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
