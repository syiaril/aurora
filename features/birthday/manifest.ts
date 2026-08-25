import { FeatureManifest } from '@/types/navigation';
import { Gift } from 'lucide-react';

export const BirthdayManifest: FeatureManifest = {
  id: 'birthday',
  slug: 'birthday',
  version: '1.0.0',
  title: 'Birthday',
  description: 'Birthday surprise celebration',
  order: 17,
  icon: Gift,
  enabled: true,
  hidden: true,
  preload: false,
  lazyLoad: true,
  requiresUnlock: true,
  unlockCondition: { type: 'date', date: '2026-08-22' },
  showInNavigation: false,
  showInProgress: false,
  allowDeepLink: false,
  animationPreset: 'zoom',
  themeVariant: 'birthday',
  metadata: {
    emotionalPhase: 'celebration',
    estimatedDuration: '90s',
    category: 'celebration',
  },
};
