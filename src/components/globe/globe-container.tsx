import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useGlobeStore } from '../../stores/globeStore';
import { GLOBE_COUNTRIES } from '../../data/globe/globeData';
import { Mountain, Waves, MapPin, Sparkles, CloudRain, Shield, Zap, Satellite, Orbit } from 'lucide-react';
import { DraggableCard } from '../ui/draggable-card';
import { DraggableBadge } from '../ui/draggable-badge';

export interface Marker3D {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: 'peak' | 'river' | 'country' | 'state';
  flag?: string;
  isIndianState?: boolean;
}

const ALL_GLOBE_MARKERS: Marker3D[] = [
  { id: 'everest', name: 'Mount Everest (8,848m)', lat: 27.9881, lng: 86.925, type: 'peak' },
  { id: 'k2', name: 'K2 Peak (8,611m)', lat: 35.8808, lng: 76.5158, type: 'peak' },
  { id: 'anamudi', name: 'Anamudi Peak (2,695m)', lat: 10.17, lng: 77.06, type: 'peak' },
  { id: 'ganga', name: 'Ganga River Basin', lat: 25.5, lng: 85.1, type: 'river' },
  { id: 'amazon', name: 'Amazon River', lat: -3.4653, lng: -62.2159, type: 'river' },
  ...GLOBE_COUNTRIES.map((c) => ({
    id: c.id,
    name: `${c.flag} ${c.name}`,
    lat: c.lat,
    lng: c.lng,
    type: c.isIndianState ? ('state' as const) : ('country' as const),
    flag: c.flag,
    isIndianState: c.isIndianState,
  })),
];

export interface AtmosphereLayerInfo {
  name: string;
  range: string;
  fact: string;
  icon: React.ElementType;
  color: string;
}

const ATMOSPHERE_LAYERS: Record<string, AtmosphereLayerInfo> = {
  troposphere: {
    name: 'Troposphere',
    range: '0 – 12 km above sea level',
    fact: 'Contains 75% of Earth atmosphere mass and almost all water vapor/clouds where commercial flights and weather occur.',
    icon: CloudRain,
    color: '#38bdf8',
  },
  stratosphere: {
    name: 'Stratosphere',
    range: '12 – 50 km above sea level',
    fact: 'Home to the vital Ozone Layer (O3) which absorbs harmful solar UV radiation. Weather balloons operate here.',
    icon: Shield,
    color: '#06b6d4',
  },
  mesosphere: {
    name: 'Mesosphere',
    range: '50 – 85 km above sea level',
    fact: 'Coldest layer of atmosphere (-90°C). Most meteors burn up here upon atmospheric entry creating shooting stars.',
    icon: Zap,
    color: '#a855f7',
  },
  thermosphere: {
    name: 'Thermosphere',
    range: '85 – 600 km above sea level',
    fact: 'High-energy X-ray absorption layer. Home to the International Space Station (ISS) and magnificent Auroras.',
    icon: Orbit,
    color: '#f59e0b',
  },
  exosphere: {
    name: 'Exosphere',
    range: '600 – 10,000 km above sea level',
    fact: 'Outer threshold transitioning into interplanetary space. Low Earth Orbit satellites orbit in this fringe layer.',
    icon: Satellite,
    color: '#ec4899',
  },
};

