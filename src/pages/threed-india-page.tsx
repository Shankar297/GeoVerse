import React from 'react';
import { PageContainer } from '../components/layout/page-container';
import { ThreeDIndiaContainer } from '../components/india/threed-india-container';
import { ThreeDIndiaControls } from '../components/india/threed-india-controls';
import { Badge } from '../components/ui/badge';
import { Mountain } from 'lucide-react';

export const ThreeDIndiaPage: React.FC = () => {
  return (
    <PageContainer fullWidth>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-5">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="gold">🏔️ Phase 8 Topography Engine</Badge>
              <Badge variant="cyan">3D India Elevation Mesh</Badge>
            </div>
            <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
              <Mountain className="w-8 h-8 text-amber-400 animate-bounce" /> 3D India Elevation & Terrain Explorer
            </h1>
          </div>
        </div>

        {/* Top Toolbar & Presets */}
        <ThreeDIndiaControls />

        {/* 3D Elevation Mesh Viewport */}
        <div className="h-[600px] w-full">
          <ThreeDIndiaContainer />
        </div>
      </div>
    </PageContainer>
  );
};
