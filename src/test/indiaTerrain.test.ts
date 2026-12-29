import { describe, it, expect } from 'vitest';
import { useIndiaTerrainStore } from '../stores/indiaTerrainStore';
import { INDIA_PEAKS_3D, INDIA_TERRAIN_PRESETS } from '../data/india/indiaTerrainData';

describe('Phase 8 — 3D India Elevation Terrain Explorer', () => {
  it('initializes default exaggeration factor and mesh toggles', () => {
    const store = useIndiaTerrainStore.getState();
    expect(store.exaggerationFactor).toBe(2.5);
    expect(store.wireframeEnabled).toBe(false);
    expect(store.contourLinesEnabled).toBe(true);
    expect(store.hypsometricShadingEnabled).toBe(true);
  });

  it('updates height exaggeration factor multiplier', () => {
    const store = useIndiaTerrainStore.getState();
    store.setExaggerationFactor(4.5);
    expect(useIndiaTerrainStore.getState().exaggerationFactor).toBe(4.5);
  });

  it('contains valid 3D Indian peak coordinates and elevation data', () => {
    expect(INDIA_PEAKS_3D.length).toBeGreaterThanOrEqual(6);
    const everest = INDIA_PEAKS_3D.find((p) => p.id === 'everest');
    expect(everest).toBeDefined();
    expect(everest?.elevationMeters).toBe(8848);

    const anamudi = INDIA_PEAKS_3D.find((p) => p.id === 'anamudi');
    expect(anamudi).toBeDefined();
    expect(anamudi?.elevationMeters).toBe(2695);
  });

  it('switches camera view presets correctly', () => {
    const store = useIndiaTerrainStore.getState();
    const preset = INDIA_TERRAIN_PRESETS[1]; // Himalayan Wall
    store.setCameraPreset(preset);

    const updated = useIndiaTerrainStore.getState();
    expect(updated.cameraPreset.id).toBe('himalaya_wall');
    expect(updated.cameraPreset.pitchAngle).toBe(60);
  });
});
