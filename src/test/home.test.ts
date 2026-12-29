import { describe, it, expect } from 'vitest';
import { HOME_CATEGORIES, RECENT_EXPLORATIONS, CURRENT_DAILY_CHALLENGE } from '../data/homeData';

describe('Home Data Models', () => {
  it('contains all 8 required categories', () => {
    expect(HOME_CATEGORIES.length).toBe(8);
    const ids = HOME_CATEGORIES.map((c) => c.id);
    expect(ids).toContain('world');
    expect(ids).toContain('india');
    expect(ids).toContain('rivers');
    expect(ids).toContain('mountains');
    expect(ids).toContain('cities');
    expect(ids).toContain('environment');
    expect(ids).toContain('states');
    expect(ids).toContain('quizzes');
  });

  it('validates daily challenge structure', () => {
    expect(CURRENT_DAILY_CHALLENGE.targetEntity).toBe('Maharashtra');
    expect(CURRENT_DAILY_CHALLENGE.xpReward).toBeGreaterThan(0);
    expect(CURRENT_DAILY_CHALLENGE.coinReward).toBeGreaterThan(0);
  });

  it('contains recent explorations data', () => {
    expect(RECENT_EXPLORATIONS.length).toBeGreaterThan(0);
    expect(RECENT_EXPLORATIONS[0].name).toBe('Maharashtra');
  });
});
