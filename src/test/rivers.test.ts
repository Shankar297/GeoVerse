import { describe, it, expect } from 'vitest';
import { RIVERS_DATA, getRiverById, getRiversByCategory } from '../data/rivers/riversData';

describe('River Explorer Hydrology Datasets', () => {
  it('contains essential Indian and global river systems', () => {
    expect(RIVERS_DATA.length).toBeGreaterThanOrEqual(5);
    const ganga = getRiverById('river_ganga');
    expect(ganga).toBeDefined();
    expect(ganga?.name).toBe('Ganga River');
    expect(ganga?.lengthKm).toBe(2525);
    expect(ganga?.leftBankTributaries.length).toBeGreaterThan(0);
    expect(ganga?.rightBankTributaries.length).toBeGreaterThan(0);
  });

  it('filters rivers by category correctly', () => {
    const himalayan = getRiversByCategory('Himalayan');
    expect(himalayan.length).toBeGreaterThan(0);
    expect(himalayan.some((r) => r.id === 'river_ganga')).toBe(true);

    const peninsularWest = getRiversByCategory('Peninsular West');
    expect(peninsularWest.length).toBeGreaterThan(0);
    expect(peninsularWest.some((r) => r.id === 'river_narmada')).toBe(true);
  });

  it('validates river course polyline coordinates and bounds', () => {
    RIVERS_DATA.forEach((r) => {
      expect(r.courseCoordinates.length).toBeGreaterThan(1);
      expect(r.lengthKm).toBeGreaterThan(0);
      expect(r.basinAreaSqKm).toBeGreaterThan(0);
      expect(r.originLocation.lat).toBeDefined();
      expect(r.outflowLocation.lat).toBeDefined();
    });
  });
});
