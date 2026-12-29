export type GeoCategory = 'country' | 'state' | 'district' | 'river' | 'mountain' | 'city' | 'lake' | 'ocean';

export interface GeographicLocation {
  lat: number;
  lng: number;
  elevation?: number;
}

export interface BoundingBox {
  southWest: [number, number];
  northEast: [number, number];
}

export interface Country {
  id: string;
  name: string;
  code: string;
  capital: string;
  continent: string;
  population: number;
  areaSqKm: number;
  languages: string[];
  currencies: string[];
  location: GeographicLocation;
  bounds?: BoundingBox;
  neighborIds?: string[];
  majorFeatures?: string[];
  flagEmoji?: string;
}

export interface State {
  id: string;
  countryId: string;
  name: string;
  code: string;
  type: 'State' | 'UnionTerritory';
  capital: string;
  largestCity: string;
  areaSqKm: number;
  population: number;
  languages: string[];
  location: GeographicLocation;
  neighborStateIds?: string[];
  neighborCountries?: string[];
  rivers?: string[];
  mountains?: string[];
  districtCount: number;
}

export interface District {
  id: string;
  stateId: string;
  name: string;
  headquarters: string;
  areaSqKm: number;
  population: number;
  location: GeographicLocation;
  majorCities?: string[];
  rivers?: string[];
  landmarks?: string[];
}

export interface River {
  id: string;
  name: string;
  aliases?: string[];
  sourceName: string;
  sourceLocation: GeographicLocation;
  mouthName: string;
  mouthLocation: GeographicLocation;
  lengthKm: number;
  basinSqKm?: number;
  statesCrossed: string[];
  countriesCrossed: string[];
  tributaries: string[];
  majorCities: string[];
  dams?: string[];
  overview: string;
}

export interface MountainRange {
  id: string;
  name: string;
  highestPeak: string;
  maxElevationMeters: number;
  lengthKm: number;
  countries: string[];
  states?: string[];
  location: GeographicLocation;
  overview: string;
  majorPeaks: { name: string; elevationMeters: number; location: GeographicLocation }[];
}

export interface GeographicSearchItem {
  id: string;
  name: string;
  category: GeoCategory;
  subtitle: string;
  location: GeographicLocation;
  route: string;
}
