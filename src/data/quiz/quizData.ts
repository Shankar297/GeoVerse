import { Question, QuizCategory, QuizDifficulty } from '../../types/quiz';

export interface QuizMode {
  id: string;
  title: string;
  description: string;
  category: QuizCategory;
  difficulty: QuizDifficulty;
  questionCount: number;
  xpReward: number;
  iconName: string;
  badgeText: string;
}

export const QUIZ_MODES: QuizMode[] = [
  {
    id: 'quiz_india_capitals',
    title: 'India States & Capitals Challenge',
    description: 'Test your knowledge of Indian states, union territories, and administrative capitals.',
    category: 'capitals',
    difficulty: 'easy',
    questionCount: 5,
    xpReward: 150,
    iconName: 'Building2',
    badgeText: 'States & Capitals',
  },
  {
    id: 'quiz_rivers_hydrology',
    title: 'Indian River Basins & Hydrology',
    description: 'Identify origins, dams, tributaries, and outflow seas of major Indian rivers.',
    category: 'rivers',
    difficulty: 'medium',
    questionCount: 5,
    xpReward: 250,
    iconName: 'Waves',
    badgeText: 'Rivers & Dams',
  },
  {
    id: 'quiz_mountains_peaks',
    title: 'Peaks, Ranges & Orography',
    description: 'Master the heights of the Himalayas, Western Ghats, Aravallis, and global summits.',
    category: 'mountains',
    difficulty: 'medium',
    questionCount: 5,
    xpReward: 250,
    iconName: 'Mountain',
    badgeText: 'Peaks & Ranges',
  },
  {
    id: 'quiz_world_atlas',
    title: 'World Physical Geography & Continents',
    description: 'Explore global geography, world capitals, oceans, and extreme natural landforms.',
    category: 'world',
    difficulty: 'hard',
    questionCount: 5,
    xpReward: 350,
    iconName: 'Globe',
    badgeText: 'World Atlas',
  },
];

