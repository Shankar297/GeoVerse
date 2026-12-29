import { create } from 'zustand';
import { MapStyleMode, MapViewport, MapLayerConfig } from '../types/map';

interface MapState {
  styleMode: MapStyleMode;
  viewport: MapViewport;
  layers: MapLayerConfig[];
  selectedFeatureId: string | null;
  hoveredFeatureId: string | null;
  setStyleMode: (mode: MapStyleMode) => void;
  setViewport: (viewport: Partial<MapViewport>) => void;
  toggleLayer: (layerId: string) => void;
  setSelectedFeature: (id: string | null) => void;
  setHoveredFeature: (id: string | null) => void;
  resetView: () => void;
}

const DEFAULT_VIEWPORT: MapViewport = {
  center: [78.9629, 20.5937], // Centered on India
  zoom: 4,
  pitch: 0,
  bearing: 0,
};

export const useMapStore = create<MapState>((set) => ({
  styleMode: 'dark',
  viewport: DEFAULT_VIEWPORT,
  layers: [
    { id: 'countries', name: 'Country Boundaries', visible: true, opacity: 1 },
    { id: 'states', name: 'State Boundaries', visible: true, opacity: 1 },
    { id: 'cities', name: 'Major Cities', visible: true, opacity: 1 },
    { id: 'rivers', name: 'River Systems', visible: true, opacity: 1 },
    { id: 'mountains', name: 'Mountain Ranges', visible: false, opacity: 0.8 },
  ],
  selectedFeatureId: null,
  hoveredFeatureId: null,
  setStyleMode: (styleMode) => set({ styleMode }),
  setViewport: (viewport) =>
    set((state) => ({ viewport: { ...state.viewport, ...viewport } })),
  toggleLayer: (layerId) =>
    set((state) => ({
      layers: state.layers.map((l) =>
        l.id === layerId ? { ...l, visible: !l.visible } : l
      ),
    })),
  setSelectedFeature: (selectedFeatureId) => set({ selectedFeatureId }),
  setHoveredFeature: (hoveredFeatureId) => set({ hoveredFeatureId }),
  resetView: () => set({ viewport: DEFAULT_VIEWPORT, selectedFeatureId: null }),
}));
