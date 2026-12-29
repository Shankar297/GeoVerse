import React, { useState } from 'react';
import { PageContainer } from '../components/layout/page-container';
import { QuizCard } from '../components/quiz/quiz-card';
import { QuizRunner } from '../components/quiz/quiz-runner';
import { QUIZ_MODES, getQuestionsByModeId, QuizMode } from '../data/quiz/quizData';
import { Badge } from '../components/ui/badge';
import { Zap, Flame, Trophy } from 'lucide-react';
import { useGamificationStore } from '../stores/gamificationStore';

export const QuizzesPage: React.FC = () => {
  const [activeQuizMode, setActiveQuizMode] = useState<QuizMode | null>(null);
  const { xp, level, coins, streakDays } = useGamificationStore();

  const handleStartQuiz = (mode: QuizMode) => {
    setActiveQuizMode(mode);
  };

  const handleFinishQuiz = () => {
    // Session completed
  };

  return (
    <PageContainer fullWidth>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
        {/* Active Quiz Session Mode */}
        {activeQuizMode ? (
          <QuizRunner
            mode={activeQuizMode}
            questions={getQuestionsByModeId(activeQuizMode.id)}
            onFinish={handleFinishQuiz}
            onCancel={() => setActiveQuizMode(null)}
          />
        ) : (
          <>
            {/* Header & Gamification Stats Banner */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-3xl border-slate-800">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="gold">🏆 GeoVerse Quiz Arena</Badge>
                  <Badge variant="cyan">Level {level} Geography Explorer</Badge>
                </div>
                <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
                  <Trophy className="w-8 h-8 text-amber-400" /> Geography Quiz Laboratory
                </h1>
                <p className="text-xs text-slate-400 mt-1">
                  Master states, capitals, river basins, mountain summits, and world physical geography!
                </p>
              </div>

              {/* Stats Bar */}
              <div className="flex items-center gap-3">
                <div className="glass-card px-4 py-2 rounded-2xl border-slate-800 text-center">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Total XP</div>
                  <div className="text-lg font-black text-amber-400 font-mono">{xp} XP</div>
                </div>

                <div className="glass-card px-4 py-2 rounded-2xl border-slate-800 text-center">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Streak</div>
                  <div className="text-lg font-black text-cyan-400 font-mono flex items-center justify-center gap-1">
                    <Flame className="w-4 h-4 text-amber-400" /> {streakDays} Days
                  </div>
                </div>

                <div className="glass-card px-4 py-2 rounded-2xl border-slate-800 text-center">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">GeoCoins</div>
                  <div className="text-lg font-black text-emerald-400 font-mono">{coins} 🪙</div>
                </div>
              </div>
            </div>

            {/* Quiz Modes Grid */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-400" /> Select Quiz Mode ({QUIZ_MODES.length})
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {QUIZ_MODES.map((mode) => (
                  <QuizCard key={mode.id} mode={mode} onStartQuiz={handleStartQuiz} />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </PageContainer>
  );
};
