/**
 * Project Aurora — Navigation Types
 * Strongly typed navigation and section registry interfaces.
 */

import type { LucideIcon } from 'lucide-react';
import type { ThemeVariant } from '@/constants/theme';

/** Feature manifest — the public contract each feature exposes */
export interface FeatureManifest {
  id: string;
  slug: string;
  version: string;
  title: string;
  description: string;
  order: number;
  icon: LucideIcon;
  enabled: boolean;
  hidden: boolean;
  preload: boolean;
  lazyLoad: boolean;
  requiresUnlock: boolean;
  unlockCondition: UnlockCondition | null;
  showInNavigation: boolean;
  showInProgress: boolean;
  allowDeepLink: boolean;
  animationPreset: AnimationPreset;
  themeVariant: ThemeVariant;
  metadata: FeatureMetadata;
}

export interface FeatureMetadata {
  emotionalPhase: EmotionalPhase;
  estimatedDuration: string;
  category: FeatureCategory;
}

export type EmotionalPhase =
  | 'curiosity'
  | 'comfort'
  | 'happiness'
  | 'nostalgia'
  | 'surprise'
  | 'excitement'
  | 'love'
  | 'celebration'
  | 'gratitude';

export type FeatureCategory =
  | 'story'
  | 'memory'
  | 'interaction'
  | 'surprise'
  | 'celebration'
  | 'system';

export type AnimationPreset =
  | 'fade'
  | 'slide'
  | 'scale'
  | 'zoom'
  | 'parallax'
  | 'reveal'
  | 'stagger';

export type UnlockCondition =
  | { type: 'date'; date: string }
  | { type: 'passcode'; code: string }
  | { type: 'game'; gameId: string }
  | { type: 'scroll'; sectionId: string }
  | { type: 'manual' };

/** Navigation item derived from a FeatureManifest */
export interface NavigationItem {
  id: string;
  label: string;
  icon: LucideIcon;
  order: number;
  href: string;
}

/** Feature flag states for conditional rendering */
export interface FeatureFlags {
  enableMusic: boolean;
  enableConfetti: boolean;
  enableBirthdayMode: boolean;
  enableSecretRoom: boolean;
  maintenanceMode: boolean;
  debugMode: boolean;
}
