import React from 'react';
import { ChevronRight, Globe } from 'lucide-react';
import { IndiaStateExtended, INDIA_STATES } from '../../data/india/statesData';
import { DistrictExtended, getDistrictsByState } from '../../data/india/districtsData';

export interface DistrictNavigationBarProps {
  selectedState: IndiaStateExtended | null;
  selectedDistrict: DistrictExtended | null;
  onSelectState: (state: IndiaStateExtended | null) => void;
  onSelectDistrict: (district: DistrictExtended | null) => void;
}

export const DistrictNavigationBar: React.FC<DistrictNavigationBarProps> = ({
  selectedState,
  selectedDistrict,
  onSelectState,
  onSelectDistrict,
}) => {
  const availableDistricts = selectedState ? getDistrictsByState(selectedState.id) : [];

  return (
    <div className="flex items-center gap-2 overflow-x-auto p-3 rounded-2xl glass-panel border border-slate-800 text-xs">
      {/* Root level: Republic of India */}
      <button
        onClick={() => {
          onSelectState(null);
          onSelectDistrict(null);
        }}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-colors whitespace-nowrap ${
          !selectedState
            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
            : 'text-slate-400 hover:text-white hover:bg-slate-800'
        }`}
      >
        <Globe className="w-3.5 h-3.5 text-amber-400" />
        <span>India</span>
      </button>

      {/* State level */}
      {selectedState && (
        <>
          <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" />
          <div className="flex items-center gap-1.5">
            <select
              value={selectedState.id}
              onChange={(e) => {
                const match = INDIA_STATES.find((s) => s.id === e.target.value);
                if (match) {
                  onSelectState(match);
                  onSelectDistrict(null);
                }
              }}
              className={`px-3 py-1.5 rounded-xl font-bold bg-slate-900 border text-xs focus:outline-none transition-colors ${
                selectedState && !selectedDistrict
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'text-slate-300 border-slate-700'
              }`}
            >
              {INDIA_STATES.map((s) => (
                <option key={s.id} value={s.id}>
                  🇮🇳 {s.name} ({s.code})
                </option>
              ))}
            </select>
          </div>
        </>
      )}

      {/* District level */}
      {selectedState && availableDistricts.length > 0 && (
        <>
          <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" />
          <div className="flex items-center gap-1.5">
            <select
              value={selectedDistrict?.id || ''}
              onChange={(e) => {
                if (!e.target.value) {
                  onSelectDistrict(null);
                } else {
                  const match = availableDistricts.find((d) => d.id === e.target.value);
                  if (match) onSelectDistrict(match);
                }
              }}
              className={`px-3 py-1.5 rounded-xl font-bold bg-slate-900 border text-xs focus:outline-none transition-colors ${
                selectedDistrict
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                  : 'text-slate-400 border-slate-800'
              }`}
            >
              <option value="">-- Select District ({availableDistricts.length}) --</option>
              {availableDistricts.map((d) => (
                <option key={d.id} value={d.id}>
                  📍 {d.name} District
                </option>
              ))}
            </select>
          </div>
        </>
      )}
    </div>
  );
};
