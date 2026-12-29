import React from 'react';
import { MapPin, ChevronRight, Compass } from 'lucide-react';
import { DistrictExtended } from '../../data/india/districtsData';
import { IndiaStateExtended } from '../../data/india/statesData';

export interface DistrictListOverlayProps {
  state: IndiaStateExtended;
  districts: DistrictExtended[];
  selectedDistrict: DistrictExtended | null;
  onSelectDistrict: (district: DistrictExtended) => void;
}

export const DistrictListOverlay: React.FC<DistrictListOverlayProps> = ({
  state,
  districts,
  selectedDistrict,
  onSelectDistrict,
}) => {
  if (districts.length === 0) {
    return (
      <div className="glass-card p-4 rounded-2xl border-slate-800 text-center text-xs text-slate-400">
        District dataset loading for {state.name}... ({state.districtCount} Districts total)
      </div>
    );
  }

  return (
    <div className="glass-card p-4 rounded-2xl border-slate-800 space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
          <Compass className="w-3.5 h-3.5 text-cyan-400" /> {state.name} Districts ({districts.length}/{state.districtCount})
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
        {districts.map((d) => {
          const isSelected = selectedDistrict?.id === d.id;
          return (
            <button
              key={d.id}
              onClick={() => onSelectDistrict(d)}
              className={`flex items-center justify-between p-2.5 rounded-xl text-xs border text-left transition-all ${
                isSelected
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold shadow-sm'
                  : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`} />
                <div>
                  <div className="font-semibold text-slate-100">{d.name}</div>
                  <div className="text-[10px] text-slate-400">HQ: {d.headquarters}</div>
                </div>
              </div>

              <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
