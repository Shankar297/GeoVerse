import React from 'react';
import { Mountain, Layers, Eye, Compass, Navigation } from 'lucide-react';
import { useIndiaTerrainStore } from '../../stores/indiaTerrainStore';
import { INDIA_TERRAIN_PRESETS } from '../../data/india/indiaTerrainData';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

export const ThreeDIndiaControls: React.FC = () => {
  const {
    exaggerationFactor,
    wireframeEnabled,
    contourLinesEnabled,
    hypsometricShadingEnabled,
    cameraPreset,
    setExaggerationFactor,
    toggleWireframe,
    toggleContourLines,
    toggleHypsometricShading,
    setCameraPreset,
  } = useIndiaTerrainStore();

  return (
    <div className="space-y-4">
      {/* 3D Telemetry HUD & Controls Header */}
      <div className="glass-panel p-4 rounded-3xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Mountain className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="font-bold text-white text-sm flex items-center gap-2">
              <span>3D India Topography & Elevation Mesh</span>
              <Badge variant="gold">Height Exaggeration: {exaggerationFactor.toFixed(1)}x</Badge>
            </div>
            <div className="text-[10px] text-slate-400 font-mono">
              Target View: {cameraPreset.name} • Pitch: {cameraPreset.pitchAngle}°
            </div>
          </div>
        </div>

        {/* Height Exaggeration Slider & Mesh Toggles */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Exaggeration Slider */}
          <div className="flex items-center gap-2 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
            <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
              <Compass className="w-3 h-3 text-amber-400" /> Height Multiplier:
            </span>
            <input
              type="range"
              min="1.0"
              max="5.0"
              step="0.5"
              value={exaggerationFactor}
              onChange={(e) => setExaggerationFactor(parseFloat(e.target.value))}
              className="w-24 accent-amber-400 cursor-pointer"
            />
            <span className="font-mono font-bold text-amber-400 text-xs">{exaggerationFactor.toFixed(1)}x</span>
          </div>

          {/* Wireframe Toggle */}
          <Button
            variant={wireframeEnabled ? 'primary' : 'outline'}
            size="sm"
            onClick={toggleWireframe}
            className="rounded-xl flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>Wireframe</span>
          </Button>

          {/* Contour Lines Toggle */}
          <Button
            variant={contourLinesEnabled ? 'primary' : 'outline'}
            size="sm"
            onClick={toggleContourLines}
            className="rounded-xl flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5 text-emerald-400" />
            <span>Contours</span>
          </Button>

          {/* Hypsometric Shading Toggle */}
          <Button
            variant={hypsometricShadingEnabled ? 'primary' : 'outline'}
            size="sm"
            onClick={toggleHypsometricShading}
            className="rounded-xl flex items-center gap-1.5"
          >
            <Mountain className="w-3.5 h-3.5 text-amber-400" />
            <span>Hypsometric</span>
          </Button>
        </div>
      </div>

      {/* Camera View Presets Buttons */}
      <div className="glass-card p-3 rounded-2xl border border-slate-800/80 flex items-center gap-2 overflow-x-auto scrollbar-none">
        <span className="text-[10px] font-mono uppercase font-bold text-slate-400 flex items-center gap-1 px-2 whitespace-nowrap">
          <Navigation className="w-3 h-3 text-amber-400" /> Regional Camera Presets:
        </span>

        {INDIA_TERRAIN_PRESETS.map((preset) => (
          <button
            key={preset.id}
            onClick={() => setCameraPreset(preset)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-all flex items-center gap-1.5 ${
              cameraPreset.id === preset.id
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/30'
                : 'bg-slate-900/90 text-slate-200 border-slate-800 hover:border-amber-500/60 hover:text-amber-300'
            }`}
          >
            <span>{preset.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
