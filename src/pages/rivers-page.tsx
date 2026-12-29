import React, { useState, useMemo } from 'react';
import { PageContainer } from '../components/layout/page-container';
import { RiverMapContainer } from '../components/rivers/river-map-container';
import { RiverInfoPanel } from '../components/rivers/river-info-panel';
import { RiverFilterBar } from '../components/rivers/river-filter-bar';
import { RiverComparisonModal } from '../components/rivers/river-comparison-modal';
import { Search } from '../components/ui/search';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Waves, GitCompare, Compass } from 'lucide-react';
import { River, RIVERS_DATA } from '../data/rivers/riversData';

export const RiversPage: React.FC = () => {
  const [selectedRiver, setSelectedRiver] = useState<River | null>(RIVERS_DATA[0]); // Ganga by default
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    RIVERS_DATA.forEach((r) => {
      counts[r.category] = (counts[r.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filter rivers
  const filteredRivers = useMemo(() => {
    return RIVERS_DATA.filter((r) => {
      const matchesCategory =
        selectedCategory === 'All' || r.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.outflow.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <PageContainer fullWidth>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-5">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="cyan">💧 Interactive Hydrology Explorer</Badge>
              <Badge variant="gold">Indian & Global River Basins</Badge>
            </div>
            <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
              <Waves className="w-8 h-8 text-cyan-400" /> River Explorer Laboratory
            </h1>
          </div>

          {/* Search & Compare Controls */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Search
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClear={() => setSearchQuery('')}
              placeholder="Search river, origin, delta..."
              className="max-w-xs"
            />
            <Button
              variant="outline"
              size="sm"
              className="border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10"
              onClick={() => setIsCompareOpen(true)}
            >
              <GitCompare className="w-4 h-4 mr-1" /> Compare Rivers
            </Button>
          </div>
        </div>

        {/* Category Filter Bar */}
        <RiverFilterBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          counts={categoryCounts}
        />

        {/* Main Hydrology Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* River Canvas Column */}
          <div className="lg:col-span-8 h-[600px]">
            <RiverMapContainer
              selectedRiver={selectedRiver}
              onSelectRiver={setSelectedRiver}
              filteredRivers={filteredRivers}
            />
          </div>

          {/* River Details & Directory Column */}
          <div className="lg:col-span-4 space-y-4">
            <RiverInfoPanel
              river={selectedRiver}
              onClose={() => setSelectedRiver(null)}
              onOpenCompare={() => setIsCompareOpen(true)}
            />

            {/* Quick River Directory */}
            <div className="glass-card p-4 rounded-2xl border-slate-800">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-cyan-400" /> Hydrology Directory ({filteredRivers.length})
              </h3>
              <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                {filteredRivers.map((r) => {
                  const isSelected = selectedRiver?.id === r.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => setSelectedRiver(r)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs border transition-all ${
                        isSelected
                          ? 'bg-slate-900 text-white font-bold border-cyan-500/60 shadow-md'
                          : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: r.color }}
                        />
                        <span>{r.name}</span>
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">{r.lengthKm.toLocaleString()} km</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* River Comparison Modal */}
      <RiverComparisonModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        initialRiverA={selectedRiver}
      />
    </PageContainer>
  );
};
