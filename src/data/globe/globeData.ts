export interface GlobePreset {
  id: string;
  name: string;
  lat: number;
  lng: number;
  altitude: number;
}

export interface GlobeCountryItem {
  id: string;
  name: string;
  flag: string;
  capital: string;
  continent: string;
  lat: number;
  lng: number;
  isIndianState?: boolean;
}

export const GLOBE_PRESETS: GlobePreset[] = [
  { id: 'india', name: '🇮🇳 India', lat: 20.5937, lng: 78.9629, altitude: 4500000 },
  { id: 'everest', name: '🏔️ Mt. Everest', lat: 27.9881, lng: 86.925, altitude: 1200000 },
  { id: 'k2', name: '🏔️ K2 Peak', lat: 35.8808, lng: 76.5158, altitude: 1200000 },
  { id: 'amazon', name: '🌊 Amazon River', lat: -3.4653, lng: -62.2159, altitude: 5000000 },
  { id: 'equator', name: '🌐 Global Equator', lat: 0.0, lng: 20.0, altitude: 12000000 },
];

export const GLOBE_COUNTRIES: GlobeCountryItem[] = [
  { id: 'IND', name: 'India', flag: '🇮🇳', capital: 'New Delhi', continent: 'Asia', lat: 20.5937, lng: 78.9629 },
  { id: 'USA', name: 'United States', flag: '🇺🇸', capital: 'Washington, D.C.', continent: 'North America', lat: 37.0902, lng: -95.7129 },
  { id: 'CHN', name: 'China', flag: '🇨🇳', capital: 'Beijing', continent: 'Asia', lat: 35.8617, lng: 104.1954 },
  { id: 'JPN', name: 'Japan', flag: '🇯🇵', capital: 'Tokyo', continent: 'Asia', lat: 36.2048, lng: 138.2529 },
  { id: 'DEU', name: 'Germany', flag: '🇩🇪', capital: 'Berlin', continent: 'Europe', lat: 51.1657, lng: 10.4515 },
  { id: 'GBR', name: 'United Kingdom', flag: '🇬🇧', capital: 'London', continent: 'Europe', lat: 55.3781, lng: -3.436 },
  { id: 'FRA', name: 'France', flag: '🇫🇷', capital: 'Paris', continent: 'Europe', lat: 46.2276, lng: 2.2137 },
  { id: 'BRA', name: 'Brazil', flag: '🇧🇷', capital: 'Brasília', continent: 'South America', lat: -14.235, lng: -51.9253 },
  { id: 'AUS', name: 'Australia', flag: '🇦🇺', capital: 'Canberra', continent: 'Oceania', lat: -25.2744, lng: 133.7751 },
  { id: 'EGY', name: 'Egypt', flag: '🇪🇬', capital: 'Cairo', continent: 'Africa', lat: 26.8206, lng: 30.8025 },
  { id: 'RUS', name: 'Russia', flag: '🇷🇺', capital: 'Moscow', continent: 'Europe/Asia', lat: 61.524, lng: 105.3188 },
  { id: 'ZAF', name: 'South Africa', flag: '🇿🇦', capital: 'Pretoria', continent: 'Africa', lat: -30.5595, lng: 22.9375 },
  { id: 'CAN', name: 'Canada', flag: '🇨🇦', capital: 'Ottawa', continent: 'North America', lat: 56.1304, lng: -106.3468 },

  // Indian States & UTs (Appears when zoomed into India)
  { id: 'state_mh', name: 'Maharashtra State', flag: '🇮🇳', capital: 'Mumbai', continent: 'India', lat: 19.7515, lng: 75.7139, isIndianState: true },
  { id: 'state_gj', name: 'Gujarat State', flag: '🇮🇳', capital: 'Gandhinagar', continent: 'India', lat: 22.2587, lng: 71.1924, isIndianState: true },
  { id: 'state_ka', name: 'Karnataka State', flag: '🇮🇳', capital: 'Bengaluru', continent: 'India', lat: 15.3173, lng: 75.7139, isIndianState: true },
  { id: 'state_tn', name: 'Tamil Nadu State', flag: '🇮🇳', capital: 'Chennai', continent: 'India', lat: 11.1271, lng: 78.6569, isIndianState: true },
  { id: 'state_kl', name: 'Kerala State', flag: '🇮🇳', capital: 'Thiruvananthapuram', continent: 'India', lat: 10.8505, lng: 76.2711, isIndianState: true },
  { id: 'state_rj', name: 'Rajasthan State', flag: '🇮🇳', capital: 'Jaipur', continent: 'India', lat: 27.0238, lng: 74.2179, isIndianState: true },
  { id: 'state_up', name: 'Uttar Pradesh State', flag: '🇮🇳', capital: 'Lucknow', continent: 'India', lat: 26.8467, lng: 80.9462, isIndianState: true },
  { id: 'state_wb', name: 'West Bengal State', flag: '🇮🇳', capital: 'Kolkata', continent: 'India', lat: 22.9868, lng: 87.855, isIndianState: true },
  { id: 'state_dl', name: 'Delhi NCR', flag: '🇮🇳', capital: 'New Delhi', continent: 'India', lat: 28.7041, lng: 77.1025, isIndianState: true },
  { id: 'state_sk', name: 'Sikkim State', flag: '🇮🇳', capital: 'Gangtok', continent: 'India', lat: 27.533, lng: 88.5122, isIndianState: true },
];
