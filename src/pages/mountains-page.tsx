import React, { useState, useMemo } from 'react';
import { PageContainer } from '../components/layout/page-container';
import { MountainMapContainer } from '../components/mountains/mountain-map-container';
import { MountainInfoPanel } from '../components/mountains/mountain-info-panel';
import { MountainFilterBar } from '../components/mountains/mountain-filter-bar';
import { MountainComparisonModal } from '../components/mountains/mountain-comparison-modal';
import { Search } from '../components/ui/search';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Mountain, GitCompare, Compass } from 'lucide-react';
import { Landform, MOUNTAINS_DATA } from '../data/mountains/mountainsData';

export const MountainsPage: React.FC = () => {
  const [selectedLandform, setSelectedLandform] = useState<Landform | null>(MOUNTAINS_DATA[0]); // Everest by default
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    MOUNTAINS_DATA.forEach((m) => {
      counts[m.category] = (counts[m.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filter landforms
  const filteredLandforms = useMemo(() => {
    return MOUNTAINS_DATA.filter((m) => {
      const matchesCategory =
        selectedCategory === 'All' || m.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.rangeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.locationName.toLowerCase().includes(searchQuery.toLowerCase());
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
              <Badge variant="gold">🏔️ Orography & Physical Geography</Badge>
              <Badge variant="cyan">Peaks • Ranges • Plateaus • Deserts</Badge>
            </div>
            <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
              <Mountain className="w-8 h-8 text-amber-400" /> Mountains & Landforms Explorer
            </h1>
          </div>

          {/* Search & Compare Controls */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Search
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClear={() => setSearchQuery('')}
              placeholder="Search peak, range, elevation..."
              className="max-w-xs"
            />
            <Button
              variant="outline"
              size="sm"
              className="border-amber-500/40 text-amber-400 hover:bg-amber-500/10"
              onClick={() => setIsCompareOpen(true)}
            >
              <GitCompare className="w-4 h-4 mr-1" /> Compare Peaks
            </Button>
          </div>
        </div>

        {/* Category Filter Bar */}
        <MountainFilterBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          counts={categoryCounts}
        />

        {/* Main Orography Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Mountain Canvas Column */}
          <div className="lg:col-span-8 h-[600px]">
            <MountainMapContainer
              selectedLandform={selectedLandform}
              onSelectLandform={setSelectedLandform}
              filteredLandforms={filteredLandforms}
            />
          </div>

          {/* Details & Directory Column */}
          <div className="lg:col-span-4 space-y-4">
            <MountainInfoPanel
              landform={selectedLandform}
              onClose={() => setSelectedLandform(null)}
              onOpenCompare={() => setIsCompareOpen(true)}
            />

            {/* Quick Landform Directory */}
            <div className="glass-card p-4 rounded-2xl border-slate-800">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-amber-400" /> Orography Directory ({filteredLandforms.length})
              </h3>
              <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                {filteredLandforms.map((m) => {
                  const isSelected = selectedLandform?.id === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => setSelectedLandform(m)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs border transition-all ${
                        isSelected
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 font-bold shadow-md'
                          : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>🏔️</span>
                        <span>{m.name.split('(')[0].trim()}</span>
                      </span>
                      <span className="text-[10px] font-mono text-amber-400">{m.elevationMeters.toLocaleString()}m</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mountain Comparison Modal */}
      <MountainComparisonModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        initialLandformA={selectedLandform}
      />
    </PageContainer>
  );
};
