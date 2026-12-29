import { describe, it, expect } from 'vitest';
import { LEARNING_LEVELS, getLevelById } from '../data/learning/learningData';

describe('Geography Learning Path Curriculum', () => {
  it('contains structured learning levels and slide contents', () => {
    expect(LEARNING_LEVELS.length).toBeGreaterThanOrEqual(5);
    const level1 = getLevelById('level_1_india_basics');
    expect(level1).toBeDefined();
    expect(level1?.slides.length).toBeGreaterThan(0);
    expect(level1?.xpReward).toBeGreaterThan(0);
  });

  it('validates slide takeaway facts and bullet content', () => {
    LEARNING_LEVELS.forEach((level) => {
      expect(level.title).toBeTruthy();
      expect(level.estimatedMinutes).toBeGreaterThan(0);
      level.slides.forEach((slide) => {
        expect(slide.title).toBeTruthy();
        expect(slide.keyFact).toBeTruthy();
        expect(slide.content.length).toBeGreaterThan(0);
      });
    });
  });
});
