import { describe, it, expect } from 'vitest';
import { DISTRICTS_DATA, getDistrictsByState, getDistrictById } from '../data/india/districtsData';

describe('India District Explorer Datasets & Hierarchy', () => {
  it('contains structured district entries for Indian states', () => {
    expect(DISTRICTS_DATA.length).toBeGreaterThan(0);
    const nashik = getDistrictById('mh_nashik');
    expect(nashik).toBeDefined();
    expect(nashik?.name).toBe('Nashik');
    expect(nashik?.headquarters).toBe('Nashik');
    expect(nashik?.stateId).toBe('MH');
  });

  it('retrieves districts by state ID correctly', () => {
    const mhDistricts = getDistrictsByState('MH');
    expect(mhDistricts.length).toBeGreaterThan(0);
    expect(mhDistricts.every((d) => d.stateId === 'MH')).toBe(true);

    const gjDistricts = getDistrictsByState('GJ');
    expect(gjDistricts.length).toBeGreaterThan(0);
    expect(gjDistricts.every((d) => d.stateId === 'GJ')).toBe(true);
  });

  it('validates district coordinate ranges and metrics', () => {
    DISTRICTS_DATA.forEach((d) => {
      expect(d.location.lat).toBeGreaterThan(8);
      expect(d.location.lat).toBeLessThan(38);
      expect(d.location.lng).toBeGreaterThan(68);
      expect(d.location.lng).toBeLessThan(98);
      expect(d.areaSqKm).toBeGreaterThan(0);
      expect(d.population).toBeGreaterThan(0);
    });
  });
});
