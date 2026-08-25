// features/intro/animations/introVariants.ts
import { Variants } from 'framer-motion';

export const fadeVariant: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  },
  exit: { 
    opacity: 0, 
    y: -10,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  },
};

export const textRevealVariant: Variants = {
  hidden: { opacity: 0, filter: 'blur(4px)', y: 10 },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    filter: 'blur(4px)',
    y: -10,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export const scrollHintVariant: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: [0, -8, 0],
    transition: {
      y: {
        repeat: Infinity,
        duration: 2.0,
        ease: 'easeInOut',
      },
      opacity: {
        duration: 1.0,
        ease: 'easeOut',
      }
    },
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};
