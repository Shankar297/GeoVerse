import React, { useState } from 'react';
import { Modal } from '../ui/modal';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ChevronLeft, ChevronRight, CheckCircle2, Lightbulb } from 'lucide-react';
import { LearningLevel } from '../../data/learning/learningData';

export interface LessonViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  level: LearningLevel | null;
  onCompleteLesson: (levelId: string, xp: number) => void;
}

export const LessonViewerModal: React.FC<LessonViewerModalProps> = ({
  isOpen,
  onClose,
  level,
  onCompleteLesson,
}) => {
  const [slideIndex, setSlideIndex] = useState<number>(0);
  if (!level) return null;

  const currentSlide = level.slides[slideIndex] || level.slides[0];
  const isLastSlide = slideIndex === level.slides.length - 1;

  const handleNext = () => {
    if (isLastSlide) {
      onCompleteLesson(level.id, level.xpReward);
      onClose();
      setSlideIndex(0);
    } else {
      setSlideIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setSlideIndex((prev) => Math.max(0, prev - 1));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`📖 ${level.title}`}>
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <Badge variant="cyan">{currentSlide.badge}</Badge>
          <span className="text-xs font-mono text-slate-400">
            Slide {slideIndex + 1} of {level.slides.length}
          </span>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-white font-display">{currentSlide.title}</h3>
            <p className="text-xs text-amber-400 font-semibold mt-0.5">{currentSlide.subtitle}</p>
          </div>

          <div className="space-y-2 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
            {currentSlide.content.map((bullet, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-200 leading-relaxed">
                <span className="text-cyan-400 font-bold">•</span>
                <span>{bullet}</span>
              </div>
            ))}
          </div>

          <div className="glass-card p-4 rounded-2xl border-amber-500/40 space-y-1 bg-amber-500/5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
              <Lightbulb className="w-4 h-4 text-amber-400" /> Key Exam Takeaway
            </div>
            <p className="text-xs text-slate-200 leading-relaxed font-medium">{currentSlide.keyFact}</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <Button
            variant="outline"
            size="sm"
            disabled={slideIndex === 0}
            onClick={handlePrev}
            className="rounded-xl flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </Button>

          <Button variant="primary" size="sm" onClick={handleNext} className="rounded-xl flex items-center gap-1">
            {isLastSlide ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Complete Lesson (+{level.xpReward} XP)
              </>
            ) : (
              <>
                Next Slide <ChevronRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
