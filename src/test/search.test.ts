import { describe, it, expect } from 'vitest';
import { useSearchStore } from '../stores/searchStore';
import { UNIFIED_SEARCH_INDEX } from '../data/search/searchIndexData';

describe('Phase 16 — Global Omnibox Knowledge Search (Cmd+K)', () => {
  it('initializes default search state and triggers open/close', () => {
    const store = useSearchStore.getState();
    expect(store.isOpen).toBe(false);
    expect(store.query).toBe('');
    expect(store.categoryFilter).toBe('all');

    store.openSearch();
    expect(useSearchStore.getState().isOpen).toBe(true);

    store.closeSearch();
    expect(useSearchStore.getState().isOpen).toBe(false);
  });

  it('updates query strings and category filters', () => {
    const store = useSearchStore.getState();
    store.openSearch();
    store.setQuery('Maharashtra');
    store.setCategoryFilter('states');

    const updated = useSearchStore.getState();
    expect(updated.query).toBe('Maharashtra');
    expect(updated.categoryFilter).toBe('states');
  });

  it('contains comprehensive unified search index across all categories', () => {
    expect(UNIFIED_SEARCH_INDEX.length).toBeGreaterThanOrEqual(15);

    const india = UNIFIED_SEARCH_INDEX.find((item) => item.id === 'country_ind');
    expect(india).toBeDefined();
    expect(india?.category).toBe('countries');

    const ganga = UNIFIED_SEARCH_INDEX.find((item) => item.id === 'river_ganga');
    expect(ganga).toBeDefined();
    expect(ganga?.category).toBe('rivers');

    const everest = UNIFIED_SEARCH_INDEX.find((item) => item.id === 'peak_everest');
    expect(everest).toBeDefined();
    expect(everest?.category).toBe('mountains');
  });
});
