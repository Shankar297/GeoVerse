export type QuizCategory = 'capitals' | 'rivers' | 'mountains' | 'world' | 'climate' | 'general';
export type QuizDifficulty = 'easy' | 'medium' | 'hard';

export type QuestionType =
  | 'multiple_choice'
  | 'map_select'
  | 'identify_location'
  | 'match'
  | 'true_false'
  | 'river_route'
  | 'capital_match';

export interface QuestionOption {
  id?: string;
  text: string;
  isCorrect?: boolean;
  location?: { lat: number; lng: number };
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: QuizCategory;
  difficulty: QuizDifficulty;
  points: number;
}

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  question: string;
  explanation: string;
  options: QuestionOption[];
  xpReward: number;
  coinReward: number;
  targetEntityId?: string;
  coordinates?: { lat: number; lng: number };
  difficulty: QuizDifficulty;
}

export interface QuizSession {
  id: string;
  title: string;
  categoryId: string;
  questions: QuizQuestion[];
  currentIndex: number;
  score: number;
  earnedXp: number;
  earnedCoins: number;
  isFinished: boolean;
  userAnswers: Record<string, string>;
}
