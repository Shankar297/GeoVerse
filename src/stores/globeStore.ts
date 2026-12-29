import { create } from 'zustand';

export type GlobeMapStyle = 'satellite' | 'political' | 'physical';

export interface GlobeState {
  is3dLoaded: boolean;
  terrainEnabled: boolean;
  atmosphereEnabled: boolean;
  lightingEnabled: boolean;
  autoRotate: boolean;
  mapStyle: GlobeMapStyle;
  cameraPosition: { lat: number; lng: number; altitudeMeters: number };
  activeMarkerId: string | null;
  set3dLoaded: (loaded: boolean) => void;
  toggleTerrain: () => void;
  toggleAtmosphere: () => void;
  toggleLighting: () => void;
  toggleAutoRotate: () => void;
  setMapStyle: (style: GlobeMapStyle) => void;
  setActiveMarkerId: (id: string | null) => void;
  flyTo: (lat: number, lng: number, altitudeMeters?: number) => void;
}

export const useGlobeStore = create<GlobeState>((set) => ({
  is3dLoaded: false,
  terrainEnabled: true,
  atmosphereEnabled: true,
  lightingEnabled: true,
  autoRotate: false,
  mapStyle: 'satellite',
  cameraPosition: { lat: 20.5937, lng: 78.9629, altitudeMeters: 4500000 },
  activeMarkerId: 'IND',
  set3dLoaded: (is3dLoaded) => set({ is3dLoaded }),
  toggleTerrain: () => set((state) => ({ terrainEnabled: !state.terrainEnabled })),
  toggleAtmosphere: () => set((state) => ({ atmosphereEnabled: !state.atmosphereEnabled })),
  toggleLighting: () => set((state) => ({ lightingEnabled: !state.lightingEnabled })),
  toggleAutoRotate: () => set((state) => ({ autoRotate: !state.autoRotate })),
  setMapStyle: (mapStyle) => set({ mapStyle }),
  setActiveMarkerId: (activeMarkerId) => set({ activeMarkerId }),
  flyTo: (lat, lng, altitudeMeters = 3500000) =>
    set({ cameraPosition: { lat, lng, altitudeMeters } }),
}));
