// features/intro/components/WelcomeText.tsx
import { motion } from 'framer-motion';
import { useExperience } from '@/providers/ExperienceProvider';
import { introContent } from '@/features/intro/constants/introContent';
import { textRevealVariant } from '@/features/intro/animations/introVariants';

export function WelcomeText() {
  const { phase } = useExperience();
  if (phase !== 'intro') return null;

  return (
    <motion.div
      variants={textRevealVariant}
      initial="hidden"
      animate="visible"
      className="text-center text-4xl md:text-6xl font-medium leading-tight"
      style={{ whiteSpace: 'pre-line' }}
    >
      {introContent.welcome}
    </motion.div>
  );
}
