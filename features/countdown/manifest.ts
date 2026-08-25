import { FeatureManifest } from '@/types/navigation';
import { Timer } from 'lucide-react';

export const CountdownManifest: FeatureManifest = {
  id: 'countdown',
  slug: 'countdown',
  version: '1.0.0',
  title: 'Countdown',
  description: 'Countdown to special moments',
  order: 16,
  icon: Timer,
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
    estimatedDuration: '15s',
    category: 'celebration',
  },
};
