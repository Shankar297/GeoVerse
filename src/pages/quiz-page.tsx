import React, { useState } from 'react';
import { PageContainer } from '../components/layout/page-container';
import { Trophy, Sparkles, Building2, Waves, Mountain, Globe } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { QUIZ_MODES, QuizMode, getQuestionsByModeId } from '../data/quiz/quizData';
import { QuizRunner } from '../components/quiz/quiz-runner';

export const QuizPage: React.FC = () => {
  const [activeMode, setActiveMode] = useState<QuizMode | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2':
        return <Building2 className="w-8 h-8 text-amber-400 mb-2" />;
      case 'Waves':
        return <Waves className="w-8 h-8 text-teal-400 mb-2" />;
      case 'Mountain':
        return <Mountain className="w-8 h-8 text-emerald-400 mb-2" />;
      case 'Globe':
        return <Globe className="w-8 h-8 text-blue-400 mb-2" />;
      default:
        return <Trophy className="w-8 h-8 text-purple-400 mb-2" />;
    }
  };

  return (
    <PageContainer>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Badge variant="purple" className="mb-1">🎯 Gamified Geography Quiz Engine</Badge>
          <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
            <Trophy className="w-8 h-8 text-amber-400" /> Geography Quiz Arena
          </h1>
        </div>
      </div>

      {activeMode ? (
        <QuizRunner
          mode={activeMode}
          questions={getQuestionsByModeId(activeMode.id)}
          onFinish={() => {}}
          onCancel={() => setActiveMode(null)}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {QUIZ_MODES.map((mode) => (
            <Card key={mode.id} className="hover:border-purple-500/50 flex flex-col justify-between transition-all hover:scale-[1.02]">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant={mode.difficulty === 'easy' ? 'emerald' : mode.difficulty === 'medium' ? 'gold' : 'purple'}>
                    {mode.difficulty.toUpperCase()}
                  </Badge>
                  <span className="text-xs font-mono text-cyan-400 font-bold">+{mode.xpReward} XP</span>
                </div>
                {getIcon(mode.iconName)}
                <CardTitle className="text-lg">{mode.title}</CardTitle>
                <CardDescription className="text-xs">{mode.description}</CardDescription>
              </CardHeader>

              <CardContent className="pt-0">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setActiveMode(mode)}
                  className="w-full rounded-xl flex items-center justify-center gap-1.5 font-bold"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Start Challenge</span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </PageContainer>
  );
};
