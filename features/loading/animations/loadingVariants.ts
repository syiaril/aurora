import { Variants } from 'framer-motion';
import { LOADING_ANIMATIONS } from '../constants/animations';

export const fadeOverlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { 
      duration: LOADING_ANIMATIONS.duration.base, 
      ease: LOADING_ANIMATIONS.easing 
    }
  },
  exit: { 
    opacity: 0, 
    transition: { 
      duration: LOADING_ANIMATIONS.exitDuration, 
      ease: LOADING_ANIMATIONS.easing 
    }
  }
};

export const logoVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: { 
      duration: LOADING_ANIMATIONS.duration.long, 
      ease: LOADING_ANIMATIONS.easing 
    }
  },
};

export const textFadeVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: LOADING_ANIMATIONS.duration.base, 
      ease: LOADING_ANIMATIONS.easing 
    }
  },
  exit: { 
    opacity: 0, 
    y: -10, 
    transition: { 
      duration: LOADING_ANIMATIONS.duration.base, 
      ease: LOADING_ANIMATIONS.easing 
    }
  }
};
