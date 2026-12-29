import React from 'react';
import { RotateCw, Sun, Moon, Sparkles, Globe, Layers } from 'lucide-react';
import { useGlobeStore, GlobeMapStyle } from '../../stores/globeStore';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

export const GlobeControls: React.FC = () => {
  const {
    cameraPosition,
    autoRotate,
    atmosphereEnabled,
    lightingEnabled,
    mapStyle,
    toggleAutoRotate,
    toggleAtmosphere,
    toggleLighting,
    setMapStyle,
  } = useGlobeStore();

  const altitudeKm = Math.round(cameraPosition.altitudeMeters / 1000);

  return (
    <div className="space-y-4">
      {/* 3D Telemetry HUD Header */}
      <div className="glass-panel p-4 rounded-3xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Globe className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <div className="font-bold text-white text-sm flex items-center gap-2">
              <span>Three.js 3D Earth Engine</span>
              <Badge variant="cyan">3D Orbit Mode</Badge>
            </div>
            <div className="text-[10px] text-slate-400 font-mono">
              Target: {cameraPosition.lat.toFixed(2)}° N, {cameraPosition.lng.toFixed(2)}° E • Alt: {altitudeKm.toLocaleString()} km
            </div>
          </div>
        </div>

        {/* Map Layer Style Selector & 3D Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Map Layer Switcher */}
          <div className="flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800 text-xs">
            <span className="text-[10px] font-mono text-slate-400 px-2 flex items-center gap-1">
              <Layers className="w-3 h-3 text-cyan-400" /> Mode:
            </span>
            {(['satellite', 'political', 'physical'] as GlobeMapStyle[]).map((style) => (
              <button
                key={style}
                onClick={() => setMapStyle(style)}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all flex items-center gap-1 ${
                  mapStyle === style
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {style === 'satellite' ? (
                  <>🛰️ Satellite</>
                ) : style === 'political' ? (
                  <>🗺️ Political Map</>
                ) : (
                  <>🏔️ Physical</>
                )}
              </button>
            ))}
          </div>

          <Button
            variant={autoRotate ? 'primary' : 'outline'}
            size="sm"
            onClick={toggleAutoRotate}
            className="rounded-xl flex items-center gap-1.5"
          >
            <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
            <span>Auto Rotate</span>
          </Button>

          <Button
            variant={atmosphereEnabled ? 'primary' : 'outline'}
            size="sm"
            onClick={toggleAtmosphere}
            className="rounded-xl flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Atmosphere</span>
          </Button>

          <Button
            variant={lightingEnabled ? 'primary' : 'outline'}
            size="sm"
            onClick={toggleLighting}
            className="rounded-xl flex items-center gap-1.5"
          >
            {lightingEnabled ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-indigo-400" />}
            <span>{lightingEnabled ? 'Day' : 'Night'}</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
