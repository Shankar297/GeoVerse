import React, { useState, useMemo } from 'react';
import { GLOBE_COUNTRIES, GlobeCountryItem } from '../../data/globe/globeData';
import { Search } from '../ui/search';
import { Badge } from '../ui/badge';
import { Globe, Compass } from 'lucide-react';

export interface GlobeCountrySidebarProps {
  onSelectCountry: (item: GlobeCountryItem) => void;
  selectedId?: string | null;
}

export const GlobeCountrySidebar: React.FC<GlobeCountrySidebarProps> = ({
  onSelectCountry,
  selectedId,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'all' | 'countries' | 'india_states'>('all');

  const filteredItems = useMemo(() => {
    return GLOBE_COUNTRIES.filter((item) => {
      const matchesTab =
        activeTab === 'all' ||
        (activeTab === 'countries' && !item.isIndianState) ||
        (activeTab === 'india_states' && item.isIndianState);
      const matchesSearch =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.capital.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.continent.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="glass-panel p-4 rounded-3xl border border-slate-800 shadow-2xl space-y-4 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Globe className="w-4 h-4 text-cyan-400" /> Geographic Directory ({filteredItems.length})
        </h3>
        <Badge variant="cyan">3D Focus</Badge>
      </div>

      {/* Search Input */}
      <Search
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onClear={() => setSearchQuery('')}
        placeholder="Search country or Indian state..."
      />

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800 text-[11px] font-semibold">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex-1 py-1.5 rounded-lg transition-all ${
            activeTab === 'all' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setActiveTab('countries')}
          className={`flex-1 py-1.5 rounded-lg transition-all ${
            activeTab === 'countries' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Nations
        </button>
        <button
          onClick={() => setActiveTab('india_states')}
          className={`flex-1 py-1.5 rounded-lg transition-all ${
            activeTab === 'india_states' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          India States
        </button>
      </div>

      {/* Scrollable List */}
      <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 max-h-[460px] scrollbar-none">
        {filteredItems.map((item) => {
          const isSelected = selectedId === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectCountry(item)}
              className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition-all ${
                isSelected
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 font-bold shadow-lg shadow-amber-500/10'
                  : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-base shrink-0">{item.flag}</span>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1">
                    <span>{item.name}</span>
                    {item.isIndianState && <span className="text-[9px] text-amber-400 font-mono">🇮🇳 State</span>}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">Capital: {item.capital}</div>
                </div>
              </div>

              <Compass className={`w-4 h-4 ${isSelected ? 'text-amber-400 animate-spin-slow' : 'text-slate-600'}`} />
            </button>
          );
        })}
      </div>
    </div>
  );
};
