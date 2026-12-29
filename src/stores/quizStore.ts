import { create } from 'zustand';
import { QuizSession } from '../types/quiz';

interface QuizState {
  activeSession: QuizSession | null;
  startQuiz: (session: QuizSession) => void;
  answerQuestion: (questionId: string, optionId: string, isCorrect: boolean) => void;
  nextQuestion: () => void;
  finishQuiz: () => void;
  resetQuiz: () => void;
}

export const useQuizStore = create<QuizState>((set) => ({
  activeSession: null,
  startQuiz: (session) => set({ activeSession: session }),
  answerQuestion: (questionId, optionId, isCorrect) =>
    set((state) => {
      if (!state.activeSession) return state;
      const currentQ = state.activeSession.questions[state.activeSession.currentIndex];
      const xpAdd = isCorrect ? currentQ.xpReward : 0;
      const coinAdd = isCorrect ? currentQ.coinReward : 0;

      return {
        activeSession: {
          ...state.activeSession,
          score: state.activeSession.score + (isCorrect ? 1 : 0),
          earnedXp: state.activeSession.earnedXp + xpAdd,
          earnedCoins: state.activeSession.earnedCoins + coinAdd,
          userAnswers: { ...state.activeSession.userAnswers, [questionId]: optionId },
        },
      };
    }),
  nextQuestion: () =>
    set((state) => {
      if (!state.activeSession) return state;
      const isLast =
        state.activeSession.currentIndex >= state.activeSession.questions.length - 1;
      return {
        activeSession: {
          ...state.activeSession,
          currentIndex: isLast ? state.activeSession.currentIndex : state.activeSession.currentIndex + 1,
          isFinished: isLast,
        },
      };
    }),
  finishQuiz: () =>
    set((state) => ({
      activeSession: state.activeSession
        ? { ...state.activeSession, isFinished: true }
        : null,
    })),
  resetQuiz: () => set({ activeSession: null }),
}));
