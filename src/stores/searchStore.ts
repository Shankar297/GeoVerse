import { create } from 'zustand';

export type SearchCategoryFilter =
  | 'all'
  | 'countries'
  | 'states'
  | 'districts'
  | 'rivers'
  | 'mountains'
  | 'quizzes';

export interface SearchState {
  isOpen: boolean;
  query: string;
  categoryFilter: SearchCategoryFilter;
  selectedIndex: number;
  openSearch: () => void;
  closeSearch: () => void;
  toggleSearch: () => void;
  setQuery: (query: string) => void;
  setCategoryFilter: (category: SearchCategoryFilter) => void;
  setSelectedIndex: (index: number) => void;
}

export const useSearchStore = create<SearchState>((set) => ({
  isOpen: false,
  query: '',
  categoryFilter: 'all',
  selectedIndex: 0,
  openSearch: () => set({ isOpen: true, query: '', selectedIndex: 0 }),
  closeSearch: () => set({ isOpen: false, query: '' }),
  toggleSearch: () => set((state) => ({ isOpen: !state.isOpen, query: '', selectedIndex: 0 })),
  setQuery: (query) => set({ query, selectedIndex: 0 }),
  setCategoryFilter: (categoryFilter) => set({ categoryFilter, selectedIndex: 0 }),
  setSelectedIndex: (selectedIndex) => set({ selectedIndex }),
}));
