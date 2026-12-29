import React, { useState, useEffect } from 'react';
import { QuizMode } from '../../data/quiz/quizData';
import { Question } from '../../types/quiz';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Modal } from '../ui/modal';
import { CheckCircle2, XCircle, Timer, Award, Flame, ArrowRight, RotateCcw, X } from 'lucide-react';
import { useGamificationStore } from '../../stores/gamificationStore';

export interface QuizRunnerProps {
  mode: QuizMode;
  questions: Question[];
  onFinish: (score: number, xpEarned: number) => void;
  onCancel: () => void;
}

export const QuizRunner: React.FC<QuizRunnerProps> = ({
  mode,
  questions,
  onFinish,
  onCancel,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [xpEarned, setXpEarned] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(20);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const { addXp, updateStreak } = useGamificationStore();
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (isAnswerSubmitted || isFinished) return;

    if (timeLeft === 0) {
      handleOptionSelect(-1);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isAnswerSubmitted, isFinished]);

  const handleOptionSelect = (optionIndex: number) => {
    if (isAnswerSubmitted) return;

    setSelectedOption(optionIndex);
    setIsAnswerSubmitted(true);

    const isCorrect = optionIndex === currentQuestion.correctAnswer;
    if (isCorrect) {
      const earned = currentQuestion.points;
      setScore((prev) => prev + 1);
      setXpEarned((prev) => prev + earned);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
      setTimeLeft(20);
    } else {
      setIsFinished(true);
      addXp(xpEarned + mode.xpReward);
      updateStreak();
      onFinish(score, xpEarned + mode.xpReward);
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full glass-panel p-6 md:p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-6 animate-fadeIn">
      {/* Quiz Session Top Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="gold">🎯 {mode.title}</Badge>
            <Badge variant="cyan">Question {currentIndex + 1} of {questions.length}</Badge>
          </div>
          <div className="text-xs text-slate-400">Score: {score}/{questions.length} • XP: +{xpEarned}</div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono font-bold text-amber-400">
            <Timer className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>{timeLeft}s</span>
          </div>

          <button
            onClick={onCancel}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Cancel Quiz"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
        <div
          className="bg-gradient-to-r from-amber-500 to-cyan-500 h-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="space-y-4">
        <h2 className="text-xl md:text-2xl font-bold text-white font-display leading-relaxed">
          {currentQuestion.text}
        </h2>

        {/* Options List */}
        <div className="grid grid-cols-1 gap-3">
          {currentQuestion.options.map((opt: string, idx: number) => {
            let optionStyle = 'bg-slate-900/80 text-slate-200 border-slate-800 hover:border-amber-500/60 hover:bg-slate-800';

            if (isAnswerSubmitted) {
              if (idx === currentQuestion.correctAnswer) {
                optionStyle = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/80 font-bold shadow-lg shadow-emerald-500/10';
              } else if (idx === selectedOption) {
                optionStyle = 'bg-rose-500/20 text-rose-300 border-rose-500/80 font-bold';
              } else {
                optionStyle = 'bg-slate-950/40 text-slate-500 border-slate-900 opacity-60';
              }
            }

            return (
              <button
                key={idx}
                disabled={isAnswerSubmitted}
                onClick={() => handleOptionSelect(idx)}
                className={`w-full p-4 rounded-2xl border text-left text-sm transition-all flex items-center justify-between ${optionStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-xs font-mono font-bold text-slate-400">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </div>

                {isAnswerSubmitted && idx === currentQuestion.correctAnswer && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                )}
                {isAnswerSubmitted && idx === selectedOption && idx !== currentQuestion.correctAnswer && (
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Explanation Drawer */}
      {isAnswerSubmitted && (
        <div className="glass-card p-4 rounded-2xl border-cyan-500/40 space-y-2 animate-fadeIn">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
            <span className={selectedOption === currentQuestion.correctAnswer ? 'text-emerald-400' : 'text-rose-400'}>
              {selectedOption === currentQuestion.correctAnswer ? '✓ Correct Answer!' : '✗ Incorrect Answer'}
            </span>
            <span className="text-amber-400 font-mono">+{currentQuestion.points} Points</span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            {currentQuestion.explanation}
          </p>

          <div className="flex justify-end pt-2">
            <Button variant="primary" size="sm" onClick={handleNextQuestion} className="rounded-xl flex items-center gap-1">
              <span>{currentIndex < questions.length - 1 ? 'Next Question' : 'View Results'}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Results Victory Summary Modal */}
      <Modal isOpen={isFinished} onClose={onCancel} title="🏆 Quiz Challenge Completed!">
        <div className="text-center space-y-5 py-2">
          <div className="p-4 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 inline-block animate-bounce">
            <Award className="w-12 h-12" />
          </div>

          <div>
            <h3 className="text-2xl font-black text-white font-display">Awesome Effort!</h3>
            <p className="text-xs text-slate-400 mt-1">You have mastered key geography concepts in {mode.title}!</p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="glass-card p-3 rounded-2xl border-slate-800">
              <div className="text-slate-400">Score</div>
              <div className="text-lg font-extrabold text-white font-mono">{score} / {questions.length}</div>
            </div>
            <div className="glass-card p-3 rounded-2xl border-slate-800">
              <div className="text-slate-400">XP Earned</div>
              <div className="text-lg font-extrabold text-amber-400 font-mono">+{xpEarned + mode.xpReward}</div>
            </div>
            <div className="glass-card p-3 rounded-2xl border-slate-800">
              <div className="text-slate-400">Daily Streak</div>
              <div className="text-lg font-extrabold text-cyan-400 font-mono flex items-center justify-center gap-1">
                <Flame className="w-4 h-4 text-amber-400" /> +1 Day
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={onCancel} className="rounded-xl">
              <RotateCcw className="w-4 h-4 mr-1" /> Return to Quizzes
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
