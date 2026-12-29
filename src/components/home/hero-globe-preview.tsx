import React, { useState, useEffect } from 'react';
import { Globe, Compass, Play, Pause, MapPin, Sparkles, Navigation } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

interface Hotspot {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: string;
  details: string;
}

const FEATURED_HOTSPOTS: Hotspot[] = [
  { id: 'ind', name: 'India', lat: 20.59, lng: 78.96, type: 'Country', details: 'South Asia • 1.4B Population' },
  { id: 'him', name: 'Himalayas', lat: 28.0, lng: 86.9, type: 'Mountain Range', details: 'Roof of the World • 8,848m Peak' },
  { id: 'gng', name: 'Ganga Basin', lat: 25.3, lng: 83.0, type: 'River System', details: '2,525 km Sacred River' },
  { id: 'equ', name: 'Equator', lat: 0.0, lng: 0.0, type: 'Geographic Line', details: '0° Latitude • Earth Center' },
];

export const HeroGlobePreview: React.FC = () => {
  const [isRotating, setIsRotating] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot>(FEATURED_HOTSPOTS[0]);
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    if (!isRotating) return;
    const interval = setInterval(() => {
      setAngle((prev) => (prev + 0.5) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, [isRotating]);

  return (
    <div className="relative overflow-hidden rounded-3xl glass-card border border-slate-700/60 p-6 sm:p-10">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Hero Text & Main CTAs */}
        <div className="lg:col-span-7">
          <Badge variant="cyan" className="mb-4 gap-1 py-1 px-3">
            <Sparkles className="w-3.5 h-3.5" /> Next-Gen Geography Learning Laboratory
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4 leading-tight font-display">
            Explore the World. <br />
            <span className="text-gradient-cyan">Discover Geography.</span> <br />
            Learn by Playing.
          </h1>

          <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-xl leading-relaxed">
            Travel across interactive 2D maps, 3D terrain globes, river routes, mountain ranges, and gamified quiz arenas. Built for curious kids, students, adults, and competitive exam learners.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" variant="primary" onClick={() => (window.location.href = '/india')}>
              <Navigation className="w-5 h-5 mr-1" /> Explore India
            </Button>
            <Button size="lg" variant="glass" onClick={() => (window.location.href = '/world')}>
              <Globe className="w-5 h-5 mr-1 text-cyan-400" /> World Atlas
            </Button>
            <Button size="lg" variant="accent" onClick={() => (window.location.href = '/quiz')}>
              <Compass className="w-5 h-5 mr-1" /> Start Quiz
            </Button>
          </div>
        </div>

        {/* Right Column: 3D Interactive Globe Preview Card */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-[320px] aspect-square rounded-full flex items-center justify-center border border-cyan-500/30 bg-slate-950/80 shadow-2xl shadow-cyan-500/10 group">
            {/* Outer Orbit Ring */}
            <div
              className="absolute inset-0 rounded-full border border-dashed border-cyan-500/20 transition-transform duration-700"
              style={{ transform: `rotate(${angle}deg)` }}
            />

            {/* Globe Sphere Visualization */}
            <div className="relative w-64 h-64 rounded-full bg-gradient-to-tr from-slate-950 via-slate-900 to-cyan-950/40 border border-slate-700/80 overflow-hidden flex items-center justify-center shadow-inner">
              {/* Latitude Lines */}
              <div className="absolute inset-0 rounded-full border border-cyan-500/10 scale-90" />
              <div className="absolute inset-0 rounded-full border border-cyan-500/10 scale-75" />
              <div className="absolute inset-0 rounded-full border border-cyan-500/10 scale-50" />
              <div className="absolute w-full h-[1px] bg-cyan-500/30 top-1/2" />
              <div className="absolute h-full w-[1px] bg-cyan-500/30 left-1/2" />

              {/* Center Animated Globe Icon */}
              <Globe
                className="w-32 h-32 text-cyan-400/80 transition-transform duration-300 group-hover:scale-110"
                style={{ transform: `rotate(${angle * 0.2}deg)` }}
              />

              {/* Telemetry Overlay */}
              <div className="absolute bottom-3 left-3 right-3 glass-panel p-2 rounded-xl text-[10px] text-slate-300 font-mono flex items-center justify-between border-slate-700">
                <span className="text-cyan-400 font-bold">{activeHotspot.name}</span>
                <span>
                  {activeHotspot.lat}° N, {activeHotspot.lng}° E
                </span>
              </div>
            </div>

            {/* Orbit Controls & Pause Toggle */}
            <button
              onClick={() => setIsRotating((prev) => !prev)}
              className="absolute top-2 right-2 p-2 rounded-full glass-panel text-slate-300 hover:text-cyan-400 border-slate-700 transition-colors"
              title={isRotating ? 'Pause Orbit Animation' : 'Start Orbit Animation'}
            >
              {isRotating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
          </div>

          {/* Hotspot Quick Selectors */}
          <div className="mt-4 flex flex-wrap justify-center gap-1.5 max-w-xs">
            {FEATURED_HOTSPOTS.map((spot) => (
              <button
                key={spot.id}
                onClick={() => setActiveHotspot(spot)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all flex items-center gap-1 border ${
                  activeHotspot.id === spot.id
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-sm'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                <MapPin className="w-3 h-3 text-cyan-400" />
                <span>{spot.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
