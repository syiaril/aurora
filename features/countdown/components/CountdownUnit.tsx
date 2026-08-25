'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { unitVariants } from '../animations/countdownVariants';

interface CountdownUnitProps {
  value: number;
  label: string;
}

export function CountdownUnit({ value, label }: CountdownUnitProps) {
  const shouldReduceMotion = useReducedMotion();
  const formattedValue = value.toString().padStart(2, '0');

  return (
    <motion.div
      variants={shouldReduceMotion ? {} : unitVariants}
      className="flex flex-col items-center justify-center p-4 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-md min-w-[75px] sm:min-w-[100px] md:min-w-[120px] shadow-lg relative group overflow-hidden"
    >
      {/* Background soft glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <span
        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight tabular-nums"
        aria-label={`${value} ${label}`}
      >
        {formattedValue}
      </span>
      <span className="text-[10px] sm:text-xs font-medium tracking-widest text-[#A1A1AA] uppercase mt-2 sm:mt-3">
        {label}
      </span>
    </motion.div>
  );
}
