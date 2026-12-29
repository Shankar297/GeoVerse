import React, { useState, useMemo } from 'react';
import { PageContainer } from '../components/layout/page-container';
import { IndiaMapContainer } from '../components/india/india-map-container';
import { StateInfoPanel } from '../components/india/state-info-panel';
import { DistrictInfoPanel } from '../components/india/district-info-panel';
import { StateComparisonModal } from '../components/india/state-comparison-modal';
import { StateSearchFilter } from '../components/india/state-search-filter';
import { DistrictNavigationBar } from '../components/india/district-navigation-bar';
import { DistrictListOverlay } from '../components/india/district-list-overlay';
import { Search } from '../components/ui/search';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Map, GitCompare, Compass } from 'lucide-react';
import { IndiaStateExtended, INDIA_STATES } from '../data/india/statesData';
import { DistrictExtended, getDistrictsByState } from '../data/india/districtsData';

export const IndiaPage: React.FC = () => {
  const [selectedState, setSelectedState] = useState<IndiaStateExtended | null>(
    INDIA_STATES[0] // Maharashtra by default
  );
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictExtended | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);

  // Region state counts
  const regionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    INDIA_STATES.forEach((s) => {
      counts[s.region] = (counts[s.region] || 0) + 1;
    });
    return counts;
  }, []);

  // Filter states by region & search query
  const filteredStates = useMemo(() => {
    return INDIA_STATES.filter((s) => {
      const matchesRegion =
        selectedRegion === 'All' || s.region.toLowerCase().includes(selectedRegion.toLowerCase());
      const matchesSearch =
        !searchQuery ||
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.capital.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.code.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesRegion && matchesSearch;
    });
  }, [selectedRegion, searchQuery]);

  const activeDistricts = useMemo(() => {
    return selectedState ? getDistrictsByState(selectedState.id) : [];
  }, [selectedState]);

  return (
    <PageContainer fullWidth>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-5">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="gold">🇮🇳 Republic of India</Badge>
              <Badge variant="cyan">28 States • 8 UTs • 700+ Districts</Badge>
            </div>
            <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
              <Map className="w-8 h-8 text-amber-400" /> Interactive India & District Explorer
            </h1>
          </div>

          {/* Search & Compare Controls */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Search
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClear={() => setSearchQuery('')}
              placeholder="Search state, district, capital..."
              className="max-w-xs"
            />
            <Button
              variant="outline"
              size="sm"
              className="border-amber-500/40 text-amber-400 hover:bg-amber-500/10"
              onClick={() => setIsCompareOpen(true)}
            >
              <GitCompare className="w-4 h-4 mr-1" /> Compare States
            </Button>
          </div>
        </div>

        {/* State → District Breadcrumb Drill-down Navigation */}
        <DistrictNavigationBar
          selectedState={selectedState}
          selectedDistrict={selectedDistrict}
          onSelectState={(st) => {
            setSelectedState(st);
            setSelectedDistrict(null);
          }}
          onSelectDistrict={setSelectedDistrict}
        />

        {/* Region Filter Bar */}
        <StateSearchFilter
          selectedRegion={selectedRegion}
          onSelectRegion={setSelectedRegion}
          counts={regionCounts}
        />

        {/* Main Map & Inspection Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Map Canvas Column */}
          <div className="lg:col-span-8 space-y-4">
            <div className="h-[550px]">
              <IndiaMapContainer
                selectedState={selectedState}
                selectedDistrict={selectedDistrict}
                onSelectState={(st) => {
                  setSelectedState(st);
                  setSelectedDistrict(null);
                }}
                filteredStates={filteredStates}
              />
            </div>

            {/* State District Browser Overlay */}
            {selectedState && (
              <DistrictListOverlay
                state={selectedState}
                districts={activeDistricts}
                selectedDistrict={selectedDistrict}
                onSelectDistrict={setSelectedDistrict}
              />
            )}
          </div>

          {/* Inspection Column: State or District Profile Panel */}
          <div className="lg:col-span-4 space-y-4">
            {selectedDistrict ? (
              <DistrictInfoPanel
                district={selectedDistrict}
                onClose={() => setSelectedDistrict(null)}
              />
            ) : (
              <StateInfoPanel
                state={selectedState}
                onClose={() => setSelectedState(null)}
                onSelectState={(st) => {
                  setSelectedState(st);
                  setSelectedDistrict(null);
                }}
                onOpenCompare={() => setIsCompareOpen(true)}
              />
            )}

            {/* Quick State Directory */}
            <div className="glass-card p-4 rounded-2xl border-slate-800">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-amber-400" /> State Directory ({filteredStates.length})
              </h3>
              <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
                {filteredStates.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setSelectedState(s);
                      setSelectedDistrict(null);
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-xs border transition-all ${
                      selectedState?.id === s.id
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                        : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>🇮🇳</span>
                      <span>{s.name}</span>
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">{s.capital}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* State Comparison Modal */}
      <StateComparisonModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        initialStateA={selectedState}
      />
    </PageContainer>
  );
};
