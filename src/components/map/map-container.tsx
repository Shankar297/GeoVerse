import React, { useEffect, useRef, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Sparkles } from 'lucide-react';
import { MapLibreProvider } from '../../services/maps/maplibreProvider';
import { Country } from '../../types/geography';
import { WORLD_COUNTRIES } from '../../data/world/countriesData';
import { BOUNDARY_GEOJSON_DATA } from '../../data/world/countryBoundaries';
import { useMapStore } from '../../stores/mapStore';
import { useExplorationStore } from '../../stores/explorationStore';
import { DraggableCard } from '../ui/draggable-card';

export interface MapContainerProps {
  selectedCountry: Country | null;
  onSelectCountry: (country: Country) => void;
  filteredCountries?: Country[];
}

export const MapContainer: React.FC<MapContainerProps> = ({
  selectedCountry,
  onSelectCountry,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const providerRef = useRef<MapLibreProvider | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<Country | null>(null);

  const { viewport, setViewport, resetView } = useMapStore();
  const { setActiveEntity } = useExplorationStore();

  useEffect(() => {
    if (!containerRef.current) return;

    const provider = new MapLibreProvider();
    provider.initialize(containerRef.current, {
      center: viewport.center,
      zoom: viewport.zoom,
      pitch: viewport.pitch,
      bearing: viewport.bearing,
    });

    provider.onFeatureClick((evt) => {
      const match = WORLD_COUNTRIES.find(
        (c) => c.name.toLowerCase() === evt.name.toLowerCase() || c.id === evt.id
      );
      if (match) {
        onSelectCountry(match);
        setActiveEntity({ id: match.id, category: 'country', name: match.name });
      }
    });

    provider.onFeatureHover((evt) => {
      if (evt) {
        const match = WORLD_COUNTRIES.find(
          (c) => c.name.toLowerCase() === evt.name.toLowerCase() || c.id === evt.id
        );
        setHoveredCountry(match || null);
      } else {
        setHoveredCountry(null);
      }
    });

    providerRef.current = provider;

    return () => {
      provider.destroy();
      providerRef.current = null;
    };
  }, []);

  // Fit camera bounds & render high-res GeoJSON boundary polygon
  useEffect(() => {
    if (selectedCountry && providerRef.current) {
      if (selectedCountry.bounds) {
        providerRef.current.fitBounds(
          [selectedCountry.bounds.southWest, selectedCountry.bounds.northEast],
          60
        );
      } else {
        providerRef.current.flyTo(
          [selectedCountry.location.lng, selectedCountry.location.lat],
          5,
          15,
          0
        );
      }

      // Render exact real GeoJSON boundary polygon on MapLibre map layer
      const boundaryFeature = BOUNDARY_GEOJSON_DATA[selectedCountry.id];
      if (boundaryFeature) {
        providerRef.current.setSelectedBoundary(boundaryFeature, '#06b6d4');
      } else {
        providerRef.current.setSelectedBoundary(null);
      }
    }
  }, [selectedCountry]);

  const handleZoomIn = () => {
    if (providerRef.current) {
      const newZoom = Math.min(18, viewport.zoom + 1);
      setViewport({ zoom: newZoom });
      providerRef.current.setCenter(viewport.center, newZoom);
    }
  };

  const handleZoomOut = () => {
    if (providerRef.current) {
      const newZoom = Math.max(1, viewport.zoom - 1);
      setViewport({ zoom: newZoom });
      providerRef.current.setCenter(viewport.center, newZoom);
    }
  };

  const handleResetView = () => {
    resetView();
    if (providerRef.current) {
      providerRef.current.setSelectedBoundary(null);
      providerRef.current.flyTo([78.9629, 20.5937], 4, 0, 0);
    }
  };

  return (
    <div className="relative w-full h-full min-h-[500px] rounded-3xl overflow-hidden glass-card border border-slate-800 shadow-2xl">
      {/* MapLibre WebGL Canvas Container */}
      <div ref={containerRef} className="w-full h-full min-h-[500px] bg-slate-950" />

      {/* Draggable Selected Country Telemetry Header */}
      {selectedCountry && (
        <div className="absolute top-4 left-4 z-30 max-w-sm">
          <DraggableCard className="glass-panel px-4 py-2 rounded-2xl text-xs text-slate-200 border-cyan-500/40 shadow-2xl">
            <div className="flex items-center gap-3">
              <span className="text-base shrink-0">{selectedCountry.flagEmoji}</span>
              <div>
                <div className="font-bold text-white text-sm">{selectedCountry.name}</div>
                <div className="text-[10px] text-cyan-400 font-mono">
                  Capital: {selectedCountry.capital} • Continent: {selectedCountry.continent}
                </div>
              </div>
            </div>
          </DraggableCard>
        </div>
      )}

      {/* Hover Telemetry Display */}
      {hoveredCountry && !selectedCountry && (
        <div className="absolute top-4 left-4 z-20 glass-panel px-3 py-2 rounded-xl text-xs text-slate-200 border-slate-700/80 flex items-center gap-2 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>
            <strong className="text-white">{hoveredCountry.flagEmoji} {hoveredCountry.name}</strong> • {hoveredCountry.capital}
          </span>
        </div>
      )}

      {/* Floating Map Controls */}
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
          onClick={handleResetView}
          className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors border-t border-slate-800 mt-1"
          title="Reset World View"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
