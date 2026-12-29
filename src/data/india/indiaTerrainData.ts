import { CameraPreset } from '../../stores/indiaTerrainStore';

export interface IndiaPeak3D {
  id: string;
  name: string;
  rangeName: string;
  stateName: string;
  elevationMeters: number;
  lat: number;
  lng: number;
  geologyType: string;
  fact: string;
}

export const INDIA_TERRAIN_PRESETS: CameraPreset[] = [
  {
    id: 'full_subcontinent',
    name: '🇮🇳 Full India Subcontinent',
    targetLat: 20.5937,
    targetLng: 78.9629,
    pitchAngle: 45,
    zoomDistance: 14,
  },
  {
    id: 'himalaya_wall',
    name: '🏔️ Great Himalayan Wall',
    targetLat: 29.5,
    targetLng: 83.5,
    pitchAngle: 60,
    zoomDistance: 9.5,
  },
  {
    id: 'western_ghats',
    name: '🌿 Western Ghats Escarpment',
    targetLat: 13.5,
    targetLng: 75.2,
    pitchAngle: 55,
    zoomDistance: 9.0,
  },
  {
    id: 'deccan_plateau',
    name: '🏛️ Deccan Traps Plateau',
    targetLat: 18.5,
    targetLng: 76.5,
    pitchAngle: 40,
    zoomDistance: 11,
  },
  {
    id: 'gangetic_plain',
    name: '🌾 Northern Plains & Delta',
    targetLat: 25.5,
    targetLng: 84.5,
    pitchAngle: 35,
    zoomDistance: 10,
  },
];

export const INDIA_PEAKS_3D: IndiaPeak3D[] = [
  {
    id: 'everest',
    name: 'Mount Everest',
    rangeName: 'Mahalangur Himalaya',
    stateName: 'Nepal / India Frontier',
    elevationMeters: 8848,
    lat: 27.9881,
    lng: 86.925,
    geologyType: 'Tectonic Collision Fold Mountain',
    fact: 'Highest peak on Earth, rising ~4mm every year due to Indo-Eurasian tectonic plate collision.',
  },
  {
    id: 'k2',
    name: 'K2 Peak (Godwin-Austen)',
    rangeName: 'Karakoram Range',
    stateName: 'Ladakh / Gilgit-Baltistan',
    elevationMeters: 8611,
    lat: 35.8808,
    lng: 76.5158,
    geologyType: 'Granite & Metamorphic Gneiss',
    fact: 'Second highest peak in the world, renowned for steep ice walls and savage climbing routes.',
  },
  {
    id: 'kanchenjunga',
    name: 'Kanchenjunga',
    rangeName: 'Eastern Himalayas',
    stateName: 'Sikkim',
    elevationMeters: 8586,
    lat: 27.7025,
    lng: 88.1475,
    geologyType: 'High-Grade Gneissic Massif',
    fact: 'Highest peak lying within India proper. Sacred mountain worshipped by Sikkim people.',
  },
  {
    id: 'nanda_devi',
    name: 'Nanda Devi',
    rangeName: 'Garhwal Himalayas',
    stateName: 'Uttarakhand',
    elevationMeters: 7816,
    lat: 30.3753,
    lng: 79.9708,
    geologyType: 'Crystalline Himalayan Thrust',
    fact: 'Second highest peak in India, surrounded by a ring of glaciers forming Nanda Devi Sanctuary.',
  },
  {
    id: 'anamudi',
    name: 'Anamudi Peak',
    rangeName: 'Anaimalai Hills (Western Ghats)',
    stateName: 'Kerala',
    elevationMeters: 2695,
    lat: 10.17,
    lng: 77.06,
    geologyType: 'Precambrian Metamorphic Complex',
    fact: 'Highest point in South India ("Everest of South India") surrounded by Nilgiri Tahr habitat.',
  },
  {
    id: 'doddabetta',
    name: 'Doddabetta Peak',
    rangeName: 'Nilgiri Hills',
    stateName: 'Tamil Nadu',
    elevationMeters: 2637,
    lat: 11.401,
    lng: 76.735,
    geologyType: 'Charnockite Massif Block',
    fact: 'Second highest peak in South India offering panoramic views of the Ooty plateau valley.',
  },
  {
    id: 'guru_shikhar',
    name: 'Guru Shikhar',
    rangeName: 'Aravalli Range',
    stateName: 'Rajasthan',
    elevationMeters: 1722,
    lat: 24.6475,
    lng: 72.7785,
    geologyType: 'Precambrian Folded Mountain',
    fact: 'Highest peak of the ancient Aravalli Range, one of the oldest geological mountain belts on Earth.',
  },
];
