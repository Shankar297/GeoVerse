import React, { useEffect, useCallback } from 'react';
import { PageContainer } from '../components/layout/page-container';
import { MapStoryContainer } from '../components/story/map-story-container';
import { StoryPanel } from '../components/story/story-panel';
import { GANGA_STORY_CHAPTERS } from '../data/story/gangaStoryData';
import { useStoryStore } from '../stores/storyStore';
import { narrationService } from '../services/audio/narrationService';
import { Badge } from '../components/ui/badge';
import { Compass, Waves, Volume2 } from 'lucide-react';

export const StoryPage: React.FC = () => {
  const { currentChapterIndex, isPlaying, isMuted, nextChapter } = useStoryStore();
  const currentChapter = GANGA_STORY_CHAPTERS[currentChapterIndex] || GANGA_STORY_CHAPTERS[0];

  const handleSpeechEnd = useCallback(() => {
    if (useStoryStore.getState().isPlaying) {
      nextChapter(GANGA_STORY_CHAPTERS.length);
    }
  }, [nextChapter]);

  // Voice narration effect
  useEffect(() => {
    if (!isPlaying) {
      narrationService.stop();
      return;
    }

    narrationService.speak(
      currentChapter.narrationScript,
      handleSpeechEnd,
      isMuted
    );

    return () => {
      narrationService.stop();
    };
  }, [currentChapterIndex, isPlaying, isMuted, handleSpeechEnd, currentChapter]);

  return (
    <PageContainer fullWidth>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-5">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="cyan">🗺️ Phase 17 Map Story Engine</Badge>
              <Badge variant="gold">Voice Narration Documentary</Badge>
            </div>
            <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
              <Waves className="w-8 h-8 text-cyan-400 animate-pulse" /> Journey of the Ganga — Map Story Mode
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-800">
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>2,525 km River Trail • 6 Chapters</span>
          </div>
        </div>

        {/* Live Audio Narration Status HUD */}
        {isPlaying && (
          <div className="glass-panel p-3 rounded-2xl border-cyan-500/50 flex items-center justify-between bg-slate-950/90 shadow-xl">
            <div className="flex items-center gap-2 text-xs text-cyan-300 font-medium">
              <Volume2 className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>
                <strong>Voice Narration Playing:</strong> Chapter {currentChapter.chapterNumber} ({currentChapter.locationName})
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-4 bg-cyan-400 rounded-full animate-bounce" />
              <span className="w-1.5 h-6 bg-amber-400 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-3 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}

        {/* Main 3D Map Viewport and Narrative Panel Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 3D Map Viewport Column */}
          <div className="lg:col-span-7 h-[600px]">
            <MapStoryContainer currentChapter={currentChapter} />
          </div>

          {/* Narrative Story Panel Column */}
          <div className="lg:col-span-5 min-h-[600px]">
            <StoryPanel
              currentChapter={currentChapter}
              totalChapters={GANGA_STORY_CHAPTERS.length}
            />
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
