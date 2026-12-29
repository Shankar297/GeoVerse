import React from 'react';
import { BookOpen, Lock, CheckCircle2, Play, Clock, Award } from 'lucide-react';
import { LearningLevel } from '../../data/learning/learningData';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

export interface LearningPathNodeProps {
  level: LearningLevel;
  isCompleted?: boolean;
  isLocked?: boolean;
  onStartLesson: (level: LearningLevel) => void;
}

export const LearningPathNode: React.FC<LearningPathNodeProps> = ({
  level,
  isCompleted = false,
  isLocked = false,
  onStartLesson,
}) => {
  return (
    <div
      className={`glass-card p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between space-y-4 ${
        isLocked
          ? 'border-slate-800/40 opacity-60 bg-slate-950/40'
          : isCompleted
          ? 'border-emerald-500/40 shadow-lg shadow-emerald-500/5'
          : 'border-slate-800 hover:border-cyan-500/60 hover:shadow-xl hover:shadow-cyan-500/10'
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div
            className={`p-3 rounded-2xl border ${
              isCompleted
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                : isLocked
                ? 'bg-slate-900 border-slate-800 text-slate-500'
                : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
            }`}
          >
            {isLocked ? (
              <Lock className="w-6 h-6" />
            ) : isCompleted ? (
              <CheckCircle2 className="w-6 h-6" />
            ) : (
              <BookOpen className="w-6 h-6" />
            )}
          </div>

          <Badge variant={isCompleted ? 'cyan' : isLocked ? 'gold' : 'purple'}>
            {isCompleted ? 'COMPLETED' : isLocked ? 'LOCKED' : 'UNLOCKED'}
          </Badge>
        </div>

        <div>
          <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-cyan-400">
            {level.category}
          </span>
          <h3 className="text-xl font-bold text-white mt-0.5">{level.title}</h3>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">{level.description}</p>
      </div>

      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-500" /> {level.estimatedMinutes} mins
          </span>
          <span className="flex items-center gap-1 font-mono text-amber-400 font-bold">
            <Award className="w-3.5 h-3.5" /> +{level.xpReward} XP
          </span>
        </div>

        <Button
          variant={isCompleted ? 'outline' : 'primary'}
          size="sm"
          disabled={isLocked}
          onClick={() => onStartLesson(level)}
          className="rounded-xl flex items-center gap-1.5"
        >
          {isCompleted ? (
            <>
              <BookOpen className="w-3.5 h-3.5" /> Review
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-slate-950" /> Start Lesson
            </>
          )}
        </Button>
      </div>
    </div>
  );
};
