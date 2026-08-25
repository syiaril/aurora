import { FeatureManifest } from '@/types/navigation';
import { Lock } from 'lucide-react';

export const SecretRoomManifest: FeatureManifest = {
  id: 'secret-room',
  slug: 'secret-room',
  version: '1.0.0',
  title: 'Secret Room',
  description: 'Hidden unlockable area',
  order: 15,
  icon: Lock,
  enabled: true,
  hidden: true,
  preload: false,
  lazyLoad: true,
  requiresUnlock: true,
  unlockCondition: { type: 'manual' },
  showInNavigation: false,
  showInProgress: false,
  allowDeepLink: false,
  animationPreset: 'reveal',
  themeVariant: 'secret',
  metadata: {
    emotionalPhase: 'surprise',
    estimatedDuration: '60s',
    category: 'surprise',
  },
};
