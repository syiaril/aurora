import { FeatureManifest } from '@/types/navigation';
import { Heart } from 'lucide-react';

export const EndingManifest: FeatureManifest = {
  id: 'ending',
  slug: 'ending',
  version: '1.0.0',
  title: 'Ending',
  description: 'Warm closing and farewell',
  order: 18,
  icon: Heart,
  enabled: true,
  hidden: false,
  preload: false,
  lazyLoad: true,
  requiresUnlock: false,
  unlockCondition: null,
  showInNavigation: false,
  showInProgress: true,
  allowDeepLink: false,
  animationPreset: 'fade',
  themeVariant: 'default',
  metadata: {
    emotionalPhase: 'gratitude',
    estimatedDuration: '60s',
    category: 'story',
  },
};
