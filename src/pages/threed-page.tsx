import React, { useState } from 'react';
import { PageContainer } from '../components/layout/page-container';
import { GlobeContainer } from '../components/globe/globe-container';
import { GlobeControls } from '../components/globe/globe-controls';
import { GlobeCountrySidebar } from '../components/globe/globe-country-sidebar';
import { GlobeCountryItem } from '../data/globe/globeData';
import { Badge } from '../components/ui/badge';
import { Globe } from 'lucide-react';
import { useGlobeStore } from '../stores/globeStore';

export const ThreeDPage: React.FC = () => {
  const { flyTo, setActiveMarkerId } = useGlobeStore();
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>('IND');

  const handleSelectCountry = (item: GlobeCountryItem) => {
    setSelectedCountryId(item.id);
    setActiveMarkerId(item.id);
    flyTo(item.lat, item.lng, item.isIndianState ? 1200000 : 3500000);
  };

  return (
    <PageContainer fullWidth>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-5">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="cyan">🌐 3D WebGL Geospatial Engine</Badge>
              <Badge variant="gold">World Nations & Indian States</Badge>
            </div>
            <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
              <Globe className="w-8 h-8 text-cyan-400 animate-spin-slow" /> 3D Earth & Terrain Explorer
            </h1>
          </div>
        </div>

        {/* 3D Globe Controls */}
        <GlobeControls />

        {/* Main 3D Canvas Layout with Right-Side Directory */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 3D Earth Canvas Column */}
          <div className="lg:col-span-8 h-[600px]">
            <GlobeContainer />
          </div>

          {/* Right-Side Scrollable Country & State Directory Sidebar */}
          <div className="lg:col-span-4 h-[600px]">
            <GlobeCountrySidebar
              onSelectCountry={handleSelectCountry}
              selectedId={selectedCountryId}
            />
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
