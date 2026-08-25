// features/timeline/animations/timelineVariants.ts
import { Variants } from 'framer-motion';

export const timelineContainerVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

export const timelineCardVariantLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -30,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 1.2, // Cinematic pacing: 800ms - 1500ms
      ease: 'easeOut',
    },
  },
};

export const timelineCardVariantRight: Variants = {
  hidden: {
    opacity: 0,
    x: 30,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 1.2, // Cinematic pacing: 800ms - 1500ms
      ease: 'easeOut',
    },
  },
};

export const timelineLineVariant: Variants = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: {
      duration: 1.5,
      ease: 'easeInOut',
    },
  },
};
