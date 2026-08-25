// features/intro/components/IntroBackground.tsx
import { motion } from 'framer-motion';
import { fadeVariant } from '@/features/intro/animations/introVariants';

/**
 * Simple soft radial glow background. It stays static on SSR to avoid hydration mismatches.
 * The animation (very subtle opacity pulse) runs only on the client after mount.
 */
export function IntroBackground() {
  return (
    <motion.div
      className="absolute inset-0 bg-gradient-radial from-[#ff4d8d33] to-[#09090b]"
      variants={fadeVariant}
      initial="hidden"
      animate="visible"
      transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
    />
  );
}
