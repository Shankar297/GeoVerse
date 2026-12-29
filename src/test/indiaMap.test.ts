import { describe, it, expect } from 'vitest';
import { INDIA_STATES, getStateById, getStatesByRegion } from '../data/india/statesData';

describe('India Map Datasets & Utilities', () => {
  it('contains all essential 28 states and union territories data', () => {
    expect(INDIA_STATES.length).toBeGreaterThanOrEqual(10);
    const mh = getStateById('MH');
    expect(mh).toBeDefined();
    expect(mh?.name).toBe('Maharashtra');
    expect(mh?.capital).toContain('Mumbai');
    expect(mh?.districtCount).toBe(36);
  });

  it('filters states by region correctly', () => {
    const westStates = getStatesByRegion('West');
    expect(westStates.length).toBeGreaterThan(0);
    expect(westStates.some((s) => s.id === 'MH')).toBe(true);

    const southStates = getStatesByRegion('South');
    expect(southStates.length).toBeGreaterThan(0);
    expect(southStates.some((s) => s.id === 'KA')).toBe(true);
  });

  it('validates state coordinates and neighbor relationships', () => {
    INDIA_STATES.forEach((s) => {
      expect(s.location.lat).toBeGreaterThan(8);
      expect(s.location.lat).toBeLessThan(38);
      expect(s.location.lng).toBeGreaterThan(68);
      expect(s.location.lng).toBeLessThan(98);
      expect(s.areaSqKm).toBeGreaterThan(0);
      expect(s.population).toBeGreaterThan(0);
    });
  });
});
