import React, { useEffect, useRef, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Sparkles } from 'lucide-react';
import { MapLibreProvider } from '../../services/maps/maplibreProvider';
import { IndiaStateExtended, INDIA_STATES } from '../../data/india/statesData';
import { DistrictExtended } from '../../data/india/districtsData';
import { BOUNDARY_GEOJSON_DATA } from '../../data/world/countryBoundaries';
import { useExplorationStore } from '../../stores/explorationStore';
import { DraggableCard } from '../ui/draggable-card';

export interface IndiaMapContainerProps {
  selectedState: IndiaStateExtended | null;
  selectedDistrict: DistrictExtended | null;
  onSelectState: (state: IndiaStateExtended) => void;
  filteredStates?: IndiaStateExtended[];
}

export const IndiaMapContainer: React.FC<IndiaMapContainerProps> = ({
  selectedState,
  selectedDistrict,
  onSelectState,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const providerRef = useRef<MapLibreProvider | null>(null);
  const [hoveredState, setHoveredState] = useState<IndiaStateExtended | null>(null);
  const { setActiveEntity } = useExplorationStore();

  useEffect(() => {
    if (!containerRef.current) return;

    const provider = new MapLibreProvider();
    provider.initialize(containerRef.current, {
      center: [78.9629, 20.5937],
      zoom: 4.8,
      pitch: 0,
      bearing: 0,
    });

    provider.onFeatureClick((evt) => {
      const match = INDIA_STATES.find(
        (s) => s.name.toLowerCase() === evt.name.toLowerCase() || s.id === evt.id
      );
      if (match) {
        onSelectState(match);
        setActiveEntity({ id: match.id, category: 'state', name: match.name });
      }
    });

    provider.onFeatureHover((evt) => {
      if (evt) {
        const match = INDIA_STATES.find(
          (s) => s.name.toLowerCase() === evt.name.toLowerCase() || s.id === evt.id
        );
        setHoveredState(match || null);
      } else {
        setHoveredState(null);
      }
    });

    providerRef.current = provider;

    return () => {
      provider.destroy();
      providerRef.current = null;
    };
  }, []);

  // Update MapLibre camera zoom & render GeoJSON boundary highlight for District or State
  useEffect(() => {
    if (!providerRef.current) return;

    // 1. District Selection Priority
    if (selectedDistrict) {
      if (selectedDistrict.bounds) {
        providerRef.current.fitBounds(
          [selectedDistrict.bounds.southWest, selectedDistrict.bounds.northEast],
          60
        );
      } else {
        providerRef.current.flyTo(
          [selectedDistrict.location.lng, selectedDistrict.location.lat],
          8.5,
          15,
          0
        );
      }

      // Render cyan glowing district boundary
      const districtBoundary = BOUNDARY_GEOJSON_DATA[selectedDistrict.id];
      if (districtBoundary) {
        providerRef.current.setSelectedBoundary(districtBoundary, '#06b6d4');
      } else {
        providerRef.current.setSelectedBoundary(null);
      }
      return;
    }

    // 2. State Selection Priority
    if (selectedState) {
      if (selectedState.bounds) {
        providerRef.current.fitBounds(
          [selectedState.bounds.southWest, selectedState.bounds.northEast],
          60
        );
      } else {
        providerRef.current.flyTo(
          [selectedState.location.lng, selectedState.location.lat],
          6.0,
          15,
          0
        );
      }

      // Render amber glowing state boundary
      const stateBoundary = BOUNDARY_GEOJSON_DATA[selectedState.id];
      if (stateBoundary) {
        providerRef.current.setSelectedBoundary(stateBoundary, '#f59e0b');
      } else {
        providerRef.current.setSelectedBoundary(null);
      }
      return;
    }

    // 3. Reset
    providerRef.current.setSelectedBoundary(null);
  }, [selectedState, selectedDistrict]);

  const handleZoomIn = () => {
    if (providerRef.current) providerRef.current.setCenter([78.9629, 20.5937], 6);
  };

  const handleZoomOut = () => {
    if (providerRef.current) providerRef.current.setCenter([78.9629, 20.5937], 4);
  };

  const handleReset = () => {
    if (providerRef.current) {
      providerRef.current.setSelectedBoundary(null);
      providerRef.current.flyTo([78.9629, 20.5937], 4.8, 0, 0);
    }
  };

  return (
    <div className="relative w-full h-full min-h-[500px] rounded-3xl overflow-hidden glass-card border border-slate-800 shadow-2xl">
      {/* MapLibre Canvas Container */}
      <div ref={containerRef} className="w-full h-full min-h-[500px] bg-slate-950" />

      {/* Draggable Telemetry Header for Selected District or State */}
      {selectedDistrict ? (
        <div className="absolute top-4 left-4 z-30 max-w-sm">
          <DraggableCard className="glass-panel px-4 py-2 rounded-2xl text-xs text-slate-200 border-cyan-500/40 shadow-2xl">
            <div className="flex items-center gap-3">
              <span className="text-base shrink-0">📍</span>
              <div>
                <div className="font-bold text-white text-sm">{selectedDistrict.name} District</div>
                <div className="text-[10px] text-cyan-400 font-mono">
                  HQ: {selectedDistrict.headquarters} • Area: {selectedDistrict.areaSqKm.toLocaleString()} sq km • Pop: {(selectedDistrict.population / 1000000).toFixed(2)}M
                </div>
              </div>
            </div>
          </DraggableCard>
        </div>
      ) : selectedState ? (
        <div className="absolute top-4 left-4 z-30 max-w-sm">
          <DraggableCard className="glass-panel px-4 py-2 rounded-2xl text-xs text-slate-200 border-amber-500/40 shadow-2xl">
            <div className="flex items-center gap-3">
              <span className="text-base shrink-0">🇮🇳</span>
              <div>
                <div className="font-bold text-white text-sm">{selectedState.name} State</div>
                <div className="text-[10px] text-amber-400 font-mono">
                  Capital: {selectedState.capital} • Area: {selectedState.areaSqKm.toLocaleString()} sq km
                </div>
              </div>
            </div>
          </DraggableCard>
        </div>
      ) : null}

      {/* Hover Telemetry */}
      {hoveredState && !selectedState && !selectedDistrict && (
        <div className="absolute top-4 left-4 z-20 glass-panel px-3 py-2 rounded-xl text-xs text-slate-200 border-slate-700 flex items-center gap-2 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>
            <strong className="text-white">{hoveredState.name}</strong> • Capital: {hoveredState.capital}
          </span>
        </div>
      )}

      {/* Floating Controls */}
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
