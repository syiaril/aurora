import { Variants } from 'framer-motion';

// Collection container — stagger children entrance
export const collectionContainerVariants: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

// Individual card entrance
export const cardItemVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2 },
  },
};

// Player panel — cinematic open/close
export const playerVariants: Variants = {
  initial: { opacity: 0, y: 24, scale: 0.98 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -16,
    scale: 0.98,
    transition: { duration: 0.4, ease: 'easeIn' },
  },
};

// Reduced-motion safe fallback
export const reducedMotionVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

// Waveform bar animation
export const waveformBarVariants: Variants = {
  idle: {
    scaleY: 0.3,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
  playing: (i: number) => ({
    scaleY: [0.3, 0.8 + Math.sin(i * 0.7) * 0.2, 0.4, 1, 0.3],
    transition: {
      duration: 1.2 + (i % 3) * 0.2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  }),
  paused: {
    scaleY: 0.4,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};
