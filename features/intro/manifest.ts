// features/intro/manifest.ts
import { FeatureManifest } from '@/types/navigation';
import { Sparkles } from 'lucide-react';

export const IntroManifest: FeatureManifest = {
  id: 'intro',
  slug: 'intro',
  version: '1.0.0',
  title: 'Intro',
  description: 'Introduction and welcome sequence',
  order: 1,
  icon: Sparkles,
  enabled: true,
  hidden: false,
  preload: true,
  lazyLoad: false,
  requiresUnlock: false,
  unlockCondition: null,
  showInNavigation: false,
  showInProgress: true,
  allowDeepLink: false,
  animationPreset: 'fade',
  themeVariant: 'default',
  metadata: { 
    emotionalPhase: 'curiosity', 
    estimatedDuration: '10s', 
    category: 'story' 
  },
};
