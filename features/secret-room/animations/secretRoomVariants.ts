import { Variants } from 'framer-motion';

export const shakeVariant: Variants = {
  shake: {
    x: [-10, 10, -10, 10, -5, 5, 0],
    transition: {
      duration: 0.4,
      ease: 'easeInOut',
    },
  },
  idle: {
    x: 0,
  },
};

export const containerVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
      staggerChildren: 0.15,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.5,
      ease: 'easeInOut',
    },
  },
};

export const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1], // Custom cinematic cubic-bezier
    },
  },
};

export const entranceVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: {
      duration: 0.5,
      ease: 'easeInOut',
    },
  },
};

export const clipPathRevealVariant: Variants = {
  hidden: {
    clipPath: 'circle(0% at 50% 50%)',
  },
  visible: {
    clipPath: 'circle(150% at 50% 50%)',
    transition: {
      duration: 1.5,
      ease: [0.76, 0, 0.24, 1], // Easing curve for cinematic reveal
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.6,
      ease: 'easeInOut',
    },
  },
};
