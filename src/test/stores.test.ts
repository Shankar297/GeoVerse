import { describe, it, expect } from 'vitest';
import { useMapStore } from '../stores/mapStore';
import { useGamificationStore } from '../stores/gamificationStore';
import { useSettingsStore } from '../stores/settingsStore';

describe('Zustand Domain Stores', () => {
  it('mapStore updates style mode and viewport', () => {
    const { setStyleMode, setViewport } = useMapStore.getState();
    setStyleMode('physical');
    expect(useMapStore.getState().styleMode).toBe('physical');

    setViewport({ zoom: 8 });
    expect(useMapStore.getState().viewport.zoom).toBe(8);
  });

  it('gamificationStore handles XP and level ups', () => {
    const { addXp, level } = useGamificationStore.getState();
    const initialLevel = level;
    addXp(2000);
    expect(useGamificationStore.getState().level).toBeGreaterThan(initialLevel);
  });

  it('settingsStore toggles high contrast and theme', () => {
    const { toggleHighContrast, setTheme } = useSettingsStore.getState();
    toggleHighContrast();
    expect(useSettingsStore.getState().highContrast).toBe(true);

    setTheme('light');
    expect(useSettingsStore.getState().theme).toBe('light');
  });
});
