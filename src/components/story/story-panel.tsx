import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Compass,
  Sparkles,
  Award,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { GangaStoryChapter } from '../../data/story/gangaStoryData';
import { useStoryStore } from '../../stores/storyStore';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { DraggableCard } from '../ui/draggable-card';

export interface StoryPanelProps {
  currentChapter: GangaStoryChapter;
  totalChapters: number;
}

export const StoryPanel: React.FC<StoryPanelProps> = ({ currentChapter, totalChapters }) => {
  const {
    currentChapterIndex,
    isPlaying,
    isMuted,
    nextChapter,
    prevChapter,
    togglePlay,
    toggleMute,
    setChapterIndex,
  } = useStoryStore();

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState<boolean>(false);

  const handleAnswerClick = (idx: number) => {
    setSelectedOption(idx);
    setShowAnswer(true);
  };

  return (
    <div className="space-y-4">
      {/* Chapter Progress Timeline Dots */}
      <div className="glass-panel p-3 rounded-2xl border border-slate-800 flex items-center justify-between gap-2 shadow-xl">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
          {Array.from({ length: totalChapters }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setChapterIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentChapterIndex === idx
                  ? 'w-8 bg-amber-400 ring-2 ring-amber-400/50'
                  : idx < currentChapterIndex
                  ? 'w-3 bg-cyan-400'
                  : 'w-3 bg-slate-800 hover:bg-slate-700'
              }`}
              title={`Chapter ${idx + 1}`}
            />
          ))}
        </div>

        {/* Playback & Audio Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant={isPlaying ? 'primary' : 'outline'}
            size="sm"
            onClick={togglePlay}
            className="rounded-xl flex items-center gap-1 text-xs"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play Story'}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={toggleMute}
            className="rounded-xl p-2"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-slate-500" /> : <Volume2 className="w-3.5 h-3.5 text-cyan-400" />}
          </Button>
        </div>
      </div>

      {/* Main Narrative Card */}
      <DraggableCard className="glass-panel p-5 rounded-3xl border border-slate-800 shadow-2xl space-y-4 text-slate-200">
        {/* Chapter Header */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <Badge variant="gold">
              Chapter {currentChapter.chapterNumber} of {totalChapters}
            </Badge>
            <div className="text-[10px] font-mono text-cyan-400 font-bold flex items-center gap-1">
              <Compass className="w-3 h-3" /> Elev: {currentChapter.elevationMeters.toLocaleString()}m • Dist: {currentChapter.distanceKm} km
            </div>
          </div>
          <h2 className="text-xl font-black text-white font-display leading-tight">{currentChapter.title}</h2>
          <p className="text-xs text-amber-300 font-medium">{currentChapter.subtitle}</p>
        </div>

        {/* Narrative Text */}
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800/80">
          {currentChapter.narrativeText}
        </p>

        {/* Hydro & Cultural Facts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 space-y-1">
            <div className="font-bold text-cyan-400 flex items-center gap-1 text-[11px]">
              <Sparkles className="w-3.5 h-3.5" /> Hydrology Science
            </div>
            <p className="text-[11px] text-slate-300 leading-normal">{currentChapter.hydroFact}</p>
          </div>

          <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/30 space-y-1">
            <div className="font-bold text-purple-400 flex items-center gap-1 text-[11px]">
              <Award className="w-3.5 h-3.5" /> Heritage & Culture
            </div>
            <p className="text-[11px] text-slate-300 leading-normal">{currentChapter.culturalFact}</p>
          </div>
        </div>

        {/* Checkpoint Knowledge Check Card */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Chapter Checkpoint Question
          </div>
          <p className="text-xs font-semibold text-white">{currentChapter.checkpointQuestion.question}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {currentChapter.checkpointQuestion.options.map((opt, idx) => {
              const isCorrect = idx === currentChapter.checkpointQuestion.correctIndex;
              const isSelected = selectedOption === idx;

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswerClick(idx)}
                  className={`p-2.5 rounded-xl text-xs text-left font-medium border transition-all flex items-center justify-between ${
                    showAnswer
                      ? isCorrect
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/60 font-bold'
                        : isSelected
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500/60'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-cyan-500/50'
                  }`}
                >
                  <span>{opt}</span>
                  {showAnswer && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                  {showAnswer && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {showAnswer && (
            <p className="text-[11px] text-emerald-400 bg-emerald-950/40 p-2 rounded-xl border border-emerald-800/60">
              {currentChapter.checkpointQuestion.explanation}
            </p>
          )}
        </div>

        {/* Next / Prev Chapter Controls */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <Button
            variant="outline"
            size="sm"
            onClick={prevChapter}
            disabled={currentChapterIndex === 0}
            className="rounded-xl flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </Button>

          <span className="text-xs font-mono text-slate-400">
            {currentChapterIndex + 1} / {totalChapters}
          </span>

          <Button
            variant="primary"
            size="sm"
            onClick={() => nextChapter(totalChapters)}
            className="rounded-xl flex items-center gap-1"
          >
            <span>Next Chapter</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </DraggableCard>
    </div>
  );
};
