import { FeatureManifest } from '@/types/navigation';
import { MessageCircle } from 'lucide-react';

export const AIChatManifest: FeatureManifest = {
  id: 'ai-chat',
  slug: 'ai-chat',
  version: '1.0.0',
  title: 'Chat',
  description: 'AI companion chat — an interactive conversation within the Aurora narrative.',
  order: 13,
  icon: MessageCircle,
  enabled: true,
  hidden: false,
  preload: false,
  lazyLoad: true,
  requiresUnlock: false,
  unlockCondition: null,
  showInNavigation: false,
  showInProgress: true,
  allowDeepLink: true,
  animationPreset: 'slide',
  themeVariant: 'default',
  metadata: {
    emotionalPhase: 'comfort',
    estimatedDuration: '120s',
    category: 'interaction',
  },
};
