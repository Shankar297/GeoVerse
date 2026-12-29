import { describe, it, expect } from 'vitest';
import { WORLD_COUNTRIES, getCountryById, getCountriesByContinent } from '../data/world/countriesData';

describe('World Map Datasets & Utilities', () => {
  it('contains structured country records', () => {
    expect(WORLD_COUNTRIES.length).toBeGreaterThan(5);
    const india = getCountryById('IND');
    expect(india).toBeDefined();
    expect(india?.name).toBe('India');
    expect(india?.capital).toBe('New Delhi');
    expect(india?.continent).toBe('Asia');
  });

  it('filters countries by continent correctly', () => {
    const asiaCountries = getCountriesByContinent('Asia');
    expect(asiaCountries.length).toBeGreaterThan(0);
    expect(asiaCountries.every((c) => c.continent === 'Asia')).toBe(true);

    const europeCountries = getCountriesByContinent('Europe');
    expect(europeCountries.length).toBeGreaterThan(0);
    expect(europeCountries.every((c) => c.continent === 'Europe')).toBe(true);
  });

  it('verifies bounding boxes and location coordinates', () => {
    WORLD_COUNTRIES.forEach((c) => {
      expect(c.location.lat).toBeGreaterThanOrEqual(-90);
      expect(c.location.lat).toBeLessThanOrEqual(90);
      expect(c.location.lng).toBeGreaterThanOrEqual(-180);
      expect(c.location.lng).toBeLessThanOrEqual(180);
      expect(c.population).toBeGreaterThan(0);
      expect(c.areaSqKm).toBeGreaterThan(0);
    });
  });
});
