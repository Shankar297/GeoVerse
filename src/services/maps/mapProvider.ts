export interface MapProviderOptions {
  center: [number, number]; // [lng, lat]
  zoom: number;
  pitch?: number;
  bearing?: number;
  style?: string;
  interactive?: boolean;
}

export interface MapFeatureClickEvent {
  id: string;
  name: string;
  category: string;
  coordinates: [number, number];
  properties?: Record<string, unknown>;
}

export interface MapProvider {
  initialize(container: HTMLElement, options: MapProviderOptions): void;
  setCenter(center: [number, number], zoom?: number): void;
  flyTo(center: [number, number], zoom?: number, pitch?: number, bearing?: number): void;
  fitBounds(bounds: [[number, number], [number, number]], padding?: number): void;
  setLayerVisibility(layerId: string, visible: boolean): void;
  setStyle(styleUrl: string): void;
  setSelectedBoundary(geoJsonData: unknown | null, color?: string): void;
  onFeatureClick(callback: (event: MapFeatureClickEvent) => void): void;
  onFeatureHover(callback: (event: MapFeatureClickEvent | null) => void): void;
  resize(): void;
  destroy(): void;
}
