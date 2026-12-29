import React from 'react';
import { PageContainer } from '../components/layout/page-container';
import { BookOpen, CheckCircle, Lock } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Card, CardTitle, CardDescription } from '../components/ui/card';
import { useLearningStore } from '../stores/learningStore';

export const LearnPage: React.FC = () => {
  const { modules } = useLearningStore();

  return (
    <PageContainer>
      <div className="mb-6">
        <Badge variant="cyan" className="mb-1">🎓 Curriculum Path</Badge>
        <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-pink-400" /> Geography Learning Path
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Progressive structured curriculum combining Text + Interactive Maps + Activities + Quizzes.
        </p>
      </div>

      <div className="space-y-4 max-w-3xl">
        {modules.map((m, idx) => (
          <Card
            key={m.id}
            className={`flex items-center justify-between p-5 ${
              m.isUnlocked ? 'hover:border-cyan-500/40 cursor-pointer' : 'opacity-60 border-slate-800'
            }`}
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold font-mono text-sm ${
                  m.completedSteps === m.stepCount
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : m.isUnlocked
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                    : 'bg-slate-800 text-slate-500 border border-slate-700'
                }`}
              >
                {m.completedSteps === m.stepCount ? (
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                ) : m.isUnlocked ? (
                  idx + 1
                ) : (
                  <Lock className="w-4 h-4 text-slate-500" />
                )}
              </div>
              <div>
                <CardTitle className="text-base mb-0.5">{m.title}</CardTitle>
                <CardDescription>
                  {m.completedSteps} of {m.stepCount} steps completed
                </CardDescription>
              </div>
            </div>

            <Badge variant={m.isUnlocked ? (m.completedSteps === m.stepCount ? 'emerald' : 'cyan') : 'slate'}>
              {m.completedSteps === m.stepCount ? 'Mastered' : m.isUnlocked ? 'In Progress' : 'Locked'}
            </Badge>
          </Card>
        ))}
      </div>
    </PageContainer>
  );
};
