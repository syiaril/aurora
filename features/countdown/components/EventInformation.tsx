'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { itemVariants } from '../animations/countdownVariants';
import { ACTIVE_EVENT } from '../constants/countdownData';

export function EventInformation() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={shouldReduceMotion ? {} : itemVariants}
      className="text-center space-y-4 max-w-2xl mx-auto px-6 mb-12"
    >
      <span className="text-xs font-semibold tracking-[0.2em] text-[#FF4D8D] uppercase">
        Anticipation
      </span>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white">
        {ACTIVE_EVENT.title}
      </h2>
      <p className="text-sm sm:text-base text-[#A1A1AA] font-light leading-relaxed max-w-lg mx-auto">
        {ACTIVE_EVENT.description}
      </p>
    </motion.div>
  );
}
