import { FeatureManifest } from '@/types/navigation';
import { Video } from 'lucide-react';

export const VideoMemoriesManifest: FeatureManifest = {
  id: 'videos',
  slug: 'videos',
  version: '1.0.0',
  title: 'Videos',
  description: 'Cinematic video memories and cherished moments.',
  order: 12,
  icon: Video,
  enabled: true,
  hidden: false,
  preload: false,
  lazyLoad: true,
  requiresUnlock: false,
  unlockCondition: null,
  showInNavigation: true,
  showInProgress: true,
  allowDeepLink: true,
  animationPreset: 'zoom',
  themeVariant: 'default',
  metadata: {
    emotionalPhase: 'love',
    estimatedDuration: '180s',
    category: 'memory',
  },
};
