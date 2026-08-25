import { ANIMATION_CONFIG } from '@/constants';

export const LOADING_ANIMATIONS = {
  duration: {
    base: ANIMATION_CONFIG.duration.medium,
    long: ANIMATION_CONFIG.duration.slow,
    cinematic: ANIMATION_CONFIG.duration.cinematic,
  },
  easing: ANIMATION_CONFIG.easing.apple,
  exitDuration: 1.2,
} as const;
