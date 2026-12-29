import React, { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { ZoomIn, ZoomOut, RotateCcw, Mountain, Sparkles, MapPin } from 'lucide-react';
import { Landform, MOUNTAINS_DATA } from '../../data/mountains/mountainsData';
import { DraggableCard } from '../ui/draggable-card';
import { DraggableBadge } from '../ui/draggable-badge';

export interface MountainMapContainerProps {
  selectedLandform: Landform | null;
  onSelectLandform: (landform: Landform) => void;
  filteredLandforms?: Landform[];
}

export const MountainMapContainer: React.FC<MountainMapContainerProps> = ({
  selectedLandform,
  onSelectLandform,
  filteredLandforms = MOUNTAINS_DATA,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [markerPositions, setMarkerPositions] = useState<Record<string, { x: number; y: number }>>({});

  useEffect(() => {
    if (!containerRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
      center: [78.9629, 22.5937],
      zoom: 4.5,
      pitch: 30,
      attributionControl: false,
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'top-right');

    const updatePositions = () => {
      const positions: Record<string, { x: number; y: number }> = {};
      filteredLandforms.forEach((m) => {
        const point = map.project([m.location.lng, m.location.lat]);
        positions[m.id] = { x: point.x, y: point.y };
      });
      setMarkerPositions(positions);
    };

    map.on('load', updatePositions);
    map.on('move', updatePositions);
    map.on('zoom', updatePositions);
    map.on('pitch', updatePositions);
    map.on('rotate', updatePositions);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [filteredLandforms]);

  useEffect(() => {
    if (!mapRef.current || !selectedLandform) return;

    mapRef.current.flyTo({
      center: [selectedLandform.location.lng, selectedLandform.location.lat],
      zoom: selectedLandform.type === 'Peak' ? 7.5 : 5.8,
      pitch: 40,
      padding: { top: 90, bottom: 40, left: 40, right: 40 },
      duration: 1500,
    });
  }, [selectedLandform]);

  const handleZoomIn = () => {
    if (mapRef.current) mapRef.current.zoomIn();
  };

  const handleZoomOut = () => {
    if (mapRef.current) mapRef.current.zoomOut();
  };

  const handleReset = () => {
    if (mapRef.current) {
      mapRef.current.flyTo({ center: [78.9629, 22.5937], zoom: 4.5, pitch: 30, duration: 1500 });
    }
  };

  const selectedPos = selectedLandform ? markerPositions[selectedLandform.id] : null;

  return (
    <div className="relative w-full h-full min-h-[500px] rounded-3xl overflow-hidden glass-card border border-slate-800 shadow-2xl">
      {/* MapLibre WebGL Canvas */}
      <div ref={containerRef} className="w-full h-full min-h-[500px] bg-slate-950" />

      {/* High-Visibility Animated Pulsing Summit Radar Beacon */}
      {selectedPos && (
        <div
          className="absolute pointer-events-none transform -translate-x-1/2 -translate-y-1/2 z-10"
          style={{ left: `${selectedPos.x}px`, top: `${selectedPos.y}px` }}
        >
          <div className="w-32 h-32 rounded-full border-2 border-amber-400/80 bg-amber-500/10 animate-ping absolute -inset-10" />
          <div className="w-20 h-20 rounded-full border border-amber-300 border-dashed animate-spin-slow absolute -inset-4 shadow-[0_0_25px_rgba(245,158,11,0.8)]" />
          <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/60 ring-4 ring-amber-300 animate-bounce">
            <MapPin className="w-5 h-5 fill-slate-950" />
          </div>
        </div>
      )}

      {/* Draggable Individual Mountain Peak Badges */}
      <div className="absolute inset-0 pointer-events-none p-4 z-20">
        {filteredLandforms.map((m) => {
          const pos = markerPositions[m.id];
          if (!pos) return null;
          const isSelected = selectedLandform?.id === m.id;

          return (
            <DraggableBadge
              key={m.id}
              onClick={() => onSelectLandform(m)}
              style={{
                position: 'absolute',
                left: `${pos.x}px`,
                top: `${pos.y}px`,
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border shadow-lg ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 border-amber-300 scale-125 ring-4 ring-amber-400/60 font-black shadow-2xl shadow-amber-500/80 z-30'
                  : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:bg-slate-800 hover:border-amber-400 z-10'
              }`}
            >
              <Mountain className={`w-3.5 h-3.5 ${isSelected ? 'text-slate-950' : 'text-amber-400'}`} />
              <span>{m.name.split('(')[0].trim()}</span>
              <span
                className={`px-1.5 py-0.2 rounded-md font-mono text-[10px] ${
                  isSelected ? 'bg-slate-950 text-amber-300' : 'bg-slate-950/80 text-amber-400'
                }`}
              >
                {m.elevationMeters.toLocaleString()}m
              </span>
            </DraggableBadge>
          );
        })}
      </div>

      {/* Draggable Telemetry Header Banner */}
      {selectedLandform && (
        <div className="absolute top-4 left-4 z-30 max-w-sm">
          <DraggableCard className="glass-panel px-4 py-2 rounded-2xl text-xs text-slate-200 border-amber-500/40 shadow-2xl">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <div className="font-bold text-white text-sm">{selectedLandform.name}</div>
                <div className="text-[10px] text-amber-300 font-mono">
                  Elevation: {selectedLandform.elevationMeters.toLocaleString()} m ({selectedLandform.elevationFeet.toLocaleString()} ft) • {selectedLandform.rangeName}
                </div>
              </div>
            </div>
          </DraggableCard>
        </div>
      )}

      {/* Map Controls */}
      <div className="absolute bottom-6 right-6 z-30 flex flex-col gap-2 glass-panel p-1.5 rounded-2xl border-slate-800 shadow-xl">
        <button
          onClick={handleZoomIn}
          className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={handleZoomOut}
          className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={handleReset}
          className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors border-t border-slate-800 mt-1"
          title="Reset View"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
