import { GeoCategory } from '../types/geography';

export interface HomeCategoryItem {
  id: string;
  title: string;
  emoji: string;
  iconName: string;
  gradient: string;
  borderColor: string;
  route: string;
  description: string;
  itemCount: string;
  masteryPercentage: number;
}

export const HOME_CATEGORIES: HomeCategoryItem[] = [
  {
    id: 'world',
    title: 'World Atlas',
    emoji: '🌎',
    iconName: 'Globe',
    gradient: 'from-blue-500/20 via-cyan-500/15 to-transparent',
    borderColor: 'hover:border-cyan-500/50',
    route: '/world',
    description: '195 sovereign nations, 7 continents, capitals & flags',
    itemCount: '195 Countries',
    masteryPercentage: 28,
  },
  {
    id: 'india',
    title: 'India Explorer',
    emoji: '🇮🇳',
    iconName: 'Map',
    gradient: 'from-amber-500/20 via-orange-500/15 to-transparent',
    borderColor: 'hover:border-amber-500/50',
    route: '/india',
    description: '28 States, 8 Union Territories, state capitals & geography',
    itemCount: '36 States & UTs',
    masteryPercentage: 65,
  },
  {
    id: 'rivers',
    title: 'River Systems',
    emoji: '🌊',
    iconName: 'Waves',
    gradient: 'from-cyan-500/20 via-teal-500/15 to-transparent',
    borderColor: 'hover:border-teal-500/50',
    route: '/rivers',
    description: 'Ganga, Yamuna, Godavari, Brahmaputra from source to mouth',
    itemCount: '14 Major Rivers',
    masteryPercentage: 42,
  },
  {
    id: 'mountains',
    title: 'Mountain Ranges',
    emoji: '🏔️',
    iconName: 'Mountain',
    gradient: 'from-emerald-500/20 via-green-500/15 to-transparent',
    borderColor: 'hover:border-emerald-500/50',
    route: '/mountains',
    description: 'Himalayas, Western Ghats, peak elevations & passes',
    itemCount: '10 Ranges & Peaks',
    masteryPercentage: 30,
  },
  {
    id: 'cities',
    title: 'Major Cities',
    emoji: '🏙️',
    iconName: 'Building2',
    gradient: 'from-purple-500/20 via-indigo-500/15 to-transparent',
    borderColor: 'hover:border-purple-500/50',
    route: '/explore',
    description: 'Global mega-cities, capitals, economic & historic hubs',
    itemCount: '500+ Cities',
    masteryPercentage: 15,
  },
  {
    id: 'environment',
    title: 'Environment & Climate',
    emoji: '🌳',
    iconName: 'Trees',
    gradient: 'from-lime-500/20 via-emerald-500/15 to-transparent',
    borderColor: 'hover:border-lime-500/50',
    route: '/explore',
    description: 'Biomes, rainforests, climate zones, deserts & oceans',
    itemCount: '12 Ecosystems',
    masteryPercentage: 20,
  },
  {
    id: 'states',
    title: 'States & Districts',
    emoji: '🗺️',
    iconName: 'MapPin',
    gradient: 'from-rose-500/20 via-pink-500/15 to-transparent',
    borderColor: 'hover:border-rose-500/50',
    route: '/india',
    description: 'Deep district level drill down across Indian states',
    itemCount: '700+ Districts',
    masteryPercentage: 35,
  },
  {
    id: 'quizzes',
    title: 'Quiz Arena',
    emoji: '🎯',
    iconName: 'Trophy',
    gradient: 'from-yellow-500/20 via-amber-500/15 to-transparent',
    borderColor: 'hover:border-amber-500/50',
    route: '/quiz',
    description: 'Gamified geography challenges, XP coins & leaderboard',
    itemCount: '50+ Quizzes',
    masteryPercentage: 50,
  },
];

export interface RecentExplorationItem {
  id: string;
  name: string;
  category: GeoCategory;
  subtitle: string;
  location: { lat: number; lng: number };
  visitedAt: string;
  iconName: string;
  badgeColor: 'cyan' | 'emerald' | 'purple' | 'gold';
}

export const RECENT_EXPLORATIONS: RecentExplorationItem[] = [
  {
    id: 'MH',
    name: 'Maharashtra',
    category: 'state',
    subtitle: 'Capital: Mumbai • Area: 307,713 sq km',
    location: { lat: 19.7515, lng: 75.7139 },
    visitedAt: '10 mins ago',
    iconName: 'Map',
    badgeColor: 'gold',
  },
  {
    id: 'ganga',
    name: 'Ganga River Basin',
    category: 'river',
    subtitle: 'Length: 2,525 km • Source: Gangotri Glacier',
    location: { lat: 25.3176, lng: 82.9739 },
    visitedAt: '1 hour ago',
    iconName: 'Waves',
    badgeColor: 'cyan',
  },
  {
    id: 'himalayas',
    name: 'Himalayan Range',
    category: 'mountain',
    subtitle: 'Peak: Everest (8,848m) • Kanchenjunga',
    location: { lat: 27.9881, lng: 86.925 },
    visitedAt: '3 hours ago',
    iconName: 'Mountain',
    badgeColor: 'emerald',
  },
  {
    id: 'IND',
    name: 'India Overview',
    category: 'country',
    subtitle: 'New Delhi • 3.28M sq km',
    location: { lat: 20.5937, lng: 78.9629 },
    visitedAt: 'Yesterday',
    iconName: 'Globe',
    badgeColor: 'purple',
  },
];

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  targetEntity: string;
  xpReward: number;
  coinReward: number;
  timeLeftHours: number;
  hint: string;
}

export const CURRENT_DAILY_CHALLENGE: DailyChallenge = {
  id: 'daily_mh_godavari',
  title: 'Find Maharashtra on the Map',
  description: 'Identify the origin state of Godavari & Krishna rivers and locate its financial capital, Mumbai.',
  targetEntity: 'Maharashtra',
  xpReward: 100,
  coinReward: 15,
  timeLeftHours: 8,
  hint: 'Located in western peninsular India along the Arabian Sea.',
};
