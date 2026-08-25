import { FeatureManifest } from '@/types/navigation';
import { Mail } from 'lucide-react';

export const LettersManifest: FeatureManifest = {
  id: 'letters',
  slug: 'letters',
  version: '1.0.0',
  title: 'Letters',
  description: 'Personal, cinematic letter correspondence.',
  order: 10,
  icon: Mail,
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
    emotionalPhase: 'love',
    estimatedDuration: '180s',
    category: 'story',
  },
};
