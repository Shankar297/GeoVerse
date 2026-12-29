import React from 'react';
import { Building2, Waves, Mountain, Globe, Zap, Play } from 'lucide-react';
import { QuizMode } from '../../data/quiz/quizData';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

export interface QuizCardProps {
  mode: QuizMode;
  onStartQuiz: (mode: QuizMode) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Building2,
  Waves,
  Mountain,
  Globe,
};

export const QuizCard: React.FC<QuizCardProps> = ({ mode, onStartQuiz }) => {
  const Icon = ICON_MAP[mode.iconName] || Zap;

  const difficultyVariant =
    mode.difficulty === 'easy' ? 'cyan' : mode.difficulty === 'medium' ? 'gold' : 'purple';

  return (
    <div className="glass-card p-6 rounded-3xl border border-slate-800 hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between space-y-4 group hover:shadow-xl hover:shadow-amber-500/10">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 group-hover:scale-110 transition-transform">
            <Icon className="w-6 h-6 text-amber-400" />
          </div>
          <Badge variant={difficultyVariant}>{mode.difficulty.toUpperCase()}</Badge>
        </div>

        <div>
          <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-amber-400">
            {mode.badgeText}
          </span>
          <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors mt-0.5">
            {mode.title}
          </h3>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">{mode.description}</p>
      </div>

      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
        <div className="text-xs text-slate-400">
          <span className="font-bold text-slate-200">{mode.questionCount} Questions</span> •{' '}
          <span className="font-mono text-amber-400 font-bold">+{mode.xpReward} XP</span>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => onStartQuiz(mode)}
          className="rounded-xl flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5 fill-slate-950" /> Start Quiz
        </Button>
      </div>
    </div>
  );
};
