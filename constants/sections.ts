/**
 * Project Aurora — Section Registry
 * Single source of truth for all application sections.
 * Navigation, progress, scroll spy, and deep linking all consume this registry.
 */

import {
  Home,
  Compass,
  Clock,
  Image,
  MapPin,
  BarChart3,
  Heart,
} from 'lucide-react';
import type { FeatureManifest, NavigationItem } from '@/types/navigation';
import { LoadingManifest } from '@/features/loading/manifest';
import { IntroManifest } from '@/features/intro/manifest';
import { GamesManifest } from '@/features/mini-games/manifest';
import { LettersManifest } from '@/features/letters/manifest';
import { VoiceManifest } from '@/features/voice-messages/manifest';
import { VideoMemoriesManifest } from '@/features/video-memories/manifest';
import { AIChatManifest } from '@/features/ai-chat/manifest';
import { TimeCapsuleManifest } from '@/features/time-capsule/manifest';
import { SecretRoomManifest } from '@/features/secret-room/manifest';
import { CountdownManifest } from '@/features/countdown/manifest';
import { BirthdayManifest } from '@/features/birthday/manifest';
import { EndingManifest } from '@/features/ending/manifest';

export const SECTION_REGISTRY: FeatureManifest[] = [
  LoadingManifest,
  IntroManifest,
  {
    id: 'hero',
    slug: 'hero',
    version: '1.0.0',
    title: 'Home',
    description: 'Hero section and main landing',
    order: 2,
    icon: Home,
    enabled: true,
    hidden: false,
    preload: true,
    lazyLoad: false,
    requiresUnlock: false,
    unlockCondition: null,
    showInNavigation: true,
    showInProgress: true,
    allowDeepLink: true,
    animationPreset: 'scale',
    themeVariant: 'default',
    metadata: { emotionalPhase: 'curiosity', estimatedDuration: '15s', category: 'story' },
  },
  {
    id: 'journey',
    slug: 'journey',
    version: '1.0.0',
    title: 'Journey',
    description: 'Our story together',
    order: 3,
    icon: Compass,
    enabled: true,
    hidden: false,
    preload: false,
    lazyLoad: true,
    requiresUnlock: false,
    unlockCondition: null,
    showInNavigation: true,
    showInProgress: true,
    allowDeepLink: true,
    animationPreset: 'slide',
    themeVariant: 'default',
    metadata: { emotionalPhase: 'comfort', estimatedDuration: '30s', category: 'story' },
  },
  {
    id: 'timeline',
    slug: 'timeline',
    version: '1.0.0',
    title: 'Timeline',
    description: 'Relationship milestones',
    order: 4,
    icon: Clock,
    enabled: true,
    hidden: false,
    preload: false,
    lazyLoad: true,
    requiresUnlock: false,
    unlockCondition: null,
    showInNavigation: false,
    showInProgress: true,
    allowDeepLink: true,
    animationPreset: 'stagger',
    themeVariant: 'default',
    metadata: { emotionalPhase: 'nostalgia', estimatedDuration: '45s', category: 'memory' },
  },
  {
    id: 'gallery',
    slug: 'gallery',
    version: '1.0.0',
    title: 'Gallery',
    description: 'Photo and video memories',
    order: 5,
    icon: Image,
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
    metadata: { emotionalPhase: 'happiness', estimatedDuration: '60s', category: 'memory' },
  },
  {
    id: 'memory-map',
    slug: 'memory-map',
    version: '1.0.0',
    title: 'Memory Map',
    description: 'Locations with special meaning',
    order: 6,
    icon: MapPin,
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
    themeVariant: 'default',
    metadata: { emotionalPhase: 'nostalgia', estimatedDuration: '30s', category: 'memory' },
  },
  {
    id: 'wrapped',
    slug: 'wrapped',
    version: '1.0.0',
    title: 'Wrapped',
    description: 'Relationship statistics wrapped',
    order: 7,
    icon: BarChart3,
    enabled: true,
    hidden: false,
    preload: false,
    lazyLoad: true,
    requiresUnlock: false,
    unlockCondition: null,
    showInNavigation: false,
    showInProgress: true,
    allowDeepLink: true,
    animationPreset: 'stagger',
    themeVariant: 'default',
    metadata: { emotionalPhase: 'happiness', estimatedDuration: '45s', category: 'interaction' },
  },
  {
    id: 'reasons',
    slug: 'reasons',
    version: '1.0.0',
    title: 'Reasons',
    description: 'Reasons why I love you',
    order: 8,
    icon: Heart,
    enabled: true,
    hidden: false,
    preload: false,
    lazyLoad: true,
    requiresUnlock: false,
    unlockCondition: null,
    showInNavigation: false,
    showInProgress: true,
    allowDeepLink: true,
    animationPreset: 'reveal',
    themeVariant: 'default',
    metadata: { emotionalPhase: 'love', estimatedDuration: '60s', category: 'story' },
  },
  GamesManifest,
  LettersManifest,
  VoiceManifest,
  VideoMemoriesManifest,
  AIChatManifest,
  TimeCapsuleManifest,
  SecretRoomManifest,
  CountdownManifest,
  BirthdayManifest,
  EndingManifest,
];

/** Dynamic modifier check to unlock Birthday in registry queries */
function getModifiedRegistry(): FeatureManifest[] {
  if (typeof window !== 'undefined' && sessionStorage.getItem('aurora_birthday_unlocked') === 'true') {
    return SECTION_REGISTRY.map((section) => {
      if (section.id === 'birthday') {
        return {
          ...section,
          hidden: false,
          showInNavigation: true,
          showInProgress: true,
        };
      }
      return section;
    });
  }
  return SECTION_REGISTRY;
}

/** Get only sections visible in navigation */
export function getNavigationSections(): NavigationItem[] {
  return getModifiedRegistry()
    .filter((section) => section.showInNavigation && section.enabled && !section.hidden)
    .sort((a, b) => a.order - b.order)
    .map((section) => ({
      id: section.id,
      label: section.title,
      icon: section.icon,
      order: section.order,
      href: `#${section.slug}`,
    }));
}

/** Get all visible sections for progress tracking */
export function getProgressSections(): FeatureManifest[] {
  return getModifiedRegistry()
    .filter((section) => section.showInProgress && section.enabled && !section.hidden)
    .sort((a, b) => a.order - b.order);
}

/** Get a section by its ID */
export function getSectionById(id: string): FeatureManifest | undefined {
  return getModifiedRegistry().find((section) => section.id === id);
}

/** Get enabled and visible sections */
export function getVisibleSections(): FeatureManifest[] {
  return getModifiedRegistry()
    .filter((section) => section.enabled && !section.hidden)
    .sort((a, b) => a.order - b.order);
}
