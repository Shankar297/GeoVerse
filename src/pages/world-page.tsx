import React, { useState, useMemo } from 'react';
import { PageContainer } from '../components/layout/page-container';
import { MapContainer } from '../components/map/map-container';
import { MapLayerControl } from '../components/map/map-layer-control';
import { CountryInfoPanel } from '../components/map/country-info-panel';
import { ContinentFilter } from '../components/map/continent-filter';
import { Search } from '../components/ui/search';
import { Badge } from '../components/ui/badge';
import { Globe, Compass } from 'lucide-react';
import { Country } from '../types/geography';
import { WORLD_COUNTRIES } from '../data/world/countriesData';

export const WorldPage: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(WORLD_COUNTRIES[0]); // India by default
  const [selectedContinent, setSelectedContinent] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Calculate country counts per continent
  const continentCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    WORLD_COUNTRIES.forEach((c) => {
      counts[c.continent] = (counts[c.continent] || 0) + 1;
    });
    return counts;
  }, []);

  // Filter countries by continent and search query
  const filteredCountries = useMemo(() => {
    return WORLD_COUNTRIES.filter((c) => {
      const matchesContinent =
        selectedContinent === 'All' || c.continent.toLowerCase().includes(selectedContinent.toLowerCase());
      const matchesSearch =
        !searchQuery ||
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.capital.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.code.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesContinent && matchesSearch;
    });
  }, [selectedContinent, searchQuery]);

  return (
    <PageContainer fullWidth>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-5">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="cyan">🌎 Global Vector Atlas</Badge>
              <Badge variant="purple">{WORLD_COUNTRIES.length} Sovereign Nations</Badge>
            </div>
            <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
              <Globe className="w-8 h-8 text-cyan-400" /> Interactive World Map
            </h1>
          </div>

          {/* Search & Layer Controls */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Search
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClear={() => setSearchQuery('')}
              placeholder="Search countries, capitals, codes..."
              className="max-w-xs"
            />
            <MapLayerControl />
          </div>
        </div>

        {/* Continent Filter Bar */}
        <ContinentFilter
          selectedContinent={selectedContinent}
          onSelectContinent={setSelectedContinent}
          counts={continentCounts}
        />

        {/* Main Interactive Map & Detail Inspection Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Map Canvas Column */}
          <div className="lg:col-span-8 h-[600px]">
            <MapContainer
              selectedCountry={selectedCountry}
              onSelectCountry={setSelectedCountry}
              filteredCountries={filteredCountries}
            />
          </div>

          {/* Inspection Details Column */}
          <div className="lg:col-span-4 space-y-4">
            <CountryInfoPanel
              country={selectedCountry}
              onClose={() => setSelectedCountry(null)}
              onSelectCountry={setSelectedCountry}
            />

            {/* Quick Country Directory */}
            <div className="glass-card p-4 rounded-2xl border-slate-800">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-cyan-400" /> Country Directory ({filteredCountries.length})
              </h3>
              <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                {filteredCountries.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCountry(c)}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-xs border transition-all ${
                      selectedCountry?.id === c.id
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold'
                        : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{c.flagEmoji}</span>
                      <span>{c.name}</span>
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">{c.capital}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
