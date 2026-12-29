import React, { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { GANGA_STORY_CHAPTERS, GangaStoryChapter } from '../../data/story/gangaStoryData';
import { useStoryStore } from '../../stores/storyStore';

export interface MapStoryContainerProps {
  currentChapter: GangaStoryChapter;
}

export const MapStoryContainer: React.FC<MapStoryContainerProps> = ({ currentChapter }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const { setChapterIndex } = useStoryStore();

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize 3D MapLibre GL Map
    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
      center: [currentChapter.lng, currentChapter.lat],
      zoom: currentChapter.zoom,
      pitch: currentChapter.pitch,
      bearing: currentChapter.bearing,
      maxPitch: 85,
    });

    mapInstanceRef.current = map;

    map.on('load', () => {
      // 1. Add Ganga River Full Path Polyline Source
      const pathCoords = GANGA_STORY_CHAPTERS.map((c) => [c.lng, c.lat]);

      map.addSource('ganga-story-line', {
        type: 'geojson',
        data: {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: pathCoords,
          },
        },
      });

      // Outer Flow Glow
      map.addLayer({
        id: 'ganga-flow-glow',
        type: 'line',
        source: 'ganga-story-line',
        layout: {
          'line-join': 'round',
          'line-cap': 'round',
        },
        paint: {
          'line-color': '#06b6d4',
          'line-width': 8,
          'line-opacity': 0.4,
        },
      });

      // Inner Animated Polyline Line
      map.addLayer({
        id: 'ganga-flow-line',
        type: 'line',
        source: 'ganga-story-line',
        layout: {
          'line-join': 'round',
          'line-cap': 'round',
        },
        paint: {
          'line-color': '#38bdf8',
          'line-width': 4,
        },
      });

      // 2. Add Chapter Hotspot Markers
      GANGA_STORY_CHAPTERS.forEach((chap, index) => {
        const el = document.createElement('div');
        el.className = `w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs cursor-pointer shadow-lg transition-transform duration-300 ${
          chap.id === currentChapter.id
            ? 'bg-amber-400 text-slate-950 ring-4 ring-amber-400/60 scale-125 z-20 font-black'
            : 'bg-slate-900 text-cyan-400 border border-cyan-500/50 hover:scale-110 z-10'
        }`;
        el.innerText = `${chap.chapterNumber}`;

        el.addEventListener('click', () => {
          setChapterIndex(index);
        });

        const marker = new maplibregl.Marker({ element: el })
          .setLngLat([chap.lng, chap.lat])
          .addTo(map);

        markersRef.current.push(marker);
      });
    });

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
    };
  }, []);

  // Smooth Camera FlyTo animation when chapter changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    map.flyTo({
      center: [currentChapter.lng, currentChapter.lat],
      zoom: currentChapter.zoom,
      pitch: currentChapter.pitch,
      bearing: currentChapter.bearing,
      duration: 3500,
      essential: true,
    });
  }, [currentChapter]);

  return (
    <div className="relative w-full h-full min-h-[550px] rounded-3xl overflow-hidden glass-card border border-slate-800 shadow-2xl">
      <div ref={mapContainerRef} className="w-full h-full min-h-[550px]" />
    </div>
  );
};
