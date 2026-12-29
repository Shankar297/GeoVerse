import React from 'react';
import { PageContainer } from '../components/layout/page-container';
import { UserProfileCard } from '../components/profile/user-profile-card';
import { AchievementCard } from '../components/profile/achievement-card';
import { MasteredEntitiesGrid } from '../components/profile/mastered-entities-grid';
import { useUserStore } from '../stores/userStore';
import { useGamificationStore } from '../stores/gamificationStore';
import { useSettingsStore } from '../stores/settingsStore';
import { Trophy, Settings, Volume2, VolumeX, Layers } from 'lucide-react';
import { Badge } from '../components/ui/badge';

export const ProfilePage: React.FC = () => {
  const { profile, updateProfileName, setAudienceLevel } = useUserStore();
  const { achievements } = useGamificationStore();
  const { soundEnabled, mapTheme, toggleSound, setMapTheme } = useSettingsStore();

  return (
    <PageContainer fullWidth>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
        {/* User Profile Card */}
        <UserProfileCard
          profile={profile}
          onUpdateName={updateProfileName}
          onSetAudienceLevel={setAudienceLevel}
        />

        {/* Mastered Entities Showcase */}
        <MasteredEntitiesGrid masteredEntities={profile.masteredEntities} />

        {/* Achievements Grid */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-400" /> Trophies & Achievements Showcase ({achievements.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((ach) => (
              <AchievementCard key={ach.id} achievement={ach} />
            ))}
          </div>
        </div>

        {/* Platform Settings & Preferences Control */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Settings className="w-4 h-4 text-cyan-400" /> Platform Sound & Map Preferences
            </h3>
            <Badge variant="cyan">Settings</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Audio Toggle */}
            <div className="glass-card p-4 rounded-2xl border-slate-800 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
                  <span>Sound Effects & Chimes</span>
                </div>
                <div className="text-[11px] text-slate-400">Audio feedback for quiz answers and celebrations</div>
              </div>

              <button
                onClick={toggleSound}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  soundEnabled
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/60'
                    : 'bg-slate-900 text-slate-500 border-slate-800'
                }`}
              >
                {soundEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Map Theme Toggle */}
            <div className="glass-card p-4 rounded-2xl border-slate-800 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <span>Basemap Style Theme</span>
                </div>
                <div className="text-[11px] text-slate-400">Choose preferred MapLibre GL tile style</div>
              </div>

              <select
                value={mapTheme}
                onChange={(e) => setMapTheme(e.target.value as any)}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="dark">Dark Matter</option>
                <option value="satellite">Satellite</option>
                <option value="streets">Streets</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};
