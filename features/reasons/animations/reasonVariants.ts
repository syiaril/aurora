import { Variants } from 'framer-motion';

/**
 * Card slide transition — directional enter/exit based on navigation direction.
 * Uses the same spring convention as the wrapped section but with gentler motion
 * to match the intimate, reflective pacing of this section.
 */
export const cardSlideVariants: Variants = {
  initial: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.96,
  }),
  animate: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 20,
      mass: 1,
    },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 80 : -80,
    opacity: 0,
    scale: 0.96,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 20,
      mass: 1,
    },
  }),
};

/**
 * Staggered content reveal within a card.
 */
export const cardContentVariants: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 20,
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

/**
 * Individual content item within a card (number, text, etc).
 */
export const cardItemVariants: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 20,
    },
  },
};

/**
 * Reduced motion variants — simple opacity fade with no movement.
 */
export const reducedMotionCardVariants: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.3 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};
