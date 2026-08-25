import { FeatureManifest } from '@/types/navigation';
import { Mic } from 'lucide-react';

export const VoiceManifest: FeatureManifest = {
  id: 'voice',
  slug: 'voice',
  version: '1.0.0',
  title: 'Voice Messages',
  description: 'Recorded memories that capture the intimacy and warmth of our story.',
  order: 11,
  icon: Mic,
  enabled: true,
  hidden: false,
  preload: false,
  lazyLoad: true,
  requiresUnlock: false,
  unlockCondition: null,
  showInNavigation: true,
  showInProgress: true,
  allowDeepLink: true,
  animationPreset: 'fade',
  themeVariant: 'default',
  metadata: {
    emotionalPhase: 'love',
    estimatedDuration: '120s',
    category: 'memory',
  },
};
