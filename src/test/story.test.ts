import { describe, it, expect } from 'vitest';
import { useStoryStore } from '../stores/storyStore';
import { GANGA_STORY_CHAPTERS } from '../data/story/gangaStoryData';

describe('Phase 17 — Map Story Mode ("Journey of the Ganga")', () => {
  it('initializes default story store state and chapter 1 focus', () => {
    const store = useStoryStore.getState();
    expect(store.currentChapterIndex).toBe(0);
    expect(store.isPlaying).toBe(false);
    expect(store.isMuted).toBe(false);
  });

  it('advances through story chapters and loops correctly', () => {
    const store = useStoryStore.getState();
    const total = GANGA_STORY_CHAPTERS.length;

    store.nextChapter(total);
    expect(useStoryStore.getState().currentChapterIndex).toBe(1);

    store.prevChapter();
    expect(useStoryStore.getState().currentChapterIndex).toBe(0);
  });

  it('contains 6 detailed documentary chapters covering the 2,525 km Ganga River trail', () => {
    expect(GANGA_STORY_CHAPTERS.length).toBe(6);

    const chap1 = GANGA_STORY_CHAPTERS[0];
    expect(chap1.title).toContain('Gaumukh');
    expect(chap1.elevationMeters).toBe(4000);

    const chap6 = GANGA_STORY_CHAPTERS[5];
    expect(chap6.title).toContain('Sundarbans');
    expect(chap6.distanceKm).toBe(2525);
  });
});
