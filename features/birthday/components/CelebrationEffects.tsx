'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { atmosphericGlowVariants } from '../animations/birthdayVariants';

export function CelebrationEffects() {
  const shouldReduceMotion = useReducedMotion();

  // Simple array of particles for visual feedback that respect performance constraints.
  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    left: `${(i * 17) % 100}%`,
    delay: (i * 0.3) % 4,
    duration: 3 + ((i * 1.5) % 5),
    scale: 0.5 + ((i * 2) % 1.5),
    color: i % 3 === 0 ? 'bg-[#FF4D8D]' : i % 3 === 1 ? 'bg-[#7C3AED]' : 'bg-[#FFD166]',
  }));

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
      {/* Background radial soft glows */}
      <motion.div
        variants={shouldReduceMotion ? {} : atmosphericGlowVariants}
        animate="animate"
        className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-[#7C3AED]/[0.04] rounded-full blur-[100px]"
      />
      <motion.div
        variants={shouldReduceMotion ? {} : atmosphericGlowVariants}
        animate="animate"
        className="absolute bottom-1/3 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-[#FF4D8D]/[0.04] rounded-full blur-[120px]"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#FF4D8D]/[0.01] to-[#7C3AED]/[0.01]" />

      {/* Floating decorative particles */}
      {!shouldReduceMotion && (
        <div className="absolute inset-0 z-0">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ y: '105vh', opacity: 0 }}
              animate={{
                y: '-10vh',
                opacity: [0, 0.7, 0.7, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: 'easeInOut',
              }}
              style={{
                left: p.left,
                scale: p.scale,
              }}
              className={`absolute w-1.5 h-1.5 rounded-full ${p.color} blur-[0.5px]`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