export const QUIZ_QUESTIONS: Question[] = [
  // INDIA STATES & CAPITALS
  {
    id: 'q_mh_capital',
    text: 'What is the executive and legislative capital of Maharashtra?',
    options: ['Pune', 'Mumbai', 'Nagpur', 'Nashik'],
    correctAnswer: 1, // Mumbai
    explanation: 'Mumbai is the official executive and legislative capital of Maharashtra, while Nagpur serves as the winter capital.',
    category: 'capitals',
    difficulty: 'easy',
    points: 30,
  },
  {
    id: 'q_mizoram_capital',
    text: 'What is the capital city of Mizoram?',
    options: ['Shillong', 'Imphal', 'Aizawl', 'Agartala'],
    correctAnswer: 2, // Aizawl
    explanation: 'Aizawl is the capital and largest city of Mizoram, located in North-East India.',
    category: 'capitals',
    difficulty: 'easy',
    points: 30,
  },
  {
    id: 'q_ut_count',
    text: 'How many Union Territories are currently in the Republic of India?',
    options: ['7', '8', '9', '10'],
    correctAnswer: 1, // 8
    explanation: 'India currently has 28 States and 8 Union Territories following the merger of Dadra & Nagar Haveli and Daman & Diu in 2020.',
    category: 'capitals',
    difficulty: 'easy',
    points: 30,
  },
  {
    id: 'q_gujarat_capital',
    text: 'What is the capital city of Gujarat state?',
    options: ['Ahmedabad', 'Surat', 'Gandhinagar', 'Vadodara'],
    correctAnswer: 2, // Gandhinagar
    explanation: 'Gandhinagar is the planned administrative capital of Gujarat, named after Mahatma Gandhi, whereas Ahmedabad is the largest city.',
    category: 'capitals',
    difficulty: 'easy',
    points: 30,
  },
  {
    id: 'q_largest_state',
    text: 'Which is the largest state in India by land area?',
    options: ['Madhya Pradesh', 'Maharashtra', 'Uttar Pradesh', 'Rajasthan'],
    correctAnswer: 3, // Rajasthan
    explanation: 'Rajasthan is the largest state in India by area, covering 342,239 sq km (approx 10.4% of total land area).',
    category: 'capitals',
    difficulty: 'easy',
    points: 30,
  },

  // RIVERS & HYDROLOGY
  {
    id: 'q_godavari_origin',
    text: 'Where does the Godavari River originate?',
    options: ['Mahabaleshwar', 'Gangotri Glacier', 'Trimbakeshwar (Nashik)', 'Amarkantak'],
    correctAnswer: 2, // Trimbakeshwar
    explanation: 'The Godavari River originates at Trimbakeshwar in Nashik district, Maharashtra, in the Brahmagiri hill range.',
    category: 'rivers',
    difficulty: 'medium',
    points: 50,
  },
  {
    id: 'q_narmada_rift',
    text: 'Which west-flowing Indian river flows through a rift valley between Vindhya and Satpura ranges?',
    options: ['Godavari', 'Narmada', 'Krishna', 'Kaveri'],
    correctAnswer: 1, // Narmada
    explanation: 'Narmada is the largest west-flowing river in India, flowing through a tectonic rift valley bounded by Vindhya and Satpura mountains.',
    category: 'rivers',
    difficulty: 'medium',
    points: 50,
  },
  {
    id: 'q_tehri_dam',
    text: 'On which river is the Tehri Dam (highest dam in India) constructed?',
    options: ['Yamuna', 'Bhagirathi', 'Alaknanda', 'Sutlej'],
    correctAnswer: 1, // Bhagirathi
    explanation: 'Tehri Dam is constructed on the Bhagirathi River (main headstream of Ganga) near Tehri in Uttarakhand.',
    category: 'rivers',
    difficulty: 'medium',
    points: 50,
  },
  {
    id: 'q_kaveri_falls',
    text: 'Which famous waterfalls are located on the Kaveri River in Karnataka?',
    options: ['Dhuandhar Falls', 'Shivanasamudra Falls', 'Jog Falls', 'Dudhsagar Falls'],
    correctAnswer: 1, // Shivanasamudra Falls
    explanation: 'Shivanasamudra Falls is on the Kaveri River in Chamarajanagar district, Karnataka, home to Asia’s first hydro-electric power station (1902).',
    category: 'rivers',
    difficulty: 'medium',
    points: 50,
  },
  {
    id: 'q_longest_river_india',
    text: 'Which is the longest river originating entirely within India?',
    options: ['Ganga', 'Godavari', 'Narmada', 'Krishna'],
    correctAnswer: 1, // Godavari
    explanation: 'Godavari is the longest river originating entirely inside Indian territory (1,465 km), known as Dakshin Ganga.',
    category: 'rivers',
    difficulty: 'medium',
    points: 50,
  },

  // MOUNTAINS & OROGRAPHY
  {
    id: 'q_anamudi_height',
    text: 'Which is the highest mountain peak in South India and the Western Ghats?',
    options: ['Doddabetta', 'Mullayanagiri', 'Anamudi Peak', 'Kalsubai'],
    correctAnswer: 2, // Anamudi
    explanation: 'Anamudi Peak (2,695m) in Idukki district, Kerala, is the highest summit in South India and Western Ghats.',
    category: 'mountains',
    difficulty: 'medium',
    points: 50,
  },
  {
    id: 'q_kalsubai_height',
    text: 'Which is the highest mountain peak in Maharashtra state?',
    options: ['Salher', 'Kalsubai Peak', 'Mahabaleshwar', 'Harishchandragad'],
    correctAnswer: 1, // Kalsubai
    explanation: 'Kalsubai Peak (1,646m) in Ahmednagar district is the highest peak in Maharashtra, known as the Everest of Maharashtra.',
    category: 'mountains',
    difficulty: 'medium',
    points: 50,
  },
  {
    id: 'q_aravalli_peak',
    text: 'What is the highest peak of the ancient Aravalli Range?',
    options: ['Guru Shikhar', 'Mount Abu', 'Taragarh', 'Ser'],
    correctAnswer: 0, // Guru Shikhar
    explanation: 'Guru Shikhar (1,722m) near Mount Abu in Rajasthan is the highest point of the 3.2 billion-year-old Aravalli Range.',
    category: 'mountains',
    difficulty: 'medium',
    points: 50,
  },
  {
    id: 'q_highest_peak_india',
    text: 'Which is the highest mountain peak in India (and 3rd highest in the world)?',
    options: ['Nanda Devi', 'K2', 'Kangchenjunga', 'Kamet'],
    correctAnswer: 2, // Kangchenjunga
    explanation: 'Kangchenjunga (8,586m) in Sikkim is the highest peak in India and 3rd highest on Earth.',
    category: 'mountains',
    difficulty: 'medium',
    points: 50,
  },
  {
    id: 'q_deccan_rock',
    text: 'What type of rock primarily composes the Deccan Plateau?',
    options: ['Granite', 'Sandstone', 'Basalt (Lava Traps)', 'Limestone'],
    correctAnswer: 2, // Basalt
    explanation: 'The Deccan Plateau is composed of flood basalt lava flows (Deccan Traps) formed during volcanic fissure eruptions 66 million years ago.',
    category: 'mountains',
    difficulty: 'medium',
    points: 50,
  },

  // WORLD ATLAS
  {
    id: 'q_amazon_volume',
    text: 'Which river holds the largest volume of water discharge in the world?',
    options: ['Nile', 'Mississippi', 'Amazon River', 'Yangtze'],
    correctAnswer: 2, // Amazon
    explanation: 'The Amazon River in South America is the largest river in the world by water discharge, contributing 20% of Earth’s river flow to oceans.',
    category: 'world',
    difficulty: 'hard',
    points: 70,
  },
  {
    id: 'q_everest_height',
    text: 'What is the official revised height of Mount Everest above sea level?',
    options: ['8,848.86 m', '8,611 m', '8,586 m', '8,900 m'],
    correctAnswer: 0, // 8,848.86 m
    explanation: 'The official jointly measured height of Mount Everest by Nepal and China is 8,848.86 meters (29,031.7 feet).',
    category: 'world',
    difficulty: 'hard',
    points: 70,
  },
  {
    id: 'q_kilimanjaro_continent',
    text: 'On which continent is Mount Kilimanjaro (5,895m) located?',
    options: ['Asia', 'South America', 'Africa', 'Europe'],
    correctAnswer: 2, // Africa
    explanation: 'Mount Kilimanjaro is a dormant stratovolcano in Tanzania, Africa, and the highest free-standing mountain in the world.',
    category: 'world',
    difficulty: 'hard',
    points: 70,
  },
  {
    id: 'q_australia_capital',
    text: 'What is the capital city of Australia?',
    options: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'],
    correctAnswer: 2, // Canberra
    explanation: 'Canberra is the purpose-built federal capital city of Australia, selected in 1908 as a compromise between Sydney and Melbourne.',
    category: 'world',
    difficulty: 'hard',
    points: 70,
  },
  {
    id: 'q_largest_desert',
    text: 'Which is the largest hot desert in the world?',
    options: ['Thar Desert', 'Gobi Desert', 'Sahara Desert', 'Kalahari Desert'],
    correctAnswer: 2, // Sahara Desert
    explanation: 'The Sahara Desert in North Africa is the world’s largest hot desert, covering 9.2 million square kilometers.',
    category: 'world',
    difficulty: 'hard',
    points: 70,
  },
];

export function getQuestionsByCategory(category: QuizCategory): Question[] {
  return QUIZ_QUESTIONS.filter((q) => q.category === category);
}

export function getQuestionsByModeId(modeId: string): Question[] {
  const mode = QUIZ_MODES.find((m) => m.id === modeId);
  if (!mode) return QUIZ_QUESTIONS.slice(0, 5);
  return getQuestionsByCategory(mode.category).slice(0, mode.questionCount);
}
