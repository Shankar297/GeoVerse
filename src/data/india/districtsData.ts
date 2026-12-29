import { District } from '../../types/geography';

export interface DistrictExtended extends District {
  stateName: string;
  overview: string;
  geographyType: string;
  bounds: {
    southWest: [number, number];
    northEast: [number, number];
  };
}

export const DISTRICTS_DATA: DistrictExtended[] = [
  // MAHARASHTRA DISTRICTS
  {
    id: 'mh_nashik',
    stateId: 'MH',
    stateName: 'Maharashtra',
    name: 'Nashik',
    headquarters: 'Nashik',
    areaSqKm: 15530,
    population: 6107187,
    location: { lat: 19.9975, lng: 73.7898 },
    bounds: { southWest: [73.2, 19.5], northEast: [74.9, 20.9] },
    majorCities: ['Nashik', 'Malegaon', 'Sinnar', 'Igatpuri', 'Niphad', 'Yeola'],
    rivers: ['Godavari (Originates at Trimbakeshwar)', 'Girna', 'Vaitarna', 'Darna'],
    landmarks: ['Trimbakeshwar Jyotirlinga Temple', 'Saptashrungi Devi Temple', 'Panchavati', 'Kalaram Temple', 'Sula Vineyards'],
    overview: 'Wine capital of India and holy pilgrimage city along the banks of sacred Godavari River where Kumbh Mela is hosted.',
    geographyType: 'Sahyadri Mountain Spurs & Godavari Basin Plateau',
  },
  {
    id: 'mh_pune',
    stateId: 'MH',
    stateName: 'Maharashtra',
    name: 'Pune',
    headquarters: 'Pune',
    areaSqKm: 15643,
    population: 9429408,
    location: { lat: 18.5204, lng: 73.8567 },
    bounds: { southWest: [73.3, 17.9], northEast: [75.2, 19.4] },
    majorCities: ['Pune', 'Pimpri-Chinchwad', 'Baramati', 'Lonavala', 'Junnar', 'Shirur'],
    rivers: ['Mula', 'Mutha', 'Bhima', 'Indrayani', 'Nira'],
    landmarks: ['Shaniwar Wada', 'Aga Khan Palace', 'Sinhagad Fort', 'Lonavala-Khandala Hill Station', 'Bhimashankar Jyotirlinga'],
    overview: 'Cultural and educational hub of Maharashtra, major IT & automobile manufacturing center situated on the Deccan Plateau.',
    geographyType: 'Western Ghats Slopes & Deccan Lava Plateau',
  },
  {
    id: 'mh_mumbai',
    stateId: 'MH',
    stateName: 'Maharashtra',
    name: 'Mumbai City & Suburban',
    headquarters: 'Mumbai',
    areaSqKm: 603,
    population: 12442373,
    location: { lat: 19.076, lng: 72.8777 },
    bounds: { southWest: [72.7, 18.8], northEast: [73.0, 19.3] },
    majorCities: ['Mumbai', 'Andheri', 'Bandra', 'Borivali', 'Colaba', 'Dadar'],
    rivers: ['Mithi River', 'Dahisar River', 'Poisar River'],
    landmarks: ['Gateway of India', 'Marine Drive', 'Elephanta Caves', 'CSMT (UNESCO)', 'Sanjay Gandhi National Park'],
    overview: 'Financial capital of India, island city on the Konkan coast along the Arabian Sea.',
    geographyType: 'Coastal Island Plain & Salsette Island Estuarine Delta',
  },
  {
    id: 'mh_nagpur',
    stateId: 'MH',
    stateName: 'Maharashtra',
    name: 'Nagpur',
    headquarters: 'Nagpur',
    areaSqKm: 9892,
    population: 4653570,
    location: { lat: 21.1458, lng: 79.0882 },
    bounds: { southWest: [78.2, 20.5], northEast: [79.7, 21.7] },
    majorCities: ['Nagpur', 'Kamptee', 'Umred', 'Ramtek', 'Katol'],
    rivers: ['Nag River', 'Kanhan River', 'Pench River', 'Wena River'],
    landmarks: ['Zero Mile Stone (Geographic Center of India)', 'Deekshabhoomi', 'Pench Tiger Reserve', 'Ramtek Fort Temple'],
    overview: 'Orange City of India and winter capital of Maharashtra, located at the geographical center of India.',
    geographyType: 'Vidarbha Plateau & Pench River Forest Basin',
  },

  // GUJARAT DISTRICTS
  {
    id: 'gj_ahmedabad',
    stateId: 'GJ',
    stateName: 'Gujarat',
    name: 'Ahmedabad',
    headquarters: 'Ahmedabad',
    areaSqKm: 8059,
    population: 7214225,
    location: { lat: 23.0225, lng: 72.5714 },
    bounds: { southWest: [71.8, 22.0], northEast: [73.1, 23.5] },
    majorCities: ['Ahmedabad', 'Sanand', 'Dholka', 'Viramgam'],
    rivers: ['Sabarmati River'],
    landmarks: ['Sabarmati Ashram', 'Adalaj Stepwell', 'Kankaria Lake', 'Heritage Walled City (UNESCO)'],
    overview: 'First UNESCO World Heritage City in India and major textile & industrial metropolis.',
    geographyType: 'Sabarmati Alluvial Plains',
  },
  {
    id: 'gj_kutch',
    stateId: 'GJ',
    stateName: 'Gujarat',
    name: 'Kutch',
    headquarters: 'Bhuj',
    areaSqKm: 45674,
    population: 2092371,
    location: { lat: 23.242, lng: 69.6669 },
    bounds: { southWest: [68.1, 22.7], northEast: [71.3, 24.7] },
    majorCities: ['Bhuj', 'Gandhidham', 'Mandvi', 'Anjar', 'Khavda'],
    rivers: ['Rukmavati', 'Luni (Terminates in Rann)'],
    landmarks: ['Great Rann of Kutch (White Salt Desert)', 'Dholavira (Harappan UNESCO Site)', 'Mandvi Beach Fort'],
    overview: 'Largest district in India by land area, famous for the mesmerizing White Salt Desert.',
    geographyType: 'Salt Marsh Desert & Gulf Coast Wetlands',
  },

  // KARNATAKA DISTRICTS
  {
    id: 'ka_bengaluru',
    stateId: 'KA',
    stateName: 'Karnataka',
    name: 'Bengaluru Urban',
    headquarters: 'Bengaluru',
    areaSqKm: 2196,
    population: 9621551,
    location: { lat: 12.9716, lng: 77.5946 },
    bounds: { southWest: [77.3, 12.7], northEast: [77.8, 13.2] },
    majorCities: ['Bengaluru', 'Yelahanka', 'Electronic City', 'Whitefield', 'Kengeri'],
    rivers: ['Arkavathi River', 'Vrishabhavathi'],
    landmarks: ['Bengaluru Palace', 'Lalbagh Botanical Garden', 'Cubbon Park', 'Vidhana Soudha'],
    overview: 'Silicon Valley of India, premier global IT and aerospace innovation hub on the Mysore Plateau.',
    geographyType: 'Deccan Plateau Tableland (900m Elevation)',
  },
  {
    id: 'ka_mysuru',
    stateId: 'KA',
    stateName: 'Karnataka',
    name: 'Mysuru',
    headquarters: 'Mysuru',
    areaSqKm: 6854,
    population: 3001127,
    location: { lat: 12.2958, lng: 76.6394 },
    bounds: { southWest: [75.9, 11.7], northEast: [77.2, 12.7] },
    majorCities: ['Mysuru', 'Nanjangud', 'Hunsur', 'T. Narsipur'],
    rivers: ['Kaveri River', 'Kabini River', 'Lakshmana Tirtha'],
    landmarks: ['Mysore Palace', 'Chamundi Hill', 'Brindavan Gardens', 'KRS Dam'],
    overview: 'Heritage city of palaces and silk, situated at the foothills of Chamundi Hills.',
    geographyType: 'Kaveri River Valley & Deccan Foothills',
  },

  // UTTAR PRADESH DISTRICTS
  {
    id: 'up_varanasi',
    stateId: 'UP',
    stateName: 'Uttar Pradesh',
    name: 'Varanasi',
    headquarters: 'Varanasi',
    areaSqKm: 1535,
    population: 3676841,
    location: { lat: 25.3176, lng: 82.9739 },
    bounds: { southWest: [82.6, 25.1], northEast: [83.3, 25.6] },
    majorCities: ['Varanasi', 'Ramnagar', 'Sarnath', 'Pindra'],
    rivers: ['Ganga River', 'Varuna River', 'Assi River'],
    landmarks: ['Kashi Vishwanath Temple', 'Dashashwamedh Ghat', 'Sarnath', 'BHU'],
    overview: 'One of the oldest continuously inhabited cities in world history, spiritual capital of India along the sacred Ganga.',
    geographyType: 'Middle Gangetic Alluvial Plain',
  },
];

export function getDistrictsByState(stateId: string): DistrictExtended[] {
  return DISTRICTS_DATA.filter((d) => d.stateId === stateId);
}

export function getDistrictById(id: string): DistrictExtended | undefined {
  return DISTRICTS_DATA.find((d) => d.id === id);
}
