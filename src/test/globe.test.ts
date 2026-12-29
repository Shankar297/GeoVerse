import { describe, it, expect } from 'vitest';
import { useGlobeStore } from '../stores/globeStore';

describe('3D Earth Globe State & Camera Controls', () => {
  it('initializes default globe camera position, map style, and atmosphere state', () => {
    const globeStore = useGlobeStore.getState();
    expect(globeStore.atmosphereEnabled).toBe(true);
    expect(globeStore.lightingEnabled).toBe(true);
    expect(globeStore.mapStyle).toBe('satellite');
    expect(globeStore.cameraPosition.lat).toBeCloseTo(20.5937);
  });

  it('updates flyTo camera targets and active markers', () => {
    const globeStore = useGlobeStore.getState();
    globeStore.flyTo(27.9881, 86.925, 1200000);
    globeStore.setActiveMarkerId('everest');

    const updated = useGlobeStore.getState();
    expect(updated.cameraPosition.lat).toBe(27.9881);
    expect(updated.cameraPosition.lng).toBe(86.925);
    expect(updated.activeMarkerId).toBe('everest');
  });

  it('toggles atmosphere, lighting, auto-rotate, and map styles', () => {
    const globeStore = useGlobeStore.getState();
    const initialAutoRotate = globeStore.autoRotate;
    globeStore.toggleAutoRotate();
    expect(useGlobeStore.getState().autoRotate).toBe(!initialAutoRotate);

    globeStore.setMapStyle('political');
    expect(useGlobeStore.getState().mapStyle).toBe('political');

    globeStore.toggleAtmosphere();
    expect(useGlobeStore.getState().atmosphereEnabled).toBe(false);
  });
});
