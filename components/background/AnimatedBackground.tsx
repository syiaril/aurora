'use client';

import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Animated ambient background with slow-moving gradients and floating blurred lights.
 * GPU-accelerated using only opacity and transform.
 * Respects prefers-reduced-motion.
 */
export const AnimatedBackground = memo(function AnimatedBackground() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className="fixed inset-0 pointer-events-none -z-50 overflow-hidden bg-[#09090B]">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#FF4D8D]/10 rounded-full blur-[128px]" />
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-[#7C3AED]/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-[#FFD166]/8 rounded-full blur-[140px]" />
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden bg-[#09090B]"
      style={{ zIndex: -50 }}
      aria-hidden="true"
    >
      {/* Primary gradient — slow drift top-left */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-[#FF4D8D]/12 blur-[128px]"
        animate={{
          x: ['-10%', '5%', '-10%'],
          y: ['-5%', '8%', '-5%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ top: '-10%', left: '-5%' }}
      />

      {/* Secondary gradient — slow drift center-right */}
      <motion.div
        className="absolute w-[450px] h-[450px] rounded-full bg-[#7C3AED]/12 blur-[128px]"
        animate={{
          x: ['5%', '-8%', '5%'],
          y: ['0%', '-6%', '0%'],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ top: '40%', right: '-8%' }}
      />

      {/* Accent gradient — subtle bottom center */}
      <motion.div
        className="absolute w-[350px] h-[350px] rounded-full bg-[#FFD166]/8 blur-[140px]"
        animate={{
          x: ['-3%', '6%', '-3%'],
          y: ['0%', '-4%', '0%'],
          opacity: [0.6, 0.9, 0.6],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ bottom: '5%', left: '25%' }}
      />

      {/* Floating small light particle 1 */}
      <motion.div
        className="absolute w-2 h-2 rounded-full bg-[#FF4D8D]/30"
        animate={{
          y: [0, -60, 0],
          x: [0, 20, 0],
          opacity: [0.2, 0.6, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ top: '30%', left: '15%' }}
      />

      {/* Floating small light particle 2 */}
      <motion.div
        className="absolute w-1.5 h-1.5 rounded-full bg-[#7C3AED]/30"
        animate={{
          y: [0, -40, 0],
          x: [0, -15, 0],
          opacity: [0.15, 0.5, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        style={{ top: '60%', right: '20%' }}
      />

      {/* Floating small light particle 3 */}
      <motion.div
        className="absolute w-1 h-1 rounded-full bg-[#FFD166]/25"
        animate={{
          y: [0, -30, 0],
          x: [0, 10, 0],
          opacity: [0.1, 0.4, 0.1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 4,
        }}
        style={{ top: '75%', left: '60%' }}
      />
    </div>
  );
});