export const GlobeContainer: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const {
    autoRotate,
    atmosphereEnabled,
    lightingEnabled,
    mapStyle,
    cameraPosition,
    set3dLoaded,
    setActiveMarkerId,
    flyTo,
  } = useGlobeStore();

  const [screenMarkers, setScreenMarkers] = useState<Record<string, { x: number; y: number; visible: boolean }>>({});
  const [selectedMarker, setSelectedMarker] = useState<Marker3D | null>(ALL_GLOBE_MARKERS[5]);
  const [hoveredAtmosphere, setHoveredAtmosphere] = useState<AtmosphereLayerInfo | null>(null);
  const [cameraDist, setCameraDist] = useState<number>(14);

  const globeMeshRef = useRef<THREE.Mesh | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const targetRotationRef = useRef<{ x: number; y: number } | null>(null);
  const targetZoomRef = useRef<number | null>(null);

  // Auto-rotate 3D Earth towards target lat/lng when cameraPosition changes
  useEffect(() => {
    if (!globeMeshRef.current) return;

    // Exact rotation target formula to center target lat/lng on screen facing camera
    const rad = Math.PI / 180;
    const targetY = -((cameraPosition.lng + 90) * rad);
    const targetX = cameraPosition.lat * rad;
    targetRotationRef.current = { x: targetX, y: targetY };

    const isClose = cameraPosition.altitudeMeters < 3000000;
    targetZoomRef.current = isClose ? 9.5 : 13.5;
  }, [cameraPosition]);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight || 550;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 14;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 1800;
    const starPositions = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i++) {
      starPositions[i] = (Math.random() - 0.5) * 200;
    }
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starsMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.8, transparent: true, opacity: 0.7 });
    const starField = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starField);

    const textureLoader = new THREE.TextureLoader();
    const globeRadius = 5;
    const globeGeometry = new THREE.SphereGeometry(globeRadius, 64, 64);

    let globeMaterial: THREE.Material;

    if (mapStyle === 'political') {
      const canvas = document.createElement('canvas');
      canvas.width = 2048;
      canvas.height = 1024;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(0, 0, 2048, 1024);

        ctx.fillStyle = '#f8fafc';

        // Eurasia
        ctx.beginPath();
        ctx.ellipse(1400, 320, 320, 180, 0, 0, Math.PI * 2);
        ctx.fill();

        // India Subcontinent
        ctx.fillStyle = '#d1fae5';
        ctx.beginPath();
        ctx.moveTo(1420, 380);
        ctx.lineTo(1520, 480);
        ctx.lineTo(1470, 520);
        ctx.lineTo(1400, 450);
        ctx.closePath();
        ctx.fill();

        // Africa
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.ellipse(1080, 520, 180, 220, 0, 0, Math.PI * 2);
        ctx.fill();

        // Americas
        ctx.beginPath();
        ctx.ellipse(550, 400, 160, 300, 0.2, 0, Math.PI * 2);
        ctx.fill();

        // Australia
        ctx.beginPath();
        ctx.ellipse(1720, 720, 120, 90, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.5;

        ctx.beginPath();
        ctx.moveTo(1420, 380);
        ctx.lineTo(1520, 480);
        ctx.lineTo(1470, 520);
        ctx.lineTo(1400, 450);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 22px Inter, sans-serif';
        ctx.fillText('India', 1445, 450);
        ctx.fillText('Pakistan', 1370, 400);
        ctx.fillText('China', 1480, 350);
        ctx.fillText('Afghanistan', 1320, 360);
        ctx.fillText('Iran', 1250, 380);
        ctx.fillText('Saudi Arabia', 1160, 460);

        ctx.fillStyle = '#0284c7';
        ctx.font = 'italic bold 18px Inter, sans-serif';
        ctx.fillText('Arabian Sea', 1330, 510);
        ctx.fillText('Bay of Bengal', 1510, 520);
      }

      const mapTexture = new THREE.CanvasTexture(canvas);
      globeMaterial = new THREE.MeshStandardMaterial({
        map: mapTexture,
        roughness: 0.5,
        metalness: 0.0,
      });
    } else {
      const earthDayTexture = textureLoader.load(
        'https://cdn.jsdelivr.net/gh/mrdoob/three.js@dev/examples/textures/planets/earth_atmos_2048.jpg'
      );
      const earthNormalTexture = textureLoader.load(
        'https://cdn.jsdelivr.net/gh/mrdoob/three.js@dev/examples/textures/planets/earth_normal_2048.jpg'
      );
      const earthSpecularTexture = textureLoader.load(
        'https://cdn.jsdelivr.net/gh/mrdoob/three.js@dev/examples/textures/planets/earth_specular_2048.jpg'
      );

      globeMaterial = new THREE.MeshPhongMaterial({
        map: earthDayTexture,
        normalMap: mapStyle === 'physical' ? earthNormalTexture : undefined,
        normalScale: new THREE.Vector2(1.2, 1.2),
        specularMap: earthSpecularTexture,
        specular: new THREE.Color(0x333333),
        shininess: 15,
      });
    }

    const globeMesh = new THREE.Mesh(globeGeometry, globeMaterial);
    scene.add(globeMesh);
    globeMeshRef.current = globeMesh;

    // Set initial globe rotation to center India by default
    globeMesh.rotation.y = -((78.9629 + 90) * (Math.PI / 180));
    globeMesh.rotation.x = 20.5937 * (Math.PI / 180);

    const atmosphereShells: { mesh: THREE.Mesh; key: string }[] = [];
    const layersKeys = ['troposphere', 'stratosphere', 'mesosphere', 'thermosphere', 'exosphere'];
    const layerRadii = [1.08, 1.18, 1.28, 1.40, 1.55];

    layersKeys.forEach((key, idx) => {
      const info = ATMOSPHERE_LAYERS[key];
      const geom = new THREE.SphereGeometry(globeRadius * layerRadii[idx], 64, 64);
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(info.color),
        transparent: true,
        opacity: 0.08,
        side: THREE.BackSide,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.rotation.y = globeMesh.rotation.y;
      mesh.rotation.x = globeMesh.rotation.x;
      scene.add(mesh);
      atmosphereShells.push({ mesh, key });
    });

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight.position.set(20, 15, 20);
    scene.add(dirLight);

    set3dLoaded(true);

    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      targetRotationRef.current = null;
      targetZoomRef.current = null;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!mountRef.current) return;
      const rect = mountRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      if (isDragging) {
        const deltaMove = {
          x: e.clientX - previousMousePosition.x,
          y: e.clientY - previousMousePosition.y,
        };

        globeMesh.rotation.y += deltaMove.x * 0.005;
        globeMesh.rotation.x += deltaMove.y * 0.005;
        atmosphereShells.forEach((s) => {
          s.mesh.rotation.y = globeMesh.rotation.y;
          s.mesh.rotation.x = globeMesh.rotation.x;
        });

        previousMousePosition = { x: e.clientX, y: e.clientY };
      }

      // Atmosphere Hover Distance Detection
      const centerX = width / 2;
      const centerY = height / 2;
      const distPx = Math.sqrt((mouseX - centerX) ** 2 + (mouseY - centerY) ** 2);
      const globeRadiusPx = (globeRadius / camera.position.z) * (height / (2 * Math.tan((45 * Math.PI) / 360)));

      const ratio = distPx / globeRadiusPx;

      if (ratio >= 1.02 && ratio <= 1.6) {
        if (ratio < 1.12) setHoveredAtmosphere(ATMOSPHERE_LAYERS.troposphere);
        else if (ratio < 1.22) setHoveredAtmosphere(ATMOSPHERE_LAYERS.stratosphere);
        else if (ratio < 1.34) setHoveredAtmosphere(ATMOSPHERE_LAYERS.mesosphere);
        else if (ratio < 1.48) setHoveredAtmosphere(ATMOSPHERE_LAYERS.thermosphere);
        else setHoveredAtmosphere(ATMOSPHERE_LAYERS.exosphere);
      } else {
        setHoveredAtmosphere(null);
      }
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const zoomFactor = e.deltaY * 0.01;
      camera.position.z = Math.min(30, Math.max(7, camera.position.z + zoomFactor));
      setCameraDist(camera.position.z);
    };

    const domElement = mountRef.current;
    domElement.addEventListener('mousedown', handleMouseDown);
    domElement.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (targetRotationRef.current && !isDragging) {
        const targetY = targetRotationRef.current.y;
        const targetX = targetRotationRef.current.x;

        globeMesh.rotation.y += (targetY - globeMesh.rotation.y) * 0.08;
        globeMesh.rotation.x += (targetX - globeMesh.rotation.x) * 0.08;

        atmosphereShells.forEach((s) => {
          s.mesh.rotation.y = globeMesh.rotation.y;
          s.mesh.rotation.x = globeMesh.rotation.x;
        });

        if (targetZoomRef.current) {
          camera.position.z += (targetZoomRef.current - camera.position.z) * 0.08;
          setCameraDist(camera.position.z);
        }

        if (
          Math.abs(targetY - globeMesh.rotation.y) < 0.005 &&
          Math.abs(targetX - globeMesh.rotation.x) < 0.005
        ) {
          targetRotationRef.current = null;
          targetZoomRef.current = null;
        }
      } else if (autoRotate && !isDragging) {
        globeMesh.rotation.y += 0.002;
        atmosphereShells.forEach((s) => {
          s.mesh.rotation.y = globeMesh.rotation.y;
        });
      }

      atmosphereShells.forEach((s) => {
        s.mesh.visible = atmosphereEnabled;
      });
      dirLight.intensity = lightingEnabled ? 1.8 : 0.4;

      // Project 3D Lat/Lng markers to 2D Screen Pixels
      const newScreenPositions: Record<string, { x: number; y: number; visible: boolean }> = {};

      ALL_GLOBE_MARKERS.forEach((m) => {
        const isZoomInClose = camera.position.z <= 12;

        if (m.isIndianState && !isZoomInClose) {
          newScreenPositions[m.id] = { x: 0, y: 0, visible: false };
          return;
        }

        // Standard Spherical Cartesian Conversion
        const phi = (90 - m.lat) * (Math.PI / 180);
        const theta = (m.lng + 180) * (Math.PI / 180);

        const x = -(globeRadius * Math.sin(phi) * Math.cos(theta));
        const z = globeRadius * Math.sin(phi) * Math.sin(theta);
        const y = globeRadius * Math.cos(phi);

        const markerPos = new THREE.Vector3(x, y, z);
        markerPos.applyEuler(globeMesh.rotation);

        const isFacingCamera = markerPos.z > -1.0;
        markerPos.project(camera);

        const screenX = (markerPos.x * 0.5 + 0.5) * width;
        const screenY = (-(markerPos.y * 0.5) + 0.5) * height;

        newScreenPositions[m.id] = {
          x: screenX,
          y: screenY,
          visible: isFacingCamera && screenX > 20 && screenX < width - 20 && screenY > 20 && screenY < height - 20,
        };
      });

      setScreenMarkers(newScreenPositions);
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight || 550;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('mousedown', handleMouseDown);
      domElement.removeEventListener('wheel', handleWheel);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      if (mountRef.current) mountRef.current.removeChild(renderer.domElement);
    };
  }, [autoRotate, atmosphereEnabled, lightingEnabled, mapStyle, set3dLoaded]);

  return (
    <div className="relative w-full h-full min-h-[550px] rounded-3xl overflow-hidden glass-card border border-slate-800 shadow-2xl">
      {/* Three.js Canvas Mount */}
      <div ref={mountRef} className="w-full h-full min-h-[550px] bg-slate-950 cursor-grab active:cursor-grabbing" />

      {/* Zoom Level & Map Style Telemetry */}
      <div className="absolute bottom-4 left-4 z-20 glass-panel px-3 py-1.5 rounded-xl text-[10px] font-mono text-cyan-400 border-slate-800 shadow-lg flex items-center gap-2">
        <span>
          Style: <strong className="uppercase text-white">{mapStyle}</strong>
        </span>
        <span>•</span>
        <span>Zoom: {cameraDist <= 12 ? '🔍 Surface View (Indian States)' : '🌐 Orbital View (World)'}</span>
      </div>

      {/* Interactive Atmosphere Hover Tooltip Card */}
      {hoveredAtmosphere && (
        <div className="absolute top-4 right-4 z-40 max-w-sm glass-panel p-4 rounded-2xl border-cyan-500/60 shadow-2xl space-y-2 animate-fadeIn bg-slate-950/90">
          <div className="flex items-center gap-2">
            <hoveredAtmosphere.icon className="w-5 h-5" style={{ color: hoveredAtmosphere.color }} />
            <div>
              <div className="font-extrabold text-white text-sm">{hoveredAtmosphere.name} Layer</div>
              <div className="text-[10px] font-mono text-cyan-400 font-bold">{hoveredAtmosphere.range}</div>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
            {hoveredAtmosphere.fact}
          </p>
        </div>
      )}

      {/* Draggable Individual 3D Hotspot Pin Badges */}
      <div className="absolute inset-0 pointer-events-none p-4 z-20">
        {ALL_GLOBE_MARKERS.map((m) => {
          const pos = screenMarkers[m.id];
          if (!pos || !pos.visible) return null;
          const isSelected = selectedMarker?.id === m.id;

          return (
            <DraggableBadge
              key={m.id}
              onClick={() => {
                setSelectedMarker(m);
                setActiveMarkerId(m.id);
                flyTo(m.lat, m.lng, m.isIndianState ? 1200000 : 3500000);
              }}
              style={{
                position: 'absolute',
                left: `${pos.x}px`,
                top: `${pos.y}px`,
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border shadow-lg ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 border-amber-300 scale-125 ring-4 ring-amber-400/60 font-black shadow-2xl shadow-amber-500/80 z-30'
                  : m.isIndianState
                  ? 'bg-slate-900/90 text-amber-300 border-amber-500/40 hover:bg-slate-800 hover:border-amber-400 z-10'
                  : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:bg-slate-800 hover:border-amber-400 z-10'
              }`}
            >
              {m.type === 'peak' ? (
                <Mountain className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              ) : m.type === 'river' ? (
                <Waves className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              ) : m.isIndianState ? (
                <span className="text-xs">🇮🇳</span>
              ) : (
                <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              )}
              <span>{m.name}</span>
            </DraggableBadge>
          );
        })}
      </div>

      {/* Selected Marker Telemetry Card */}
      {selectedMarker && (
        <div className="absolute top-4 left-4 z-30 max-w-sm">
          <DraggableCard className="glass-panel px-4 py-2 rounded-2xl text-xs text-slate-200 border-amber-500/40 shadow-2xl">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <div className="font-bold text-white text-sm">{selectedMarker.name}</div>
                <div className="text-[10px] text-amber-300 font-mono">
                  Coordinates: {selectedMarker.lat.toFixed(2)}° N, {selectedMarker.lng.toFixed(2)}° E
                </div>
              </div>
            </div>
          </DraggableCard>
        </div>
      )}
    </div>
  );
};
