export interface River {
  id: string;
  name: string;
  category: 'Himalayan' | 'Peninsular East' | 'Peninsular West' | 'Global';
  color: string;
  origin: string;
  originLocation: { lat: number; lng: number };
  labelLocation?: { lat: number; lng: number }; // Offset location to prevent label collisions
  outflow: string;
  outflowLocation: { lat: number; lng: number };
  lengthKm: number;
  basinAreaSqKm: number;
  dischargeM3s?: number;
  basinStatesOrCountries: string[];
  leftBankTributaries: string[];
  rightBankTributaries: string[];
  majorDams: string[];
  waterfalls?: string[];
  riparianCities: string[];
  courseCoordinates: [number, number][]; // [lng, lat] path
  bounds: {
    southWest: [number, number];
    northEast: [number, number];
  };
  overview: string;
}

export const RIVERS_DATA: River[] = [
  {
    id: 'river_ganga',
    name: 'Ganga River',
    category: 'Himalayan',
    color: '#3b82f6', // Ocean Royal Blue
    origin: 'Gaumukh, Gangotri Glacier (Uttarakhand, India)',
    originLocation: { lat: 30.9224, lng: 79.0809 },
    labelLocation: { lat: 30.70, lng: 80.20 }, // Offset east to prevent overlap with Yamuna
    outflow: 'Bay of Bengal (Sundarbans Delta, West Bengal / Bangladesh)',
    outflowLocation: { lat: 21.65, lng: 88.35 },
    lengthKm: 2525,
    basinAreaSqKm: 1086000,
    dischargeM3s: 16650,
    basinStatesOrCountries: ['Uttarakhand', 'Uttar Pradesh', 'Bihar', 'West Bengal', 'Jharkhand', 'Bangladesh'],
    leftBankTributaries: ['Ramganga', 'Gomti', 'Ghaghara', 'Gandak', 'Kosi', 'Mahananda'],
    rightBankTributaries: ['Yamuna', 'Son', 'Tons', 'Punpun'],
    majorDams: ['Tehri Dam (Bhagirathi)', 'Farakka Barrage'],
    waterfalls: ['Vasudhara Falls (Alaknanda)'],
    riparianCities: ['Rishikesh', 'Haridwar', 'Kanpur', 'Prayagraj', 'Varanasi', 'Patna', 'Bhagalpur', 'Kolkata'],
    bounds: { southWest: [77.5, 21.5], northEast: [89.0, 31.2] },
    courseCoordinates: [
      [79.08, 30.92],
      [78.30, 30.12],
      [78.16, 29.94],
      [78.10, 28.50],
      [80.33, 26.44],
      [81.84, 25.43],
      [83.00, 25.31],
      [85.13, 25.61],
      [87.00, 25.25],
      [88.35, 21.65],
    ],
    overview: 'The holiest and longest river originating in India, sustaining over 500 million people across the Gangetic Plains before merging into the world’s largest mangrove delta.',
  },
  {
    id: 'river_yamuna',
    name: 'Yamuna River',
    category: 'Himalayan',
    color: '#10b981', // Emerald Teal
    origin: 'Yamunotri Glacier, Champasar Glacier (Uttarakhand, India)',
    originLocation: { lat: 31.014, lng: 78.4599 },
    labelLocation: { lat: 31.30, lng: 77.20 }, // Offset west to prevent overlap with Ganga
    outflow: 'Confluence with Ganga at Triveni Sangam (Prayagraj, UP)',
    outflowLocation: { lat: 25.4358, lng: 81.8814 },
    lengthKm: 1376,
    basinAreaSqKm: 366223,
    dischargeM3s: 2950,
    basinStatesOrCountries: ['Uttarakhand', 'Himachal Pradesh', 'Haryana', 'Delhi', 'Uttar Pradesh'],
    leftBankTributaries: ['Hindon', 'Tons', 'Giri', 'Rishi Ganga'],
    rightBankTributaries: ['Chambal', 'Betwa', 'Ken', 'Sindh'],
    majorDams: ['Lakhwar Dam', 'Hathnikund Barrage'],
    riparianCities: ['Yamunanagar', 'Panipat', 'Delhi', 'Mathura', 'Agra', 'Etawah', 'Prayagraj'],
    bounds: { southWest: [76.8, 25.4], northEast: [78.5, 31.1] },
    courseCoordinates: [
      [78.46, 31.01],
      [77.70, 30.30],
      [77.20, 28.60],
      [77.67, 27.49],
      [78.00, 27.17],
      [79.00, 26.77],
      [81.88, 25.44],
    ],
    overview: 'The largest tributary of the Ganga River, flowing past the Taj Mahal in Agra and through the national capital New Delhi.',
  },
  {
    id: 'river_godavari',
    name: 'Godavari River',
    category: 'Peninsular East',
    color: '#f59e0b',
    origin: 'Trimbakeshwar, Sahyadri Mountains (Nashik, Maharashtra)',
    originLocation: { lat: 19.9324, lng: 73.5303 },
    labelLocation: { lat: 19.50, lng: 73.40 },
    outflow: 'Bay of Bengal (Rajahmundry, Andhra Pradesh)',
    outflowLocation: { lat: 16.98, lng: 81.78 },
    lengthKm: 1465,
    basinAreaSqKm: 312812,
    dischargeM3s: 3505,
    basinStatesOrCountries: ['Maharashtra', 'Telangana', 'Andhra Pradesh', 'Chhattisgarh', 'Odisha', 'Karnataka'],
    leftBankTributaries: ['Purna', 'Pranhita (Wainganga + Penganga)', 'Indravati', 'Sabari'],
    rightBankTributaries: ['Pravara', 'Manjira', 'Maner'],
    majorDams: ['Jayakwadi Dam (Paithan)', 'Polavaram Project', 'Sriram Sagar Project'],
    waterfalls: ['Chitrakote Falls (Indravati tributary)'],
    riparianCities: ['Nashik', 'Kopargaon', 'Paithan', 'Nanded', 'Nizamabad', 'Ramagundam', 'Rajahmundry'],
    bounds: { southWest: [73.5, 16.5], northEast: [82.2, 21.8] },
    courseCoordinates: [
      [73.53, 19.93],
      [74.75, 19.88],
      [75.38, 19.48],
      [77.31, 19.15],
      [78.34, 18.80],
      [79.50, 18.70],
      [80.60, 17.50],
      [81.78, 16.98],
    ],
    overview: 'Known as Dakshin Ganga (Ganga of the South), it is the second-longest river in India, flowing eastwards across the Deccan Plateau.',
  },
  {
    id: 'river_krishna',
    name: 'Krishna River',
    category: 'Peninsular East',
    color: '#8b5cf6',
    origin: 'Mahabaleshwar, Western Ghats (Satara district, Maharashtra)',
    originLocation: { lat: 17.9237, lng: 73.6586 },
    labelLocation: { lat: 17.40, lng: 73.50 },
    outflow: 'Bay of Bengal (Hamsaladeevi, Andhra Pradesh)',
    outflowLocation: { lat: 15.78, lng: 80.93 },
    lengthKm: 1400,
    basinAreaSqKm: 258948,
    dischargeM3s: 2213,
    basinStatesOrCountries: ['Maharashtra', 'Karnataka', 'Telangana', 'Andhra Pradesh'],
    leftBankTributaries: ['Bhima', 'Dindi', 'Musi', 'Paleru', 'Munneru'],
    rightBankTributaries: ['Koyna', 'Venna', 'Panchganga', 'Ghataprabha', 'Malaprabha', 'Tungabhadra'],
    majorDams: ['Almatti Dam', 'Basava Sagar Dam', 'Srisailam Dam', 'Nagarjuna Sagar Dam', 'Prakasam Barrage'],
    waterfalls: ['Gokak Falls (Ghataprabha)', 'Ethipothala Falls'],
    riparianCities: ['Karad', 'Sangli', 'Bagalkot', 'Raichur', 'Srisailam', 'Vijayawada'],
    bounds: { southWest: [73.6, 15.5], northEast: [81.0, 19.2] },
    courseCoordinates: [
      [73.66, 17.92],
      [74.58, 16.85],
      [75.70, 16.30],
      [77.30, 16.00],
      [78.88, 16.08],
      [79.30, 16.50],
      [80.64, 16.51],
      [80.93, 15.78],
    ],
    overview: 'The fourth-longest river in India, renowned for major hydro-electric reservoirs like Nagarjuna Sagar and Srisailam.',
  },
  {
    id: 'river_narmada',
    name: 'Narmada River',
    category: 'Peninsular West',
    color: '#f43f5e',
    origin: 'Amarkantak Plateau, Anuppur District (Madhya Pradesh)',
    originLocation: { lat: 22.6728, lng: 81.7544 },
    labelLocation: { lat: 23.10, lng: 81.60 },
    outflow: 'Arabian Sea (Gulf of Khambhat, Bharuch, Gujarat)',
    outflowLocation: { lat: 21.65, lng: 72.55 },
    lengthKm: 1312,
    basinAreaSqKm: 98796,
    dischargeM3s: 1447,
    basinStatesOrCountries: ['Madhya Pradesh', 'Gujarat', 'Maharashtra'],
    leftBankTributaries: ['Burhner', 'Banjar', 'Sher', 'Shakkar', 'Tawa', 'Chhota Tawa', 'Kundi'],
    rightBankTributaries: ['Hiran', 'Tendoni', 'Choral', 'Kolar', 'Man', 'Uri'],
    majorDams: ['Sardar Sarovar Dam (Gujarat)', 'Indira Sagar Dam (MP)', 'Omkareshwar Dam', 'Bargi Dam'],
    waterfalls: ['Dhuandhar Falls (Marble Rocks, Jabalpur)', 'Kapildhara Falls'],
    riparianCities: ['Jabalpur', 'Hoshangabad (Narmadapuram)', 'Mandla', 'Omkareshwar', 'Maheshwar', 'Bharuch'],
    bounds: { southWest: [72.5, 21.4], northEast: [81.8, 23.2] },
    courseCoordinates: [
      [81.75, 22.67],
      [79.95, 23.16],
      [77.72, 22.75],
      [76.15, 22.25],
      [74.75, 22.00],
      [73.50, 21.80],
      [72.55, 21.65],
    ],
    overview: 'The largest west-flowing river in India, carving a scenic rift valley between the Vindhya and Satpura mountain ranges.',
  },
  {
    id: 'river_tapi',
    name: 'Tapi (Tapti) River',
    category: 'Peninsular West',
    color: '#06b6d4',
    origin: 'Multai, Satpura Range (Betul District, Madhya Pradesh)',
    originLocation: { lat: 21.78, lng: 78.25 },
    labelLocation: { lat: 21.20, lng: 77.80 },
    outflow: 'Arabian Sea (Gulf of Khambhat, Surat, Gujarat)',
    outflowLocation: { lat: 21.15, lng: 72.70 },
    lengthKm: 724,
    basinAreaSqKm: 65145,
    dischargeM3s: 489,
    basinStatesOrCountries: ['Madhya Pradesh', 'Maharashtra', 'Gujarat'],
    leftBankTributaries: ['Purna', 'Veer', 'Girna', 'Bori', 'Panjhra'],
    rightBankTributaries: ['Vaki', 'Gomi', 'Arunavati'],
    majorDams: ['Ukai Dam (Vallabh Sagar)', 'Hathnur Dam'],
    riparianCities: ['Multai', 'Burhanpur', 'Bhusawal', 'Jalgaon', 'Surat'],
    bounds: { southWest: [72.6, 20.8], northEast: [78.3, 22.0] },
    courseCoordinates: [
      [78.25, 21.78],
      [76.23, 21.31],
      [75.78, 21.04],
      [73.50, 21.20],
      [72.70, 21.15],
    ],
    overview: 'A major west-flowing river running parallel to Narmada through the historic silk-trading city of Surat.',
  },
  {
    id: 'river_kaveri',
    name: 'Kaveri (Cauvery) River',
    category: 'Peninsular East',
    color: '#84cc16',
    origin: 'Talakaveri, Brahmagiri Hills (Kodagu District, Karnataka)',
    originLocation: { lat: 12.3857, lng: 75.4883 },
    labelLocation: { lat: 11.90, lng: 75.40 },
    outflow: 'Bay of Bengal (Poompuhar, Mayiladuthurai, Tamil Nadu)',
    outflowLocation: { lat: 11.14, lng: 79.85 },
    lengthKm: 805,
    basinAreaSqKm: 81155,
    dischargeM3s: 677,
    basinStatesOrCountries: ['Karnataka', 'Tamil Nadu', 'Kerala', 'Puducherry'],
    leftBankTributaries: ['Harangi', 'Hemavati', 'Shimsha', 'Arkavathi'],
    rightBankTributaries: ['Lakshmana Tirtha', 'Kabini', 'Bhavani', 'Noyyal', 'Amaravati'],
    majorDams: ['Krishna Raja Sagara (KRS) Dam', 'Mettur Dam (Stanley Reservoir)', 'Upper Anicut'],
    waterfalls: ['Shivanasamudra Falls', 'Hogenakkal Falls'],
    riparianCities: ['Kushalnagar', 'Srirangapatna', 'Mysuru', 'Erode', 'Tiruchirappalli', 'Thanjavur'],
    bounds: { southWest: [75.4, 10.8], northEast: [79.9, 13.1] },
    courseCoordinates: [
      [75.49, 12.39],
      [76.60, 12.43],
      [77.17, 12.28],
      [77.78, 12.18],
      [77.80, 11.80],
      [78.69, 10.83],
      [79.85, 11.14],
    ],
    overview: 'The lifeline of southern agriculture, revered as Dakshina Ganga and celebrated for the majestic Shivanasamudra Falls.',
  },
  {
    id: 'river_amazon',
    name: 'Amazon River',
    category: 'Global',
    color: '#059669',
    origin: 'Nevado Mismi Glacier (Arequipa Region, Peru)',
    originLocation: { lat: -15.52, lng: -71.70 },
    labelLocation: { lat: -15.52, lng: -71.70 },
    outflow: 'Atlantic Ocean (Amapá / Pará, Brazil)',
    outflowLocation: { lat: 0.16, lng: -49.00 },
    lengthKm: 6400,
    basinAreaSqKm: 7000000,
    dischargeM3s: 209000,
    basinStatesOrCountries: ['Brazil', 'Peru', 'Colombia', 'Bolivia', 'Ecuador', 'Venezuela', 'Guyana'],
    leftBankTributaries: ['Río Negro', 'Japurá', 'Putumayo'],
    rightBankTributaries: ['Madeira', 'Purus', 'Tapajós', 'Xingu', 'Ucayali'],
    majorDams: ['Belo Monte Dam (Xingu tributary)'],
    riparianCities: ['Iquitos (Peru)', 'Leticia (Colombia)', 'Manaus (Brazil)', 'Santarém', 'Macapá'],
    bounds: { southWest: [-73.0, -16.0], northEast: [-48.0, 4.0] },
    courseCoordinates: [
      [-71.70, -15.52],
      [-73.25, -3.75],
      [-60.02, -3.10],
      [-54.70, -2.44],
      [-49.00, 0.16],
    ],
    overview: 'The largest river in the world by water discharge volume, holding 20% of Earth’s total river flow into oceans.',
  },
];

export function getRiverById(id: string): River | undefined {
  return RIVERS_DATA.find((r) => r.id === id);
}

export function getRiversByCategory(category: string): River[] {
  if (category === 'All') return RIVERS_DATA;
  return RIVERS_DATA.filter((r) => r.category.toLowerCase() === category.toLowerCase());
}
