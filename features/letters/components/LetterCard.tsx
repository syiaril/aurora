'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Letter } from '../types';
import { useLetters } from '../context/LettersProvider';
import { collectionItemVariants } from '../animations/letterVariants';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { reducedMotionVariants } from '../animations/letterVariants';

interface Props {
  letter: Letter;
}

export function LetterCard({ letter }: Props) {
  const { setActiveLetterId, readingProgress } = useLetters();
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? reducedMotionVariants : collectionItemVariants;

  const progress = readingProgress[letter.id] ?? 0;
  const hasStarted = progress > 0;

  return (
    <motion.button
      variants={variants}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.02, y: -4 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      onClick={() => setActiveLetterId(letter.id)}
      aria-label={`Open letter: ${letter.title}`}
      className="group relative w-full text-left rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-[#FF4D8D]/30 hover:bg-[#FF4D8D]/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50"
    >
      {/* Envelope icon / letter number */}
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs font-medium tracking-[0.25em] text-[#FF4D8D]/40 uppercase">
          Letter {String(letter.order).padStart(2, '0')}
        </span>
        {hasStarted && (
          <span className="text-xs text-[#FF4D8D]/60 tracking-wide">
            {progress < 95 ? `${Math.round(progress)}% read` : '✓ Read'}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-white/90 group-hover:text-white transition-colors duration-200 leading-snug mb-2">
        {letter.title}
      </h3>

      {/* Subtitle */}
      {letter.subtitle && (
        <p className="text-sm text-white/40 leading-relaxed">{letter.subtitle}</p>
      )}

      {/* Progress bar */}
      {hasStarted && (
        <div className="mt-4 h-0.5 w-full bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#FF4D8D]/60 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Hover accent */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FF4D8D]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl" />
    </motion.button>
  );
}
