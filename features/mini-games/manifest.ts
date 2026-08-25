import { FeatureManifest } from '@/types/navigation';
import { Gamepad2 } from 'lucide-react';

export const GamesManifest: FeatureManifest = {
  id: 'games',
  slug: 'games',
  version: '1.0.0',
  title: 'Games',
  description: 'Interactive mini-games',
  order: 9,
  icon: Gamepad2,
  enabled: true,
  hidden: false,
  preload: false,
  lazyLoad: true,
  requiresUnlock: false,
  unlockCondition: null,
  showInNavigation: true,
  showInProgress: true,
  allowDeepLink: true,
  animationPreset: 'scale',
  themeVariant: 'default',
  metadata: {
    emotionalPhase: 'excitement',
    estimatedDuration: '120s',
    category: 'interaction',
  },
};
