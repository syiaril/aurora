'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LETTERS } from '../constants/lettersData';
import { LetterCard } from './LetterCard';
import { collectionContainerVariants, reducedMotionVariants } from '../animations/letterVariants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function LetterCollection() {
  const shouldReduceMotion = useReducedMotion();
  const containerVariants = shouldReduceMotion ? reducedMotionVariants : collectionContainerVariants;

  return (
    <div className="w-full">
      {/* Section intro text */}
      <div className="text-center mb-10">
        <p className="text-sm text-white/40 leading-relaxed max-w-lg mx-auto">
          These letters hold what words alone could never fully carry. Take your time.
        </p>
      </div>

      {/* Cards grid */}
      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {[...LETTERS].sort((a, b) => a.order - b.order).map((letter) => (
          <LetterCard key={letter.id} letter={letter} />
        ))}
      </motion.div>
    </div>
  );
}
