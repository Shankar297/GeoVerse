import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { MapProvider, MapProviderOptions, MapFeatureClickEvent } from './mapProvider';

export class MapLibreProvider implements MapProvider {
  private map: maplibregl.Map | null = null;
  private featureClickCallbacks: ((event: MapFeatureClickEvent) => void)[] = [];
  private featureHoverCallbacks: ((event: MapFeatureClickEvent | null) => void)[] = [];
  private pendingBoundary: { data: unknown | null; color?: string } | null = null;

  public initialize(container: HTMLElement, options: MapProviderOptions): void {
    const defaultDarkStyle = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

    this.map = new maplibregl.Map({
      container,
      style: options.style || defaultDarkStyle,
      center: options.center,
      zoom: options.zoom,
      pitch: options.pitch || 0,
      bearing: options.bearing || 0,
      interactive: options.interactive !== false,
      attributionControl: false,
    });

    this.map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'top-right');

    const onStyleReady = () => {
      this.initBoundaryLayers();
      if (this.pendingBoundary) {
        this.setSelectedBoundary(this.pendingBoundary.data, this.pendingBoundary.color);
      }
    };

    if (this.map.isStyleLoaded()) {
      onStyleReady();
    } else {
      this.map.once('styledata', () => {
        onStyleReady();
      });
      this.map.once('load', () => {
        onStyleReady();
      });
    }

    this.map.on('click', (e) => {
      const features = this.map?.queryRenderedFeatures(e.point);
      if (features && features.length > 0) {
        const feat = features[0];
        const event: MapFeatureClickEvent = {
          id: (feat.id as string) || (feat.properties?.iso_a3 as string) || 'feat_unknown',
          name: (feat.properties?.name as string) || (feat.properties?.admin as string) || 'Unknown Location',
          category: (feat.properties?.type as string) || 'country',
          coordinates: [e.lngLat.lng, e.lngLat.lat],
          properties: feat.properties,
        };
        this.featureClickCallbacks.forEach((cb) => cb(event));
      }
    });

    this.map.on('mousemove', (e) => {
      const features = this.map?.queryRenderedFeatures(e.point);
      if (features && features.length > 0) {
        const feat = features[0];
        if (this.map) this.map.getCanvas().style.cursor = 'pointer';
        const event: MapFeatureClickEvent = {
          id: (feat.id as string) || (feat.properties?.iso_a3 as string) || 'feat_unknown',
          name: (feat.properties?.name as string) || (feat.properties?.admin as string) || 'Unknown Location',
          category: (feat.properties?.type as string) || 'country',
          coordinates: [e.lngLat.lng, e.lngLat.lat],
          properties: feat.properties,
        };
        this.featureHoverCallbacks.forEach((cb) => cb(event));
      } else {
        if (this.map) this.map.getCanvas().style.cursor = '';
        this.featureHoverCallbacks.forEach((cb) => cb(null));
      }
    });
  }

  private initBoundaryLayers(): void {
    if (!this.map || !this.map.isStyleLoaded()) return;

    try {
      if (!this.map.getSource('selected-boundary-src')) {
        this.map.addSource('selected-boundary-src', {
          type: 'geojson',
          data: { type: 'FeatureCollection', features: [] },
        });

        // Fill Layer
        this.map.addLayer({
          id: 'selected-boundary-fill',
          type: 'fill',
          source: 'selected-boundary-src',
          paint: {
            'fill-color': '#06b6d4',
            'fill-opacity': 0.18,
          },
        });

        // Solid Glowing Line Layer
        this.map.addLayer({
          id: 'selected-boundary-line',
          type: 'line',
          source: 'selected-boundary-src',
          paint: {
            'line-color': '#06b6d4',
            'line-width': 3.5,
            'line-opacity': 0.9,
          },
        });

        // Moving Dash Effect Overlay Line Layer
        this.map.addLayer({
          id: 'selected-boundary-dash',
          type: 'line',
          source: 'selected-boundary-src',
          paint: {
            'line-color': '#38bdf8',
            'line-width': 2,
            'line-dasharray': [2, 2],
          },
        });
      }
    } catch (err) {
      console.warn('MapLibre boundary layer init deferred:', err);
    }
  }

  public setSelectedBoundary(geoJsonData: unknown | null, color = '#06b6d4'): void {
    this.pendingBoundary = { data: geoJsonData, color };

    if (!this.map || !this.map.isStyleLoaded()) {
      return;
    }

    this.initBoundaryLayers();

    try {
      const source = this.map.getSource('selected-boundary-src') as maplibregl.GeoJSONSource;
      if (source) {
        if (geoJsonData) {
          source.setData(geoJsonData as any);
          if (this.map.getLayer('selected-boundary-fill')) {
            this.map.setPaintProperty('selected-boundary-fill', 'fill-color', color);
          }
          if (this.map.getLayer('selected-boundary-line')) {
            this.map.setPaintProperty('selected-boundary-line', 'line-color', color);
          }
        } else {
          source.setData({ type: 'FeatureCollection', features: [] });
        }
      }
    } catch (err) {
      console.warn('MapLibre boundary setData deferred:', err);
    }
  }

  public setCenter(center: [number, number], zoom?: number): void {
    if (!this.map) return;
    this.map.setCenter(center);
    if (zoom !== undefined) this.map.setZoom(zoom);
  }

  public flyTo(center: [number, number], zoom?: number, pitch?: number, bearing?: number): void {
    if (!this.map) return;
    this.map.flyTo({
      center,
      zoom: zoom !== undefined ? zoom : this.map.getZoom(),
      pitch: pitch !== undefined ? pitch : this.map.getPitch(),
      bearing: bearing !== undefined ? bearing : this.map.getBearing(),
      duration: 2000,
      essential: true,
    });
  }

  public fitBounds(bounds: [[number, number], [number, number]], padding = 50): void {
    if (!this.map) return;
    this.map.fitBounds(bounds, { padding, duration: 1500 });
  }

  public setLayerVisibility(layerId: string, visible: boolean): void {
    if (!this.map || !this.map.isStyleLoaded()) return;
    if (this.map.getLayer(layerId)) {
      this.map.setLayoutProperty(layerId, 'visibility', visible ? 'visible' : 'none');
    }
  }

  public setStyle(styleUrl: string): void {
    if (!this.map) return;
    this.map.setStyle(styleUrl);
  }

  public onFeatureClick(callback: (event: MapFeatureClickEvent) => void): void {
    this.featureClickCallbacks.push(callback);
  }

  public onFeatureHover(callback: (event: MapFeatureClickEvent | null) => void): void {
    this.featureHoverCallbacks.push(callback);
  }

  public resize(): void {
    if (this.map) this.map.resize();
  }

  public destroy(): void {
    if (this.map) {
      this.map.remove();
      this.map = null;
    }
  }
}
