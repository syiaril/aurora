/**
 * Project Aurora — Global Settings
 * Feature flags and app-wide configuration.
 * These values will eventually be fetched from Supabase.
 */

import type { FeatureFlags } from '@/types/navigation';

export const GLOBAL_SETTINGS: FeatureFlags = {
  enableMusic: true,
  enableConfetti: true,
  enableBirthdayMode: false,
  enableSecretRoom: true,
  maintenanceMode: false,
  debugMode: false,
} as const;

export const AUDIO_SETTINGS = {
  defaultVolume: 0.5,
  fadeInDuration: 2000,
  fadeOutDuration: 1000,
  storageKey: 'aurora-audio-state',
} as const;
