import { Variants } from 'framer-motion';

export const heroContainerVariant: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2, // Small delay before text starts appearing
    },
  },
};

export const textRevealVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.2, // Cinematic transition: 800ms - 1500ms
      ease: 'easeOut',
    },
  },
};

export const backgroundMotionVariant: Variants = {
  initial: {
    scale: 1,
    opacity: 0.3,
  },
  animate: {
    scale: 1.05,
    opacity: 0.5,
    transition: {
      duration: 8, // Long atmospheric motion
      ease: 'easeInOut',
      repeat: Infinity,
      repeatType: 'reverse',
    },
  },
};
