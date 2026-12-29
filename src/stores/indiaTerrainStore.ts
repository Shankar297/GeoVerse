import { create } from 'zustand';

export interface CameraPreset {
  id: string;
  name: string;
  targetLat: number;
  targetLng: number;
  pitchAngle: number;
  zoomDistance: number;
}

export interface IndiaTerrainState {
  exaggerationFactor: number;
  wireframeEnabled: boolean;
  contourLinesEnabled: boolean;
  hypsometricShadingEnabled: boolean;
  selectedPeakId: string | null;
  cameraPreset: CameraPreset;
  setExaggerationFactor: (factor: number) => void;
  toggleWireframe: () => void;
  toggleContourLines: () => void;
  toggleHypsometricShading: () => void;
  setSelectedPeakId: (id: string | null) => void;
  setCameraPreset: (preset: CameraPreset) => void;
}

const DEFAULT_PRESET: CameraPreset = {
  id: 'full_subcontinent',
  name: '🇮🇳 Full India Subcontinent',
  targetLat: 20.5937,
  targetLng: 78.9629,
  pitchAngle: 45,
  zoomDistance: 14,
};

export const useIndiaTerrainStore = create<IndiaTerrainState>((set) => ({
  exaggerationFactor: 2.5,
  wireframeEnabled: false,
  contourLinesEnabled: true,
  hypsometricShadingEnabled: true,
  selectedPeakId: 'everest',
  cameraPreset: DEFAULT_PRESET,
  setExaggerationFactor: (exaggerationFactor) => set({ exaggerationFactor }),
  toggleWireframe: () => set((state) => ({ wireframeEnabled: !state.wireframeEnabled })),
  toggleContourLines: () => set((state) => ({ contourLinesEnabled: !state.contourLinesEnabled })),
  toggleHypsometricShading: () =>
    set((state) => ({ hypsometricShadingEnabled: !state.hypsometricShadingEnabled })),
  setSelectedPeakId: (selectedPeakId) => set({ selectedPeakId }),
  setCameraPreset: (cameraPreset) => set({ cameraPreset }),
}));
