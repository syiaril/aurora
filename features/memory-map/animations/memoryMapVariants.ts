import { Variants } from 'framer-motion';

export const markerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      type: 'spring',
      damping: 20,
      stiffness: 100
    }
  },
  hover: {
    scale: 1.2,
    transition: {
      duration: 0.2
    }
  },
  active: {
    scale: 1.4,
    transition: {
      type: 'spring',
      damping: 15,
      stiffness: 200
    }
  }
};

export const detailVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: { 
    opacity: 0, 
    y: 10, 
    filter: 'blur(5px)',
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};
