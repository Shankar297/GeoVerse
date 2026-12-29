import { describe, it, expect } from 'vitest';
import { useUserStore } from '../stores/userStore';
import { useSettingsStore } from '../stores/settingsStore';

describe('User Profile & Settings Store State', () => {
  it('initializes default profile and updates name correctly', () => {
    const userStore = useUserStore.getState();
    expect(userStore.profile.name).toBe('Explorer Alex');
    expect(userStore.profile.level).toBe(7);

    userStore.updateProfileName('Explorer Jordan');
    expect(useUserStore.getState().profile.name).toBe('Explorer Jordan');
  });

  it('updates audience level mode correctly', () => {
    const userStore = useUserStore.getState();
    userStore.setAudienceLevel('exams');
    expect(useUserStore.getState().profile.audienceLevel).toBe('exams');
  });

  it('manages sound and map settings correctly', () => {
    const settings = useSettingsStore.getState();
    expect(settings.soundEnabled).toBe(true);

    settings.toggleSound();
    expect(useSettingsStore.getState().soundEnabled).toBe(false);

    settings.setMapTheme('satellite');
    expect(useSettingsStore.getState().mapTheme).toBe('satellite');
  });
});
