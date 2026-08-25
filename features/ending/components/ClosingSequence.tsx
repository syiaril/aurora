'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ClosingSequenceProps {
  message: string;
  onComplete: () => void;
}

export function ClosingSequence({ message, onComplete }: ClosingSequenceProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 6000); // Display closing statement for 6 seconds, then proceed to credits

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center text-center max-w-lg px-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="relative mb-6"
      >
        <div className="absolute inset-0 bg-[#FF4D8D]/20 blur-[30px] rounded-full" />
        <Heart className="w-12 h-12 text-[#FF4D8D] relative z-10 animate-pulse" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.8 }}
        className="text-2xl sm:text-3xl font-light text-white tracking-wide"
      >
        {message}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1.5, delay: 2 }}
        className="w-12 h-[1px] bg-white/50"
      />
    </div>
  );
}
