import React, { useState } from 'react';
import { Eye, EyeOff, SlidersHorizontal, Map, Globe2, Mountain } from 'lucide-react';
import { useMapStore } from '../../stores/mapStore';
import { MapStyleMode } from '../../types/map';

export const MapLayerControl: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { styleMode, setStyleMode, layers, toggleLayer } = useMapStore();

  const styles: { mode: MapStyleMode; label: string; icon: React.FC<{ className?: string }> }[] = [
    { mode: 'dark', label: 'Dark Earth', icon: Globe2 },
    { mode: 'political', label: 'Political', icon: Map },
    { mode: 'physical', label: 'Physical', icon: Mountain },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl glass-panel text-xs font-semibold text-slate-200 border-slate-700/80 hover:border-cyan-500/50 transition-colors shadow-lg"
      >
        <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
        <span>Map Layers & Style</span>
      </button>

      {isOpen && (
        <div className="absolute top-12 right-0 z-30 w-64 glass-panel p-4 rounded-2xl border-slate-700/80 shadow-2xl space-y-4 animate-fadeIn">
          {/* Map Style Selector */}
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Basemap Style</div>
            <div className="grid grid-cols-3 gap-1.5">
              {styles.map((s) => {
                const Icon = s.icon;
                return (
                  <button
                    key={s.mode}
                    onClick={() => setStyleMode(s.mode)}
                    className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] font-medium border transition-all ${
                      styleMode === s.mode
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                        : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Map Layers Toggles */}
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Visible Layers</div>
            <div className="space-y-1.5">
              {layers.map((l) => (
                <button
                  key={l.id}
                  onClick={() => toggleLayer(l.id)}
                  className="w-full flex items-center justify-between p-2 rounded-xl text-xs bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors"
                >
                  <span className={l.visible ? 'text-slate-200 font-medium' : 'text-slate-500'}>
                    {l.name}
                  </span>
                  {l.visible ? (
                    <Eye className="w-4 h-4 text-cyan-400" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-slate-600" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
