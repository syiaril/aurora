'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSegment } from '../types';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cinematicRevealVariants, fadeExitVariants, reducedMotionVariants } from '../animations/birthdayVariants';
import { ArrowRight } from 'lucide-react';

interface BirthdayMessageProps {
  message: MessageSegment;
  onNext: () => void;
}

export function BirthdayMessage({ message, onNext }: BirthdayMessageProps) {
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? reducedMotionVariants : cinematicRevealVariants;

  return (
    <div className="w-full max-w-lg mx-auto min-h-[300px] flex flex-col justify-between items-center text-center relative z-10 px-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={message.id}
          initial="hidden"
          animate="visible"
          exit={shouldReduceMotion ? 'exit' : 'exit'}
          variants={shouldReduceMotion ? reducedMotionVariants : { ...variants, ...fadeExitVariants }}
          className="flex-1 flex flex-col items-center justify-center space-y-6 py-6"
        >
          <h3 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
            {message.title}
          </h3>
          <p className="text-base sm:text-lg text-[#A1A1AA] font-light leading-relaxed max-w-md">
            {message.content}
          </p>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={onNext}
        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold tracking-[0.2em] text-[#FF4D8D] bg-[#FF4D8D]/10 hover:bg-[#FF4D8D]/20 border border-[#FF4D8D]/30 uppercase transition-all duration-300 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50 focus:ring-offset-2 mt-4"
        aria-label={`Go to next message: ${message.actionLabel || 'Next'}`}
      >
        <span>{message.actionLabel || 'Next'}</span>
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  );
}
