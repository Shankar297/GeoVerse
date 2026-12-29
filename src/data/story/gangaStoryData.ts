export interface GangaStoryChapter {
  id: string;
  chapterNumber: number;
  title: string;
  subtitle: string;
  locationName: string;
  stateName: string;
  elevationMeters: number;
  distanceKm: number;
  lat: number;
  lng: number;
  zoom: number;
  pitch: number;
  bearing: number;
  narrativeText: string;
  narrationScript: string;
  hydroFact: string;
  culturalFact: string;
  imageBgUrl: string;
  checkpointQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const GANGA_STORY_CHAPTERS: GangaStoryChapter[] = [
  {
    id: 'chap_1_gaumukh',
    chapterNumber: 1,
    title: 'Glacial Origin — Gaumukh & Gangotri',
    subtitle: 'High Himalayan Birthplace of the Bhagirathi River',
    locationName: 'Gaumukh Glacier, Uttarkashi',
    stateName: 'Uttarakhand',
    elevationMeters: 4000,
    distanceKm: 0,
    lat: 30.9255,
    lng: 79.08,
    zoom: 12.5,
    pitch: 60,
    bearing: 45,
    narrativeText:
      'High in the Garhwal Himalayas of Uttarakhand, at an altitude of 4,000 meters, lies Gaumukh ("The Cow’s Mouth") — the terminus of the 30-km long Gangotri Glacier. Here, meltwaters gush forth from icy caverns to form the Bhagirathi River, the primary source stream of the Ganga.',
    narrationScript:
      'Welcome to Chapter 1. The journey of the Ganga begins high in the Himalayas at Gaumukh Glacier in Uttarakhand, at an elevation of 4,000 meters. Ice meltwaters form the Bhagirathi River. We now travel along the river down to Chapter 2, Devprayag.',
    hydroFact: 'The Gangotri Glacier is one of the largest in the Himalayas, covering ~143 sq km with over 27 cubic km of ice volume.',
    culturalFact: 'According to Hindu tradition, King Bhagiratha performed intense penance to bring the celestial river Ganga down to Earth.',
    imageBgUrl: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    checkpointQuestion: {
      question: 'Which glacier is the primary source of the Bhagirathi River in Uttarakhand?',
      options: ['Siachen Glacier', 'Gangotri Glacier', 'Pindari Glacier', 'Zemu Glacier'],
      correctIndex: 1,
      explanation: 'The Gangotri Glacier at Gaumukh is the primary glacial source of the Bhagirathi River.',
    },
  },
  {
    id: 'chap_2_devprayag',
    chapterNumber: 2,
    title: 'The Sacred Confluence — Devprayag',
    subtitle: 'Where Bhagirathi meets Alaknanda to become the Ganga',
    locationName: 'Devprayag Panch Prayag',
    stateName: 'Uttarakhand',
    elevationMeters: 1500,
    distanceKm: 205,
    lat: 30.1458,
    lng: 78.5986,
    zoom: 13.0,
    pitch: 55,
    bearing: -30,
    narrativeText:
      'Down in the deep mountain gorges of Tehri Garhwal, two powerful turbulent rivers collide at Devprayag. The emerald-turquoise Bhagirathi meets the roaring silt-laden Alaknanda. From this exact confluence downward, the united river is officially named the Ganga.',
    narrationScript:
      'Now at Chapter 2, Devprayag. After flowing 205 kilometers down the mountain gorges at 1,500 meters altitude, the Bhagirathi River merges with the Alaknanda River to officially form the Ganga. Now moving to Chapter 3, Haridwar.',
    hydroFact: 'Devprayag is the final of the "Panch Prayag" (Five Sacred Confluences) along the Alaknanda River network.',
    culturalFact: 'Learners can visually see the distinct turquoise and grey water colors merging together at the Sangam cliff point.',
    imageBgUrl: 'https://images.unsplash.com/photo-1600100397608-f010e423b961?auto=format&fit=crop&w=1200&q=80',
    checkpointQuestion: {
      question: 'The confluence of which two rivers forms the official Ganga at Devprayag?',
      options: ['Bhagirathi & Yamuna', 'Bhagirathi & Alaknanda', 'Mandakini & Alaknanda', 'Pindar & Alaknanda'],
      correctIndex: 1,
      explanation: 'At Devprayag, the Bhagirathi River merges with the Alaknanda River to officially form the Ganga.',
    },
  },
  {
    id: 'chap_3_haridwar',
    chapterNumber: 3,
    title: 'Gateway to the Plains — Rishikesh & Haridwar',
    subtitle: 'Emergence from the Shivalik Foothills onto Indo-Gangetic Plains',
    locationName: 'Haridwar & Rishikesh',
    stateName: 'Uttarakhand',
    elevationMeters: 300,
    distanceKm: 293,
    lat: 29.9457,
    lng: 78.1642,
    zoom: 12.0,
    pitch: 45,
    bearing: 15,
    narrativeText:
      'Passing through the yoga capital of Rishikesh, the Ganga breaches the final Shivalik mountain ridge at Haridwar ("Gateway to God"). Here, the river descends from rugged mountain terrain onto the vast, flat Indo-Gangetic Alluvial Plains.',
    narrationScript:
      'Now at Chapter 3, Haridwar and Rishikesh. Descending from the mountains to an elevation of 300 meters, the Ganga breaches the Shivalik hills and enters the fertile Indo-Gangetic plains. Now moving to Chapter 4, Prayagraj.',
    hydroFact: 'At Haridwar, the Upper Ganga Canal diverts a major portion of the river flow to irrigate over 3 million hectares of farmland.',
    culturalFact: 'Haridwar hosts the famous Ganga Aarti at Har Ki Pauri and the historic Kumbh Mela every 12 years.',
    imageBgUrl: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
    checkpointQuestion: {
      question: 'At which historic city does the Ganga River leave the mountains to enter the plains?',
      options: ['Varanasi', 'Haridwar', 'Devprayag', 'Patna'],
      correctIndex: 1,
      explanation: 'Haridwar marks the exact spot where the Ganga emerges from the Shivalik hills onto the Indo-Gangetic plains.',
    },
  },
  {
    id: 'chap_4_prayagraj',
    chapterNumber: 4,
    title: 'The Great Confluence — Prayagraj Triveni Sangam',
    subtitle: 'Meeting of Ganga, Yamuna & Mythical Saraswati Rivers',
    locationName: 'Triveni Sangam, Prayagraj',
    stateName: 'Uttar Pradesh',
    elevationMeters: 100,
    distanceKm: 1040,
    lat: 25.4358,
    lng: 81.8814,
    zoom: 12.8,
    pitch: 50,
    bearing: -10,
    narrativeText:
      'Flowing eastward across Uttar Pradesh, the Ganga reaches Prayagraj to form the Triveni Sangam — the holy convergence with its largest tributary, the Yamuna River, and the invisible subterranean Saraswati River.',
    narrationScript:
      'Now at Chapter 4, Prayagraj Triveni Sangam. After traveling 1,040 kilometers at 100 meters elevation across Uttar Pradesh, the Ganga merges with the Yamuna River, boosting river volume by 40 percent. Now moving to Chapter 5, Varanasi.',
    hydroFact: 'The Yamuna River contributes nearly 40.2% of the total water volume to the Ganga at Prayagraj.',
    culturalFact: 'Triveni Sangam hosts the Maha Kumbh Mela, the largest peaceful gathering of humanity on Earth.',
    imageBgUrl: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1200&q=80',
    checkpointQuestion: {
      question: 'Which major tributary contributes ~40% of Ganga’s flow at Prayagraj Triveni Sangam?',
      options: ['Ghaghara River', 'Yamuna River', 'Kosi River', 'Gandak River'],
      correctIndex: 1,
      explanation: 'The Yamuna River is the largest tributary of the Ganga, joining it at Prayagraj.',
    },
  },
  {
    id: 'chap_5_varanasi',
    chapterNumber: 5,
    title: 'Ancient City of Ghats — Varanasi',
    subtitle: 'Spiritual Center along the Crescent Curve of the Ganga',
    locationName: 'Varanasi (Kashi) Ghats',
    stateName: 'Uttar Pradesh',
    elevationMeters: 80,
    distanceKm: 1200,
    lat: 25.3176,
    lng: 83.01,
    zoom: 13.5,
    pitch: 45,
    bearing: 60,
    narrativeText:
      'Curving northward in a crescent bow shape, the Ganga cradles Varanasi (Kashi) — one of the oldest continuously inhabited cities in human history. Over 84 stone ghats line the west bank, where ancient rituals and boat processions unfold.',
    narrationScript:
      'Now at Chapter 5, Varanasi. At an elevation of 80 meters, the Ganga forms a sacred northward crescent curve cradling 84 ancient stone ghats. Now moving to Chapter 6, the Sundarbans Delta.',
    hydroFact: 'The northward crescent bend (Uttravahini) at Varanasi slows current velocity, creating natural riverfront sedimentation.',
    culturalFact: 'Mark Twain famously wrote: "Varanasi is older than history, older than tradition, older even than legend."',
    imageBgUrl: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
    checkpointQuestion: {
      question: 'What is unique about the geographical curvature of the Ganga River at Varanasi?',
      options: ['It forms a circular lake', 'It curves northward in a crescent shape', 'It splits into 10 branches', 'It flows underground'],
      correctIndex: 1,
      explanation: 'The Ganga curves in a northbound crescent shape (Uttravahini) along Varanasi’s stone ghats.',
    },
  },
  {
    id: 'chap_6_sundarbans',
    chapterNumber: 6,
    title: 'The Great Delta — Sundarbans & Bay of Bengal',
    subtitle: 'World’s Largest Mangrove Delta Ecosystem and Ocean Discharge',
    locationName: 'Sundarbans Delta & Bay of Bengal',
    stateName: 'West Bengal / Bangladesh',
    elevationMeters: 5,
    distanceKm: 2525,
    lat: 21.9497,
    lng: 89.1833,
    zoom: 10.5,
    pitch: 30,
    bearing: 0,
    narrativeText:
      'Near Farakka, the river bifurcates into the Hooghly (India) and the Padma (Bangladesh). Together with the Brahmaputra, they form the Sundarbans Delta — a UNESCO World Heritage site and home to the Royal Bengal Tiger, emptying 2,525 km of flow into the Bay of Bengal.',
    narrationScript:
      'Finally at Chapter 6, the Sundarbans Delta. After traveling 2,525 kilometers across northern India, the river forms the world’s largest mangrove delta and empties into the Bay of Bengal ocean. The journey of the Ganga is complete.',
    hydroFact: 'The Bengal Delta is the world’s largest river delta, discharging over 38,000 cubic meters of water per second into the ocean.',
    culturalFact: 'The Sundarbans mangroves act as a natural protective shield against severe tropical cyclones in the Bay of Bengal.',
    imageBgUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    checkpointQuestion: {
      question: 'What is the name of the world’s largest mangrove delta formed at the Ganga’s mouth?',
      options: ['Nile Delta', 'Sundarbans Delta', 'Mississippi Delta', 'Mekong Delta'],
      correctIndex: 1,
      explanation: 'The Sundarbans Delta at the mouth of the Ganga and Brahmaputra is the world’s largest mangrove ecosystem.',
    },
  },
];
