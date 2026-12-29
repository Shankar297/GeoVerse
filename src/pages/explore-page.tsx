import React from 'react';
import { PageContainer } from '../components/layout/page-container';
import { Card, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Compass, Globe, Map, Waves, Mountain, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ExplorePage: React.FC = () => {
  return (
    <PageContainer>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-white font-display mb-2 flex items-center gap-3">
          <Compass className="w-8 h-8 text-cyan-400" /> Geography Exploration HUB
        </h1>
        <p className="text-sm text-slate-400">
          Discover countries, states, river basins, mountain ranges, and 3D physical landforms.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <Link to="/story">
          <Card className="hover:border-purple-500/50 cursor-pointer bg-gradient-to-br from-purple-500/10 to-slate-900 border-purple-500/30">
            <CardHeader>
              <Waves className="w-8 h-8 text-purple-400 mb-2 animate-pulse" />
              <CardTitle className="text-purple-300">📖 Journey of the Ganga (Story Mode)</CardTitle>
              <CardDescription>Guided 2,525 km Camera Documentary from Himalayas to Bay of Bengal</CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link to="/3d">
          <Card className="hover:border-cyan-500/50 cursor-pointer bg-gradient-to-br from-cyan-500/10 to-slate-900 border-cyan-500/30">
            <CardHeader>
              <Sparkles className="w-8 h-8 text-cyan-400 mb-2 animate-bounce" />
              <CardTitle className="text-cyan-300">🌐 3D Earth Globe</CardTitle>
              <CardDescription>Interactive 3D WebGL Globe, Atmosphere, Day/Night & 3D Pins</CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link to="/3d-india">
          <Card className="hover:border-amber-500/50 cursor-pointer bg-gradient-to-br from-amber-500/10 to-slate-900 border-amber-500/30">
            <CardHeader>
              <Mountain className="w-8 h-8 text-amber-400 mb-2 animate-bounce" />
              <CardTitle className="text-amber-300">🏔️ 3D India Elevation</CardTitle>
              <CardDescription>3D Topography Mesh, Exaggeration Height Multiplier (1x-5x) & Peaks</CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link to="/world">
          <Card className="hover:border-blue-500/50 cursor-pointer">
            <CardHeader>
              <Globe className="w-8 h-8 text-blue-400 mb-2" />
              <CardTitle>World Atlas</CardTitle>
              <CardDescription>195 Countries, 7 Continents, Oceans & Capitals</CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link to="/india">
          <Card className="hover:border-amber-500/50 cursor-pointer">
            <CardHeader>
              <Map className="w-8 h-8 text-amber-400 mb-2" />
              <CardTitle>India Explorer</CardTitle>
              <CardDescription>28 States, 8 Union Territories & Districts</CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link to="/rivers">
          <Card className="hover:border-teal-500/50 cursor-pointer">
            <CardHeader>
              <Waves className="w-8 h-8 text-teal-400 mb-2" />
              <CardTitle>River Systems</CardTitle>
              <CardDescription>Ganga, Yamuna, Godavari, Brahmaputra & Tributaries</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </PageContainer>
  );
};
