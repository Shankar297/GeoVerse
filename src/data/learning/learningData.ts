export interface LessonSlide {
  title: string;
  subtitle: string;
  content: string[];
  keyFact: string;
  badge: string;
}

export interface LearningLevel {
  id: string;
  levelNumber: number;
  title: string;
  description: string;
  category: string;
  estimatedMinutes: number;
  xpReward: number;
  slides: LessonSlide[];
  isLockedByDefault?: boolean;
}

export const LEARNING_LEVELS: LearningLevel[] = [
  {
    id: 'level_1_india_basics',
    levelNumber: 1,
    title: 'Level 1: India Geography Foundations',
    description: 'Master the geographical boundaries, physical extent, coastline, and neighboring nations of India.',
    category: 'India Geography',
    estimatedMinutes: 10,
    xpReward: 200,
    isLockedByDefault: false,
    slides: [
      {
        title: 'Geographical Extent & Location',
        subtitle: 'Seventh largest nation in the world',
        content: [
          'India is located entirely in the Northern and Eastern Hemispheres.',
          'Latitudinal extent: 8°4′ N to 37°6′ N (Mainland).',
          'Longitudinal extent: 68°7′ E to 97°25′ E.',
          'Total land frontier length: 15,200 km; Coastline length: 7,516.6 km.',
        ],
        keyFact: 'The Tropic of Cancer (23°30′ N) passes through 8 Indian states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram.',
        badge: 'Physical Extent',
      },
      {
        title: 'Land Neighbors & Maritime Borders',
        subtitle: 'Strategic crossroads of South Asia',
        content: [
          'India shares land borders with 7 countries: Pakistan, Afghanistan, China, Nepal, Bhutan, Bangladesh, and Myanmar.',
          'Bangladesh shares the longest land border with India (4,096.7 km).',
          'Maritime neighbors: Sri Lanka (separated by Palk Strait) and Maldives.',
        ],
        keyFact: 'The Durand Line demarcates the boundary with Afghanistan, while the Radcliffe Line separates India and Pakistan.',
        badge: 'Borders',
      },
    ],
  },
  {
    id: 'level_2_river_systems',
    levelNumber: 2,
    title: 'Level 2: Indian River Systems & Hydrology',
    description: 'Explore Himalayan snow-fed rivers vs Peninsular rain-fed river basins.',
    category: 'Hydrology',
    estimatedMinutes: 15,
    xpReward: 300,
    isLockedByDefault: false,
    slides: [
      {
        title: 'Himalayan Rivers vs Peninsular Rivers',
        subtitle: 'Perennial snowmelts vs Monsoonal flows',
        content: [
          'Himalayan rivers (Ganga, Indus, Brahmaputra) are perennial because they receive water from both rain and melting glaciers.',
          'Peninsular rivers (Godavari, Krishna, Kaveri, Narmada, Tapi) are seasonal, relying primarily on monsoonal rainfall.',
        ],
        keyFact: 'Godavari (1,465 km) is the longest Peninsular river, often called Dakshin Ganga.',
        badge: 'River Classification',
      },
      {
        title: 'Rift Valleys & West-Flowing Rivers',
        subtitle: 'Narmada and Tapi anomalous flow',
        content: [
          'Most Peninsular rivers flow east into the Bay of Bengal due to the eastward tilt of the Deccan Plateau.',
          'However, Narmada and Tapi flow west into the Arabian Sea because they flow through tectonic rift valleys created by crustal faulting.',
        ],
        keyFact: 'Narmada forms the famous Dhuandhar Falls at Marble Rocks near Jabalpur, MP.',
        badge: 'Rift Valleys',
      },
    ],
  },
  {
    id: 'level_3_mountains',
    levelNumber: 3,
    title: 'Level 3: Mountains, Ranges & Orography',
    description: 'Discover fold mountain collisions, Western Ghats biodiversity, and ancient Aravallis.',
    category: 'Orography',
    estimatedMinutes: 15,
    xpReward: 350,
    isLockedByDefault: false,
    slides: [
      {
        title: 'The Himalayan Mountain System',
        subtitle: 'Youngest fold mountains on Earth',
        content: [
          'The Himalayas formed 40-50 million years ago when the Indian tectonic plate collided into the Eurasian plate.',
          'Three parallel ranges: Himadri (Greater Himalayas), Himachal (Lesser Himalayas), and Shiwaliks (Outer Himalayas).',
        ],
        keyFact: 'Mount Everest (8,848.86m) and Kangchenjunga (8,586m) are part of the Himalayan fold system.',
        badge: 'Himalayas',
      },
      {
        title: 'Western Ghats (Sahyadri) & Peninsular Peaks',
        subtitle: 'UNESCO World Heritage Biodiversity Hotspot',
        content: [
          'The Western Ghats run parallel to India’s western coast for 1,600 km, acting as a major drainage divide.',
          'Anamudi (2,695m) in Kerala is the highest peak in South India.',
          'Kalsubai (1,646m) is the highest peak in Maharashtra.',
        ],
        keyFact: 'The Aravalli Range in Rajasthan is one of the oldest fold mountain ranges in the world (3.2 billion years old).',
        badge: 'Western Ghats',
      },
    ],
  },
  {
    id: 'level_4_states_ut',
    levelNumber: 4,
    title: 'Level 4: Indian States & Union Territories',
    description: 'Master regional geography across 28 States and 8 Union Territories.',
    category: 'Political Geography',
    estimatedMinutes: 12,
    xpReward: 400,
    isLockedByDefault: false,
    slides: [
      {
        title: 'Administrative Structure of India',
        subtitle: '28 States & 8 Union Territories',
        content: [
          'Rajasthan is the largest state by area; Goa is the smallest state.',
          'Uttar Pradesh has the highest population and borders the most states (8 states + Delhi).',
          'Union Territories are administered directly by the Central Government via Lieutenant Governors.',
        ],
        keyFact: 'Kutch district in Gujarat is the largest district in India by area (45,674 sq km).',
        badge: 'State Directory',
      },
    ],
  },
  {
    id: 'level_5_world_atlas',
    levelNumber: 5,
    title: 'Level 5: World Atlas & Physical Continents',
    description: 'Travel across 7 continents, global oceans, mountain chains, and extreme climates.',
    category: 'World Geography',
    estimatedMinutes: 20,
    xpReward: 500,
    isLockedByDefault: false,
    slides: [
      {
        title: 'Continents & Ocean Basins',
        subtitle: 'Global physical breakdown',
        content: [
          'Asia is the largest continent by area and population.',
          'Pacific Ocean is the largest and deepest ocean, covering 30% of Earth’s surface.',
          'The Andes in South America is the longest continental mountain range in the world (7,000 km).',
        ],
        keyFact: 'Amazon River carries more water than the world’s next 7 largest rivers combined.',
        badge: 'World Atlas',
      },
    ],
  },
];

export function getLevelById(id: string): LearningLevel | undefined {
  return LEARNING_LEVELS.find((l) => l.id === id);
}
