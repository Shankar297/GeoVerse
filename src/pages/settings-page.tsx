import React from 'react';
import { PageContainer } from '../components/layout/page-container';
import { Settings, Moon, Volume2, Eye } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { useSettingsStore } from '../stores/settingsStore';

export const SettingsPage: React.FC = () => {
  const {
    theme,
    soundEnabled,
    reducedMotion,
    highContrast,
    setTheme,
    toggleSound,
    toggleReducedMotion,
    toggleHighContrast,
  } = useSettingsStore();

  return (
    <PageContainer>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-white font-display flex items-center gap-3">
          <Settings className="w-8 h-8 text-cyan-400" /> Platform Preferences
        </h1>
        <p className="text-xs text-slate-400 mt-1">Configure visual theme, audio effects, accessibility & map rendering.</p>
      </div>

      <div className="max-w-2xl space-y-5">
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Moon className="w-5 h-5 text-cyan-400" /> Visual Theme
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            {(['dark', 'light', 'system'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize border transition-all ${
                  theme === t
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                {t} Mode
              </button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Eye className="w-5 h-5 text-emerald-400" /> Accessibility & Motion
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-slate-200">High Contrast Mode</div>
                <div className="text-xs text-slate-400">Increase map & text contrast for readability</div>
              </div>
              <input
                type="checkbox"
                checked={highContrast}
                onChange={toggleHighContrast}
                className="w-5 h-5 accent-cyan-500 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-slate-200">Reduce Motion</div>
                <div className="text-xs text-slate-400">Minimize heavy 3D camera animations</div>
              </div>
              <input
                type="checkbox"
                checked={reducedMotion}
                onChange={toggleReducedMotion}
                className="w-5 h-5 accent-cyan-500 rounded cursor-pointer"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-purple-400" /> Sound & Audio
            </CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div>
              <div className="font-medium text-slate-200">Audio Feedback & Effects</div>
              <div className="text-xs text-slate-400">Play sound cues during quiz answers & achievements</div>
            </div>
            <input
              type="checkbox"
              checked={soundEnabled}
              onChange={toggleSound}
              className="w-5 h-5 accent-cyan-500 rounded cursor-pointer"
            />
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
};
