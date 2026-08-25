import { Variants } from 'framer-motion';

// Soft pulse glow for background lighting
export const atmosphericGlowVariants: Variants = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [0.3, 0.45, 0.3],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// Container revealing contents sequentially
export const contentContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

// Cinematic smooth fade or slide reveal
export const cinematicRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.0,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// Exit transitions for clean overlays
export const fadeExitVariants: Variants = {
  exit: {
    opacity: 0,
    filter: 'blur(4px)',
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

// Reduced motion fallbacks (fades only, no position movement, no blur effects)
export const reducedMotionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.4 },
  },
};
