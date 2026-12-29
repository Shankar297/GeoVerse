import { describe, it, expect } from 'vitest';
import { QUIZ_MODES, QUIZ_QUESTIONS, getQuestionsByCategory, getQuestionsByModeId } from '../data/quiz/quizData';

describe('Geography Quiz Engine Data & Helpers', () => {
  it('contains quiz modes and questions across categories', () => {
    expect(QUIZ_MODES.length).toBeGreaterThanOrEqual(4);
    expect(QUIZ_QUESTIONS.length).toBeGreaterThanOrEqual(15);
  });

  it('filters questions by category correctly', () => {
    const capitals = getQuestionsByCategory('capitals');
    expect(capitals.length).toBeGreaterThan(0);
    expect(capitals.every((q) => q.category === 'capitals')).toBe(true);

    const rivers = getQuestionsByCategory('rivers');
    expect(rivers.length).toBeGreaterThan(0);
    expect(rivers.every((q) => q.category === 'rivers')).toBe(true);
  });

  it('retrieves questions for specific quiz modes', () => {
    const modeQuestions = getQuestionsByModeId('quiz_india_capitals');
    expect(modeQuestions.length).toBe(5);
    expect(modeQuestions[0].options.length).toBe(4);
    expect(modeQuestions[0].correctAnswer).toBeGreaterThanOrEqual(0);
    expect(modeQuestions[0].correctAnswer).toBeLessThan(4);
  });
});
