'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ReasonData } from '../types';
import { cardContentVariants, cardItemVariants } from '../animations/reasonVariants';

interface ReasonCardProps {
  data: ReasonData;
  isActive: boolean;
  isCompleted: boolean;
}

export function ReasonCard({ data, isActive }: ReasonCardProps) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center text-center px-6 w-full max-w-3xl mx-auto min-h-[50vh]"
      variants={cardContentVariants}
      initial="initial"
      animate="animate"
      aria-current={isActive ? 'true' : undefined}
      role="article"
      aria-label={`Reason ${data.number} of 50`}
    >
      {/* Reason Number */}
      <motion.span
        variants={cardItemVariants}
        className="text-sm font-medium tracking-[0.25em] text-[#FF4D8D]/60 uppercase mb-6 block font-mono"
      >
        Reason {data.number.toString().padStart(2, '0')}
      </motion.span>

      {/* Decorative Line */}
      <motion.div
        variants={cardItemVariants}
        className="w-8 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent mb-8"
      />

      {/* Reason Content */}
      <motion.p
        variants={cardItemVariants}
        className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-snug max-w-2xl mx-auto"
      >
        {data.content}
      </motion.p>

      {/* Subtle Bottom Glow */}
      <motion.div
        variants={cardItemVariants}
        className="mt-10 w-16 h-px bg-gradient-to-r from-transparent via-[#FF4D8D]/20 to-transparent"
      />
    </motion.div>
  );
}
