export const env = {
  appName: import.meta.env.VITE_APP_TITLE || 'GeoVerse',
  appVersion: import.meta.env.VITE_APP_VERSION || '0.1.0',
  mapboxToken: import.meta.env.VITE_MAPBOX_TOKEN || '',
  cesiumToken: import.meta.env.VITE_CESIUM_TOKEN || '',
  isDev: import.meta.env.DEV,
};
