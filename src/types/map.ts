export type MapStyleMode = 'political' | 'physical' | 'satellite' | 'terrain' | 'dark';

export interface MapLayerConfig {
  id: string;
  name: string;
  visible: boolean;
  opacity: number;
}

export interface MapViewport {
  center: [number, number]; // [lng, lat]
  zoom: number;
  pitch: number;
  bearing: number;
}
