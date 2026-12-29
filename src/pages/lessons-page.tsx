import React, { useState } from 'react';
import { PageContainer } from '../components/layout/page-container';
import { LearningPathNode } from '../components/learning/learning-path-node';
import { LessonViewerModal } from '../components/learning/lesson-viewer-modal';
import { LEARNING_LEVELS, LearningLevel } from '../data/learning/learningData';
import { Badge } from '../components/ui/badge';
import { BookOpen, GraduationCap, CheckCircle2 } from 'lucide-react';
import { useGamificationStore } from '../stores/gamificationStore';

export const LessonsPage: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<LearningLevel | null>(null);
  const [completedLevelIds, setCompletedLevelIds] = useState<string[]>([]);
  const { xp, addXp } = useGamificationStore();

  const handleStartLesson = (level: LearningLevel) => {
    setSelectedLevel(level);
  };

  const handleCompleteLesson = (levelId: string, xpReward: number) => {
    if (!completedLevelIds.includes(levelId)) {
      setCompletedLevelIds((prev) => [...prev, levelId]);
      addXp(xpReward);
    }
  };

  return (
    <PageContainer fullWidth>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
        {/* Header & Curriculum Progress Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-3xl border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="cyan">🎓 Structured Geography Curriculum</Badge>
              <Badge variant="gold">{completedLevelIds.length} of {LEARNING_LEVELS.length} Levels Completed</Badge>
            </div>
            <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-cyan-400" /> Geography Learning Path
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Progress through structured level modules designed for school students, competitive exam aspirants, and curious explorers!
            </p>
          </div>

          {/* Gamification Progress */}
          <div className="flex items-center gap-3">
            <div className="glass-card px-4 py-2 rounded-2xl border-slate-800 text-center">
              <div className="text-[10px] text-slate-400 uppercase font-mono">Curriculum XP</div>
              <div className="text-lg font-black text-amber-400 font-mono">{xp} XP</div>
            </div>

            <div className="glass-card px-4 py-2 rounded-2xl border-slate-800 text-center">
              <div className="text-[10px] text-slate-400 uppercase font-mono">Completed</div>
              <div className="text-lg font-black text-emerald-400 font-mono flex items-center justify-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {completedLevelIds.length} / {LEARNING_LEVELS.length}
              </div>
            </div>
          </div>
        </div>

        {/* Curriculum Levels Grid */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-cyan-400" /> Curriculum Level Tree ({LEARNING_LEVELS.length} Levels)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEARNING_LEVELS.map((level) => {
              const isCompleted = completedLevelIds.includes(level.id);
              return (
                <LearningPathNode
                  key={level.id}
                  level={level}
                  isCompleted={isCompleted}
                  isLocked={false}
                  onStartLesson={handleStartLesson}
                />
              );
            })}
          </div>
        </div>

        {/* Interactive Lesson Reader Modal */}
        <LessonViewerModal
          isOpen={selectedLevel !== null}
          onClose={() => setSelectedLevel(null)}
          level={selectedLevel}
          onCompleteLesson={handleCompleteLesson}
        />
      </div>
    </PageContainer>
  );
};
