'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useExperience } from '@/providers/ExperienceProvider';

interface ExperienceGateProps {
  children: React.ReactNode;
}

/**
 * Gates application content behind the experience phase.
 * Children are only mounted and visible when phase === 'experience'.
 * This prevents Hero or any page content from flashing during loading/intro.
 */
export function ExperienceGate({ children }: ExperienceGateProps) {
  const { phase } = useExperience();

  return (
    <AnimatePresence>
      {phase === 'experience' && (
        <motion.div
          key="experience-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
          className="flex-1 flex flex-col w-full"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
