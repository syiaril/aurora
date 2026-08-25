import { FeatureManifest } from '@/types/navigation';
import { Archive } from 'lucide-react';

export const TimeCapsuleManifest: FeatureManifest = {
  id: 'time-capsule',
  slug: 'time-capsule',
  version: '1.0.0',
  title: 'Time Capsule',
  description: 'Messages from the past to the future',
  order: 14,
  icon: Archive,
  enabled: true,
  hidden: false,
  preload: false,
  lazyLoad: true,
  requiresUnlock: false,
  unlockCondition: null,
  showInNavigation: false,
  showInProgress: true,
  allowDeepLink: true,
  animationPreset: 'fade',
  themeVariant: 'dream',
  metadata: {
    emotionalPhase: 'nostalgia',
    estimatedDuration: '30s',
    category: 'surprise',
  },
};
