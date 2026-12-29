import React, { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { ZoomIn, ZoomOut, RotateCcw, Waves } from 'lucide-react';
import { River, RIVERS_DATA } from '../../data/rivers/riversData';
import { DraggableCard } from '../ui/draggable-card';
import { DraggableBadge } from '../ui/draggable-badge';

export interface RiverMapContainerProps {
  selectedRiver: River | null;
  onSelectRiver: (river: River) => void;
  filteredRivers?: River[];
}

export const RiverMapContainer: React.FC<RiverMapContainerProps> = ({
  selectedRiver,
  onSelectRiver,
  filteredRivers = RIVERS_DATA,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
      center: [78.9629, 22.5937],
      zoom: 4.5,
      attributionControl: false,
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'top-right');

    map.on('load', () => {
      // GeoJSON FeatureCollection of River Course Lines with distinct per-river colors
      const riverFeatures = filteredRivers.map((r) => ({
        type: 'Feature',
        properties: { id: r.id, name: r.name, color: r.color },
        geometry: {
          type: 'LineString',
          coordinates: r.courseCoordinates,
        },
      }));

      map.addSource('rivers-src', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: riverFeatures as any,
        },
      });

      // Ambient Glowing River Line Layer driven by feature property 'color'
      map.addLayer({
        id: 'rivers-glow-layer',
        type: 'line',
        source: 'rivers-src',
        paint: {
          'line-color': ['get', 'color'],
          'line-width': 5,
          'line-opacity': 0.9,
        },
      });

      // Animated Water Flow Overlay Layer
      map.addLayer({
        id: 'rivers-flow-layer',
        type: 'line',
        source: 'rivers-src',
        paint: {
          'line-color': '#ffffff',
          'line-width': 2,
          'line-opacity': 0.9,
          'line-dasharray': [2, 2],
        },
      });
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update camera and fit bounds to selected river
  useEffect(() => {
    if (!mapRef.current) return;

    if (selectedRiver) {
      if (selectedRiver.bounds) {
        mapRef.current.fitBounds(
          [selectedRiver.bounds.southWest, selectedRiver.bounds.northEast],
          { padding: 60, duration: 1500 }
        );
      } else {
        mapRef.current.flyTo({
          center: [selectedRiver.originLocation.lng, selectedRiver.originLocation.lat],
          zoom: 6,
          duration: 1500,
        });
      }
    }
  }, [selectedRiver]);

  const handleZoomIn = () => {
    if (mapRef.current) mapRef.current.zoomIn();
  };

  const handleZoomOut = () => {
    if (mapRef.current) mapRef.current.zoomOut();
  };

  const handleReset = () => {
    if (mapRef.current) {
      mapRef.current.flyTo({ center: [78.9629, 22.5937], zoom: 4.5, duration: 1500 });
    }
  };

  return (
    <div className="relative w-full h-full min-h-[500px] rounded-3xl overflow-hidden glass-card border border-slate-800 shadow-2xl">
      {/* MapLibre Canvas */}
      <div ref={containerRef} className="w-full h-full min-h-[500px] bg-slate-950" />

      {/* Draggable Individual River Badges */}
      <div className="absolute inset-0 pointer-events-none p-4 z-20">
        {filteredRivers.map((r) => {
          const isSelected = selectedRiver?.id === r.id;
          const loc = r.labelLocation || r.originLocation;

          return (
            <DraggableBadge
              key={r.id}
              onClick={() => onSelectRiver(r)}
              style={{
                position: 'absolute',
                left: `${((loc.lng - 68) / 30) * 100}%`,
                top: `${((37 - loc.lat) / 30) * 100}%`,
                borderColor: isSelected ? r.color : undefined,
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border shadow-lg ${
                isSelected
                  ? 'bg-slate-900 text-white scale-110 ring-4 ring-cyan-500/50 font-black shadow-xl z-30'
                  : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:bg-slate-800 z-10'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shadow-sm animate-pulse shrink-0"
                style={{ backgroundColor: r.color }}
              />
              <Waves className="w-3.5 h-3.5 shrink-0" style={{ color: r.color }} />
              <span>{r.name}</span>
            </DraggableBadge>
          );
        })}
      </div>

      {/* Draggable Selected River Telemetry Header */}
      {selectedRiver && (
        <div className="absolute top-4 left-4 z-30 max-w-sm">
          <DraggableCard className="glass-panel px-4 py-2 rounded-2xl text-xs text-slate-200 border-slate-700 shadow-2xl">
            <div className="flex items-center gap-3">
              <span
                className="w-3.5 h-3.5 rounded-full shadow-md shrink-0"
                style={{ backgroundColor: selectedRiver.color }}
              />
              <div>
                <div className="font-bold text-white text-sm flex items-center gap-1.5">
                  <span>{selectedRiver.name}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-900 text-slate-300 font-mono">
                    {selectedRiver.category}
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                  Length: {selectedRiver.lengthKm.toLocaleString()} km • Basin: {selectedRiver.basinAreaSqKm.toLocaleString()} sq km
                </div>
              </div>
            </div>
          </DraggableCard>
        </div>
      )}

      {/* Controls */}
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
