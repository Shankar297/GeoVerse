import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useIndiaTerrainStore } from '../../stores/indiaTerrainStore';
import { INDIA_PEAKS_3D, IndiaPeak3D } from '../../data/india/indiaTerrainData';
import { Mountain, Sparkles, Compass, Shield, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { DraggableCard } from '../ui/draggable-card';
import { DraggableBadge } from '../ui/draggable-badge';

export const ThreeDIndiaContainer: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const {
    exaggerationFactor,
    wireframeEnabled,
    contourLinesEnabled,
    hypsometricShadingEnabled,
    cameraPreset,
    setSelectedPeakId,
  } = useIndiaTerrainStore();

  const [screenMarkers, setScreenMarkers] = useState<Record<string, { x: number; y: number; visible: boolean }>>({});
  const [selectedPeak, setSelectedPeak] = useState<IndiaPeak3D | null>(INDIA_PEAKS_3D[0]);
  const [zoomDistance, setZoomDistance] = useState<number>(14);

  const terrainMeshRef = useRef<THREE.Mesh | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight || 550;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    cameraRef.current = camera;

    const presetRad = (cameraPreset.pitchAngle * Math.PI) / 180;
    camera.position.set(0, Math.sin(presetRad) * zoomDistance, Math.cos(presetRad) * zoomDistance);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // 2. Stars Background
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 1800;
    const starPositions = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i++) {
      starPositions[i] = (Math.random() - 0.5) * 200;
    }
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starsMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.8, transparent: true, opacity: 0.6 });
    const starField = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starField);

    // 3. High-Realism India Topography & Satellite Texture Canvas
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 2048;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      // Ocean Blue Background
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, 2048, 2048);

      // Ocean Bay of Bengal & Arabian Sea cyan glow
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.arc(300, 1600, 700, 0, Math.PI * 2); // Arabian Sea
      ctx.arc(1700, 1600, 700, 0, Math.PI * 2); // Bay of Bengal
      ctx.fill();

      // India Subcontinent Base Landmass (Fertile Plains Green)
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      // Draw accurate triangular India peninsula shape
      ctx.moveTo(400, 400);  // NW Gujarat/Rajasthan
      ctx.lineTo(1600, 350); // NE Assam/Arunachal
      ctx.lineTo(1700, 1100); // Bengal / Odisha
      ctx.lineTo(1024, 1900); // Kanyakumari Tip
      ctx.lineTo(450, 1200);  // Goa/Maharashtra Coast
      ctx.closePath();
      ctx.fill();

      // Deccan Plateau Warm Gold Fill
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.moveTo(600, 900);
      ctx.lineTo(1400, 900);
      ctx.lineTo(1024, 1750);
      ctx.closePath();
      ctx.fill();

      // Himalayan Snow & Mountain Belt (Top North)
      ctx.fillStyle = '#78350f';
      ctx.fillRect(350, 250, 1350, 250);

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(400, 250, 1250, 120);

      // Printed State & Region Labels
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 36px Inter, sans-serif';
      ctx.fillText('HIMALAYAS', 850, 320);
      ctx.fillText('LADAKH', 600, 300);

      ctx.font = 'bold 30px Inter, sans-serif';
      ctx.fillStyle = '#fef08a';
      ctx.fillText('RAJASTHAN', 550, 700);
      ctx.fillText('UTTAR PRADESH', 950, 600);
      ctx.fillText('MAHARASHTRA', 650, 1050);
      ctx.fillText('KARNATAKA', 700, 1400);
      ctx.fillText('TAMIL NADU', 850, 1650);
      ctx.fillText('KERALA', 650, 1650);
      ctx.fillText('WEST BENGAL', 1400, 800);

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'italic bold 28px Inter, sans-serif';
      ctx.fillText('ARABIAN SEA', 250, 1300);
      ctx.fillText('BAY OF BENGAL', 1550, 1300);
    }

    const indiaTexture = new THREE.CanvasTexture(canvas);

    // 4. Procedural 3D Elevation Heightfield Geometry
    const gridWidth = 24;
    const gridDepth = 24;
    const planeGeometry = new THREE.PlaneGeometry(gridWidth, gridDepth, 120, 120);
    planeGeometry.rotateX(-Math.PI / 2);

    const posAttribute = planeGeometry.attributes.position;
    const vertexColors: number[] = [];

    for (let i = 0; i < posAttribute.count; i++) {
      const vx = posAttribute.getX(i);
      const vz = posAttribute.getZ(i);

      const lat = 22.5 + (-vz / (gridDepth / 2)) * 14.5;
      const lng = 82.5 + (vx / (gridWidth / 2)) * 14.5;

      let baseElevation = 0;

      // 1. Himalayas & Karakoram (Lat > 26°N)
      if (lat >= 26) {
        const himalayaIntensity = Math.pow((lat - 26) / 11, 1.8);
        baseElevation = 3.8 * himalayaIntensity + Math.sin(vx * 1.2) * 0.8 + Math.cos(vz * 1.5) * 0.6;
      }
      // 2. Western Ghats Ridge (Lng 73°E - 77°E, Lat 8°N - 20°N)
      else if (lng >= 73 && lng <= 77 && lat <= 20) {
        baseElevation = 1.0 + Math.sin(vz * 2.0) * 0.5;
      }
      // 3. Deccan Plateau (Lng 76°E - 84°E, Lat 12°N - 22°N)
      else if (lng >= 76 && lng <= 84 && lat >= 12 && lat <= 22) {
        baseElevation = 0.5 + Math.sin(vx * 0.8 + vz * 0.8) * 0.3;
      }
      // 4. Northern Plains
      else if (lat >= 22 && lat < 26) {
        baseElevation = 0.1;
      }

      const finalY = baseElevation * (exaggerationFactor / 2.5);
      posAttribute.setY(i, finalY);

      const color = new THREE.Color();
      if (!hypsometricShadingEnabled) {
        color.setHex(0x1e293b);
      } else if (finalY > 3.0) {
        color.setHex(0xffffff);
      } else if (finalY > 1.8) {
        color.setHex(0x78350f);
      } else if (finalY > 0.6) {
        color.setHex(0xd97706);
      } else {
        color.setHex(0x059669);
      }

      vertexColors.push(color.r, color.g, color.b);
    }

    planeGeometry.setAttribute('color', new THREE.Float32BufferAttribute(vertexColors, 3));
    planeGeometry.computeVertexNormals();

    const terrainMaterial = new THREE.MeshStandardMaterial({
      map: indiaTexture,
      vertexColors: hypsometricShadingEnabled,
      wireframe: wireframeEnabled,
      roughness: 0.6,
      metalness: 0.1,
    });

    const terrainMesh = new THREE.Mesh(planeGeometry, terrainMaterial);
    scene.add(terrainMesh);
    terrainMeshRef.current = terrainMesh;

    if (contourLinesEnabled) {
      const gridHelper = new THREE.GridHelper(gridWidth, 24, 0xf59e0b, 0x334155);
      gridHelper.position.y = -0.05;
      scene.add(gridHelper);
    }

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight.position.set(15, 25, 15);
    scene.add(dirLight);

    // 6. Interactive Mouse Drag & Smooth Scroll Wheel Zoom
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaMove = {
        x: e.clientX - previousMousePosition.x,
        y: e.clientY - previousMousePosition.y,
      };

      terrainMesh.rotation.y += deltaMove.x * 0.005;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    // Smooth Scroll Wheel Zoom Handler
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const zoomFactor = e.deltaY * 0.015;
      setZoomDistance((prev) => {
        const next = Math.min(25, Math.max(5, prev + zoomFactor));
        const presetR = (cameraPreset.pitchAngle * Math.PI) / 180;
        camera.position.set(0, Math.sin(presetR) * next, Math.cos(presetR) * next);
        camera.lookAt(0, 0, 0);
        return next;
      });
    };

    const domElement = mountRef.current;
    domElement.addEventListener('mousedown', handleMouseDown);
    domElement.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // 7. Animation Frame Loop
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Project 3D Peak coordinates to 2D Screen Pixels
      const newScreenPositions: Record<string, { x: number; y: number; visible: boolean }> = {};

      INDIA_PEAKS_3D.forEach((peak) => {
        const planeX = ((peak.lng - 82.5) / 14.5) * (gridWidth / 2);
        const planeZ = -((peak.lat - 22.5) / 14.5) * (gridDepth / 2);

        let heightY = 0.5;
        if (peak.elevationMeters > 8000) heightY = 3.5 * (exaggerationFactor / 2.5);
        else if (peak.elevationMeters > 7000) heightY = 2.8 * (exaggerationFactor / 2.5);
        else heightY = 1.2 * (exaggerationFactor / 2.5);

        const peakPos = new THREE.Vector3(planeX, heightY, planeZ);
        peakPos.applyEuler(terrainMesh.rotation);

        const isFacingCamera = peakPos.z > -10.0;
        peakPos.project(camera);

        const screenX = (peakPos.x * 0.5 + 0.5) * width;
        const screenY = (-(peakPos.y * 0.5) + 0.5) * height;

        newScreenPositions[peak.id] = {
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
  }, [exaggerationFactor, wireframeEnabled, contourLinesEnabled, hypsometricShadingEnabled, cameraPreset, zoomDistance]);

  const handleZoomIn = () => {
    setZoomDistance((prev) => {
      const next = Math.max(5, prev - 2);
      if (cameraRef.current) {
        const rad = (cameraPreset.pitchAngle * Math.PI) / 180;
        cameraRef.current.position.set(0, Math.sin(rad) * next, Math.cos(rad) * next);
        cameraRef.current.lookAt(0, 0, 0);
      }
      return next;
    });
  };

  const handleZoomOut = () => {
    setZoomDistance((prev) => {
      const next = Math.min(25, prev + 2);
      if (cameraRef.current) {
        const rad = (cameraPreset.pitchAngle * Math.PI) / 180;
        cameraRef.current.position.set(0, Math.sin(rad) * next, Math.cos(rad) * next);
        cameraRef.current.lookAt(0, 0, 0);
      }
      return next;
    });
  };

  const handleResetView = () => {
    if (terrainMeshRef.current) terrainMeshRef.current.rotation.y = 0;
    setZoomDistance(14);
    if (cameraRef.current) {
      const rad = (cameraPreset.pitchAngle * Math.PI) / 180;
      cameraRef.current.position.set(0, Math.sin(rad) * 14, Math.cos(rad) * 14);
      cameraRef.current.lookAt(0, 0, 0);
    }
  };

  return (
    <div className="relative w-full h-full min-h-[550px] rounded-3xl overflow-hidden glass-card border border-slate-800 shadow-2xl">
      {/* Three.js Canvas Mount */}
      <div ref={mountRef} className="w-full h-full min-h-[550px] bg-slate-950 cursor-grab active:cursor-grabbing" />

      {/* Floating Zoom & Controls HUD */}
      <div className="absolute bottom-4 right-4 z-30 flex items-center gap-1.5 glass-panel p-1.5 rounded-2xl border-slate-800 shadow-xl">
        <button
          onClick={handleZoomIn}
          className="p-2 rounded-xl bg-slate-900/90 text-cyan-400 hover:bg-slate-800 border border-slate-800 transition-all"
          title="Zoom In (+)"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={handleZoomOut}
          className="p-2 rounded-xl bg-slate-900/90 text-cyan-400 hover:bg-slate-800 border border-slate-800 transition-all"
          title="Zoom Out (-)"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={handleResetView}
          className="p-2 rounded-xl bg-slate-900/90 text-amber-400 hover:bg-slate-800 border border-slate-800 transition-all"
          title="Reset 3D View"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* 3D Topography Elevation Legend HUD */}
      <div className="absolute top-4 right-4 z-20 glass-panel p-3 rounded-2xl border-slate-800 shadow-xl space-y-1.5 text-[10px] font-mono text-slate-300">
        <div className="font-bold text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1">
          <Mountain className="w-3.5 h-3.5" /> Elevation Guide
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-white border border-slate-400" />
          <span>Snow Summits (&gt; 7,000m)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-amber-900 border border-amber-700" />
          <span>Mountains (2,000m – 7,000m)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-amber-600 border border-amber-500" />
          <span>Deccan Plateau (300m – 2,000m)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-emerald-600 border border-emerald-500" />
          <span>Coastal Plains (0m – 300m)</span>
        </div>
      </div>

      {/* Draggable Individual 3D Peak Badges */}
      <div className="absolute inset-0 pointer-events-none p-4 z-20">
        {INDIA_PEAKS_3D.map((peak) => {
          const pos = screenMarkers[peak.id];
          if (!pos || !pos.visible) return null;
          const isSelected = selectedPeak?.id === peak.id;

          return (
            <DraggableBadge
              key={peak.id}
              onClick={() => {
                setSelectedPeak(peak);
                setSelectedPeakId(peak.id);
              }}
              style={{
                position: 'absolute',
                left: `${pos.x}px`,
                top: `${pos.y}px`,
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border shadow-lg ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 border-amber-300 scale-125 ring-4 ring-amber-400/60 font-black shadow-2xl shadow-amber-500/80 z-30'
                  : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:bg-slate-800 hover:border-amber-400 z-10'
              }`}
            >
              <Mountain className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{peak.name} ({peak.elevationMeters.toLocaleString()}m)</span>
            </DraggableBadge>
          );
        })}
      </div>

      {/* Selected Peak Telemetry Card */}
      {selectedPeak && (
        <div className="absolute top-4 left-4 z-30 max-w-sm">
          <DraggableCard className="glass-panel p-4 rounded-2xl text-xs text-slate-200 border-amber-500/40 shadow-2xl space-y-2">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <div className="font-extrabold text-white text-base">{selectedPeak.name}</div>
                <div className="text-xs text-amber-300 font-mono font-bold">
                  Elevation: {selectedPeak.elevationMeters.toLocaleString()} meters
                </div>
              </div>
            </div>

            <div className="space-y-1 text-[11px] text-slate-300 pt-1 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1">
                  <Mountain className="w-3 h-3 text-amber-400" /> Range:
                </span>
                <span className="font-bold text-white">{selectedPeak.rangeName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1">
                  <Compass className="w-3 h-3 text-cyan-400" /> State/UT:
                </span>
                <span className="font-bold text-white">{selectedPeak.stateName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1">
                  <Shield className="w-3 h-3 text-emerald-400" /> Formation:
                </span>
                <span className="font-bold text-slate-300">{selectedPeak.geologyType}</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 leading-relaxed bg-slate-900/90 p-2 rounded-xl border border-slate-800">
              {selectedPeak.fact}
            </p>
          </DraggableCard>
        </div>
      )}
    </div>
  );
};
