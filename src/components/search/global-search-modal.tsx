import React, { useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Globe,
  Map,
  Waves,
  Mountain,
  Trophy,
  BookOpen,
  Search as SearchIcon,
  X,
  Compass,
  CornerDownLeft,
} from 'lucide-react';
import { useSearchStore, SearchCategoryFilter } from '../../stores/searchStore';
import { UNIFIED_SEARCH_INDEX, SearchIndexItem } from '../../data/search/searchIndexData';
import { Badge } from '../ui/badge';

export const GlobalSearchModal: React.FC = () => {
  let navigate: ReturnType<typeof useNavigate> | null = null;
  try {
    navigate = useNavigate();
  } catch {
    navigate = null;
  }

  const inputRef = useRef<HTMLInputElement>(null);

  const {
    isOpen,
    query,
    categoryFilter,
    selectedIndex,
    closeSearch,
    openSearch,
    setQuery,
    setCategoryFilter,
    setSelectedIndex,
  } = useSearchStore();

  // Register global Cmd+K / Ctrl+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) closeSearch();
        else openSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, openSearch, closeSearch]);

  // Focus search input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Filter search results
  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UNIFIED_SEARCH_INDEX.filter((item) => {
      const matchesCategory =
        categoryFilter === 'all' || item.category === categoryFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.tags.some((t) => t.includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [query, categoryFilter]);

  // Handle Keyboard Arrow & Enter Navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(Math.min(filteredResults.length - 1, selectedIndex + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(Math.max(0, selectedIndex - 1));
    } else if (e.key === 'Enter' && filteredResults[selectedIndex]) {
      e.preventDefault();
      handleSelectItem(filteredResults[selectedIndex]);
    } else if (e.key === 'Escape') {
      closeSearch();
    }
  };

  const handleSelectItem = (item: SearchIndexItem) => {
    closeSearch();
    if (navigate) {
      navigate(item.targetRoute);
    } else {
      window.location.href = item.targetRoute;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      {/* Modal Card */}
      <div
        className="w-full max-w-2xl glass-panel rounded-3xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-scaleIn"
        onKeyDown={handleKeyDown}
      >
        {/* Search Bar Header */}
        <div className="flex items-center gap-3 p-4 border-b border-slate-800/80 bg-slate-900/90">
          <SearchIcon className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search countries, Indian states, rivers, peaks, or quizzes..."
            className="flex-1 bg-transparent text-white font-medium placeholder-slate-400 text-sm sm:text-base outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-white rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex px-2 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-800 border border-slate-700 rounded-md">
            ESC to close
          </kbd>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 p-3 overflow-x-auto border-b border-slate-800/60 bg-slate-950/60 scrollbar-none">
          {(
            [
              { id: 'all', label: 'All Results' },
              { id: 'countries', label: '🌍 Countries' },
              { id: 'states', label: '🇮🇳 India States' },
              { id: 'districts', label: '🏙️ Districts' },
              { id: 'rivers', label: '🌊 Rivers' },
              { id: 'mountains', label: '🏔️ Peaks' },
              { id: 'quizzes', label: '🎯 Quizzes' },
            ] as { id: SearchCategoryFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCategoryFilter(tab.id)}
              className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                categoryFilter === tab.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Results List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1 max-h-[420px] scrollbar-none">
          {filteredResults.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-2">
              <Compass className="w-8 h-8 text-slate-600 mx-auto animate-spin-slow" />
              <p className="text-sm font-medium">No geography entities found matching "{query}"</p>
              <p className="text-xs text-slate-500">Try searching for India, Ganga, Everest, or Mumbai</p>
            </div>
          ) : (
            filteredResults.map((item, index) => {
              const isSelected = selectedIndex === index;
              return (
                <div
                  key={item.id}
                  onClick={() => handleSelectItem(item)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/10 text-white border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                      : 'bg-slate-900/40 text-slate-300 border-slate-800/60 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                      {item.iconType === 'globe' ? (
                        <Globe className="w-4 h-4 text-blue-400" />
                      ) : item.iconType === 'map' ? (
                        <Map className="w-4 h-4 text-amber-400" />
                      ) : item.iconType === 'river' ? (
                        <Waves className="w-4 h-4 text-teal-400" />
                      ) : item.iconType === 'mountain' ? (
                        <Mountain className="w-4 h-4 text-emerald-400" />
                      ) : item.iconType === 'quiz' ? (
                        <Trophy className="w-4 h-4 text-purple-400" />
                      ) : (
                        <BookOpen className="w-4 h-4 text-cyan-400" />
                      )}
                    </div>

                    <div>
                      <div className="font-bold text-sm text-white flex items-center gap-2">
                        <span>{item.title}</span>
                        <Badge variant="cyan" className="text-[9px] py-0">
                          {item.categoryLabel}
                        </Badge>
                      </div>
                      <div className="text-xs text-slate-400">{item.subtitle}</div>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="hidden sm:flex items-center gap-1 text-[10px] font-mono text-cyan-400">
                      <span>Jump</span>
                      <CornerDownLeft className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-slate-950 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <span>{filteredResults.length} matching entities</span>
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
          </div>
        </div>
      </div>
    </div>
  );
};
