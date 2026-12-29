export interface Landform {
  id: string;
  name: string;
  category: 'Himalayan' | 'Peninsular' | 'Global' | 'Plateau & Desert';
  color?: string;
  type: 'Peak' | 'Mountain Range' | 'Plateau' | 'Desert';
  elevationMeters: number;
  elevationFeet: number;
  rangeName: string;
  locationName: string;
  location: { lat: number; lng: number };
  geologicalClassification: string; // e.g., 'Young Fold Mountain', 'Old Fold Mountain', 'Basalt Plateau', 'Arid Sand Desert'
  passes?: string[];
  glaciers?: string[];
  originRivers?: string[];
  keyFeatures: string[];
  bounds?: {
    southWest: [number, number];
    northEast: [number, number];
  };
  overview: string;
}

export const MOUNTAINS_DATA: Landform[] = [
  {
    id: 'peak_everest',
    name: 'Mount Everest (Sagarmatha / Chomolungma)',
    category: 'Global',
    type: 'Peak',
    elevationMeters: 8848.86,
    elevationFeet: 29031.7,
    rangeName: 'Mahalangur Himal, Himalayas',
    locationName: 'Solukhumbu District, Nepal / Tibet, China Border',
    location: { lat: 27.9881, lng: 86.925 },
    geologicalClassification: 'Young Fold Mountain (Tectonic Collision of Indian & Eurasian Plates)',
    passes: ['South Col (7,906m)', 'Lho La (6,006m)'],
    glaciers: ['Khumbu Glacier', 'Rongbuk Glacier', 'Kangshung Glacier'],
    originRivers: ['Kosi River tributaries', 'Arun River'],
    keyFeatures: [
      'Highest mountain peak on Earth above sea level',
      'First summited by Sir Edmund Hillary and Tenzing Norgay in 1953',
      'Rises approximately 40mm each year due to continental drift',
    ],
    bounds: { southWest: [86.7, 27.8], northEast: [87.1, 28.2] },
    overview: 'The roof of the world, Mount Everest stands as the pinnacle of the Himalayan mountain system on the Nepal-Tibet border.',
  },
  {
    id: 'peak_k2',
    name: 'K2 (Godwin-Austen)',
    category: 'Himalayan',
    color: '#38bdf8',
    type: 'Peak',
    elevationMeters: 8611,
    elevationFeet: 28251,
    rangeName: 'Karakoram Range',
    locationName: 'Gilgit-Baltistan / Taxkorgan, Xinjiang',
    location: { lat: 35.8808, lng: 76.5158 },
    geologicalClassification: 'Fold Mountain / Metamorphic & Igneous Batholith',
    passes: ['Karakoram Pass', 'Skang La'],
    glaciers: ['Baltoro Glacier', 'Godwin-Austen Glacier', 'K2 Glacier'],
    originRivers: ['Shyok River', 'Indus River tributaries'],
    keyFeatures: [
      'Second-highest mountain in the world',
      'Known as the Savage Mountain due to extreme technical climbing difficulty',
      'Lies in the heart of the heavily glaciated Karakoram region',
    ],
    bounds: { southWest: [76.2, 35.6], northEast: [76.8, 36.1] },
    overview: 'K2 is the ultimate mountaineering test, renowned for its steep pyramid geometry and fierce weather conditions.',
  },
  {
    id: 'peak_kangchenjunga',
    name: 'Kangchenjunga',
    category: 'Himalayan',
    type: 'Peak',
    elevationMeters: 8586,
    elevationFeet: 28169,
    rangeName: 'Eastern Himalayas',
    locationName: 'Sikkim, India / Taplejung, Nepal Border',
    location: { lat: 27.7025, lng: 88.1475 },
    geologicalClassification: 'Young Fold Mountain (Tethyan Sedimentary / Metamorphic)',
    passes: ['Goecha La (4,940m)', 'Kang La'],
    glaciers: ['Zemu Glacier (Sikkim)', 'Kangchenjunga Glacier', 'Yalung Glacier'],
    originRivers: ['Teesta River', 'Tamor River'],
    keyFeatures: [
      'Highest mountain peak in India and 3rd highest in the world',
      'Sacred peak protected under Sikkimese tradition',
      'Home to Zemu Glacier, source of the mighty Teesta River',
    ],
    bounds: { southWest: [87.9, 27.5], northEast: [88.4, 27.9] },
    overview: 'The majestic 5-peaked mountain of Sikkim, revered by locals and forming the eastern fortress of the Indian Himalayas.',
  },
  {
    id: 'peak_nandadevi',
    name: 'Nanda Devi',
    category: 'Himalayan',
    type: 'Peak',
    elevationMeters: 7816,
    elevationFeet: 25643,
    rangeName: 'Garhwal Himalayas',
    locationName: 'Chamoli District, Uttarakhand, India',
    location: { lat: 30.3753, lng: 79.9708 },
    geologicalClassification: 'Crystalline Metamorphic Complex',
    passes: ['Curzon Trail / Kuari Pass', 'Rishi Ganga Gorge'],
    glaciers: ['Nanda Devi Glacier', 'Uttari Rishi Glacier'],
    originRivers: ['Rishi Ganga', 'Dhauliganga', 'Alaknanda'],
    keyFeatures: [
      'Highest peak entirely located within India',
      'Surrounded by a ring of 6,000m peaks forming the Nanda Devi Sanctuary',
      'UNESCO World Heritage Biosphere Reserve',
    ],
    bounds: { southWest: [79.7, 30.2], northEast: [80.2, 30.6] },
    overview: 'A holy sanctuary surrounded by impenetrable mountain walls, Nanda Devi is one of the most protected wilderness realms in Asia.',
  },
  {
    id: 'peak_anamudi',
    name: 'Anamudi Peak',
    category: 'Peninsular',
    type: 'Peak',
    elevationMeters: 2695,
    elevationFeet: 8842,
    rangeName: 'Anaimalai Hills, Western Ghats (Sahyadri)',
    locationName: 'Eravikulam National Park, Idukki District, Kerala',
    location: { lat: 10.17, lng: 77.06 },
    geologicalClassification: 'Precambrian Fault-Block Charnockite Formation',
    passes: ['Rajamala Pass'],
    originRivers: ['Periyar River tributaries', 'Chaliyar', 'Pamba'],
    keyFeatures: [
      'Highest mountain peak in South India and Western Ghats',
      'Known as Everest of South India',
      'Habitat of the endangered Nilgiri Tahr and Neelakurinji flowers (blooms every 12 years)',
    ],
    bounds: { southWest: [76.8, 9.9], northEast: [77.3, 10.4] },
    overview: 'Rising above tea plantations in Kerala, Anamudi is the highest point in India south of the Himalayas.',
  },
  {
    id: 'peak_doddabetta',
    name: 'Doddabetta Peak',
    category: 'Peninsular',
    type: 'Peak',
    elevationMeters: 2637,
    elevationFeet: 8652,
    rangeName: 'Nilgiri Hills, Western Ghats',
    locationName: 'Udhagamandalam (Ooty), Nilgiris District, Tamil Nadu',
    location: { lat: 11.4, lng: 76.7333 },
    geologicalClassification: 'Precambrian Charnockite Granite Plateau',
    originRivers: ['Bhavani River tributaries', 'Kaveri tributaries'],
    keyFeatures: [
      'Second-highest peak in South India',
      'Famous telescope house observatory offering panoramic views of Nilgiri shola forests',
      'Surrounded by dense Shola forest ecosystems',
    ],
    bounds: { southWest: [76.5, 11.2], northEast: [77.0, 11.6] },
    overview: 'The highest summit in the blue Nilgiri Hills, commanding sweeping vistas over Tamil Nadu and Karnataka.',
  },
  {
    id: 'peak_mullayanagiri',
    name: 'Mullayanagiri Peak',
    category: 'Peninsular',
    type: 'Peak',
    elevationMeters: 1930,
    elevationFeet: 6332,
    rangeName: 'Chandra Drona Hill Range, Western Ghats',
    locationName: 'Chikkamagaluru District, Karnataka, India',
    location: { lat: 13.391, lng: 75.721 },
    geologicalClassification: 'Archean Dharwar Crystalline Schist',
    originRivers: ['Bhadra River tributaries', 'Tungabhadra'],
    keyFeatures: [
      'Highest peak in Karnataka state',
      'Famous pilgrimage temple dedicated to Saint Mullappa Swamy at the summit',
      'Premier coffee-producing hill estate district in India',
    ],
    bounds: { southWest: [75.5, 13.2], northEast: [76.0, 13.6] },
    overview: 'Standing tall over Karnataka’s coffee capital Chikkamagaluru, Mullayanagiri is celebrated for mist-clad trekking trails.',
  },
  {
    id: 'peak_kalsubai',
    name: 'Kalsubai Peak',
    category: 'Peninsular',
    type: 'Peak',
    elevationMeters: 1646,
    elevationFeet: 5400,
    rangeName: 'Sahyadri Range (Western Ghats)',
    locationName: 'Kalsubai Harishchandragad Sanctuary, Ahmednagar, Maharashtra',
    location: { lat: 19.6, lng: 73.7 },
    geologicalClassification: 'Deccan Traps Layered Basaltic Lava Plateau',
    originRivers: ['Pravara River (Godavari tributary)'],
    keyFeatures: [
      'Highest mountain peak in Maharashtra state (Everest of Maharashtra)',
      'Kalsubai Devi temple at the summit with steel ladders for trekkers',
      'Overlooks Bhandardara Dam reservoir and Igatpuri hill passes',
    ],
    bounds: { southWest: [73.4, 19.4], northEast: [74.0, 19.8] },
    overview: 'The crowning summit of Maharashtra’s Sahyadri mountain range, attracting thousands of monsoon trekkers every year.',
  },
  {
    id: 'peak_gurushikhar',
    name: 'Guru Shikhar',
    category: 'Peninsular',
    type: 'Peak',
    elevationMeters: 1722,
    elevationFeet: 5650,
    rangeName: 'Aravalli Range',
    locationName: 'Mount Abu, Sirohi District, Rajasthan, India',
    location: { lat: 24.65, lng: 72.78 },
    geologicalClassification: 'Proterozoic Folded Granite-Gneiss (Oldest Mountain Range in India)',
    passes: ['Abu Road Pass'],
    originRivers: ['Banas River tributaries', 'Luni River tributaries'],
    keyFeatures: [
      'Highest peak in the ancient Aravalli Range and Rajasthan',
      'Home to Dattatreya Temple and Mount Abu Infrared Observatory',
      'Aravallis are among the oldest fold mountain systems in the world (3.2 billion years old)',
    ],
    bounds: { southWest: [72.5, 24.4], northEast: [73.0, 24.8] },
    overview: 'Rising sharply above the Thar Desert, Guru Shikhar is the highest point of the world’s oldest folded mountain belt.',
  },
  {
    id: 'landform_deccan',
    name: 'Deccan Plateau',
    category: 'Plateau & Desert',
    type: 'Plateau',
    elevationMeters: 600,
    elevationFeet: 1968,
    rangeName: 'Deccan Traps',
    locationName: 'Southern & Central India (Maharashtra, Karnataka, Telangana, AP)',
    location: { lat: 17.0, lng: 77.0 },
    geologicalClassification: 'Fissure Eruption Flood Basalt Lava Plateau (66 Million Years Old)',
    originRivers: ['Godavari', 'Krishna', 'Kaveri', 'Mahanadi'],
    keyFeatures: [
      'Massive triangular volcanic plateau covering 500,000 sq km',
      'Formed by volcanic mantle plume eruptions at Cretaceous-Paleogene boundary',
      'Rich in black cotton soil (Regur soil) ideal for agriculture',
    ],
    bounds: { southWest: [73.0, 12.0], northEast: [81.0, 22.0] },
    overview: 'The vast volcanic tableland of Peninsular India, tilted gently from the Western Ghats towards the Bay of Bengal.',
  },
  {
    id: 'landform_thar',
    name: 'Thar Desert (Great Indian Desert)',
    category: 'Plateau & Desert',
    type: 'Desert',
    elevationMeters: 150,
    elevationFeet: 492,
    rangeName: 'Subtropical Arid Desert Zone',
    locationName: 'North-Western India (Rajasthan) & Eastern Pakistan',
    location: { lat: 27.0, lng: 71.0 },
    geologicalClassification: 'Quaternary Aeolian Sand Dunes & Saline Playas',
    originRivers: ['Luni River (Ephemerally drains into Rann of Kutch)'],
    keyFeatures: [
      '7th largest desert in the world and 9th largest subtropical desert',
      'Most densely populated desert in the world (83 people per sq km)',
      'Famous for Jaisalmer Fort, Sam Sand Dunes, and Desert National Park',
    ],
    bounds: { southWest: [69.0, 24.0], northEast: [74.0, 30.0] },
    overview: 'A vibrant arid wilderness of shifting sand dunes, camel caravans, and colorful desert heritage across Rajasthan.',
  },
];

export function getLandformById(id: string): Landform | undefined {
  return MOUNTAINS_DATA.find((m) => m.id === id);
}

export function getLandformsByCategory(category: string): Landform[] {
  if (category === 'All') return MOUNTAINS_DATA;
  return MOUNTAINS_DATA.filter((m) => m.category.toLowerCase() === category.toLowerCase());
}
