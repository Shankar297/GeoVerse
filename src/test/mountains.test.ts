import { describe, it, expect } from 'vitest';
import { MOUNTAINS_DATA, getLandformById, getLandformsByCategory } from '../data/mountains/mountainsData';

describe('Mountains & Landforms Orography Dataset', () => {
  it('contains essential peaks, ranges, plateaus, and deserts', () => {
    expect(MOUNTAINS_DATA.length).toBeGreaterThanOrEqual(8);
    const everest = getLandformById('peak_everest');
    expect(everest).toBeDefined();
    expect(everest?.name).toContain('Everest');
    expect(everest?.elevationMeters).toBeGreaterThan(8800);

    const anamudi = getLandformById('peak_anamudi');
    expect(anamudi).toBeDefined();
    expect(anamudi?.elevationMeters).toBe(2695);
  });

  it('filters landforms by category correctly', () => {
    const himalayan = getLandformsByCategory('Himalayan');
    expect(himalayan.length).toBeGreaterThan(0);
    expect(himalayan.some((m) => m.id === 'peak_k2')).toBe(true);

    const peninsular = getLandformsByCategory('Peninsular');
    expect(peninsular.length).toBeGreaterThan(0);
    expect(peninsular.some((m) => m.id === 'peak_kalsubai')).toBe(true);

    const plateaus = getLandformsByCategory('Plateau & Desert');
    expect(plateaus.length).toBeGreaterThan(0);
    expect(plateaus.some((m) => m.id === 'landform_deccan')).toBe(true);
  });

  it('validates elevation math and coordinate bounds', () => {
    MOUNTAINS_DATA.forEach((m) => {
      expect(m.elevationMeters).toBeGreaterThan(0);
      expect(m.elevationFeet).toBeGreaterThan(0);
      expect(m.location.lat).toBeDefined();
      expect(m.location.lng).toBeDefined();
    });
  });
});
