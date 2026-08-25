import { FeatureManifest } from '@/types/navigation';
import { Sparkles } from 'lucide-react';

export const LoadingManifest: FeatureManifest = {
  id: 'loading',
  slug: 'loading',
  version: '1.0.0',
  title: 'Loading',
  description: 'Initial loading screen experience',
  order: 0,
  icon: Sparkles,
  enabled: true,
  hidden: true,
  preload: true,
  lazyLoad: false,
  requiresUnlock: false,
  unlockCondition: null,
  showInNavigation: false,
  showInProgress: false,
  allowDeepLink: false,
  animationPreset: 'fade',
  themeVariant: 'default',
  metadata: { 
    emotionalPhase: 'curiosity', 
    estimatedDuration: '3s', 
    category: 'system' 
  },
};
