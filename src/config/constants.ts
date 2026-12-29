export const APP_NAME = 'GeoVerse';
export const APP_TAGLINE = 'Explore. Discover. Learn.';
export const APP_VERSION = '0.1.0';

export const AUDIENCE_LEVELS = [
  { id: 'kids', label: 'Kids (8-12)', description: 'Fun visuals, story modes & easy quizzes' },
  { id: 'students', label: 'Students (School/College)', description: 'Curriculum-focused lessons & structured maps' },
  { id: 'adults', label: 'Adult Learners', description: 'Deep exploration, trivia & world knowledge' },
  { id: 'exams', label: 'Competitive Exams (UPSC/SSC/PSC)', description: 'Rigorous geographical data & detailed maps' },
] as const;

export const CATEGORIES = [
  { id: 'world', title: 'World Atlas', icon: 'Globe', color: 'from-blue-500 to-cyan-500', route: '/world' },
  { id: 'india', title: 'India Explorer', icon: 'Map', color: 'from-amber-500 to-orange-500', route: '/india' },
  { id: 'rivers', title: 'River Systems', icon: 'Waves', color: 'from-cyan-500 to-teal-500', route: '/rivers' },
  { id: 'mountains', title: 'Mountain Ranges', icon: 'Mountain', color: 'from-emerald-500 to-green-600', route: '/mountains' },
  { id: 'quiz', title: 'Quiz Arena', icon: 'Trophy', color: 'from-purple-500 to-indigo-500', route: '/quiz' },
  { id: 'learn', title: 'Learning Labs', icon: 'GraduationCap', color: 'from-pink-500 to-rose-500', route: '/learn' },
] as const;
