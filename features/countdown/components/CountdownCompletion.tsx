'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useAudio } from '@/providers/AudioProvider';
import { revealVariants } from '../animations/countdownVariants';

export function CountdownCompletion() {
  const shouldReduceMotion = useReducedMotion();
  const { playSFX } = useAudio();

  const handleScrollToBirthday = () => {
    // Attempt to play click SFX if registered/available
    try {
      playSFX('click');
    } catch {
      // Fallback if audio system is not fully mounted or has no click SFX
    }

    const birthdaySection = document.getElementById('birthday');
    if (birthdaySection) {
      birthdaySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      variants={shouldReduceMotion ? {} : revealVariants}
      className="flex flex-col items-center justify-center text-center space-y-6 max-w-lg mx-auto px-6 py-12"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-[#FF4D8D]/30 blur-[40px] rounded-full" />
        <span className="relative inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest text-[#FF4D8D] bg-[#FF4D8D]/10 border border-[#FF4D8D]/30 uppercase animate-pulse">
          Celebration Unlocked
        </span>
      </div>

      <h3 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
        The Moment Has Arrived
      </h3>
      <p className="text-sm text-[#A1A1AA] font-light leading-relaxed max-w-sm">
        The wait is finally over. The celebration has begun. Click below to step into the birthday surprise.
      </p>

      <button
        onClick={handleScrollToBirthday}
        className="inline-flex flex-col items-center justify-center gap-3 text-[#FF4D8D] hover:text-[#FF4D8D]/80 transition-colors group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50 rounded-xl p-2 mt-4"
        aria-label="Proceed to the Birthday celebration"
      >
        <span className="text-xs font-semibold tracking-[0.2em] uppercase">
          Enter Celebration
        </span>
        <motion.div
          animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-10 h-10 rounded-full border border-[#FF4D8D]/30 flex items-center justify-center bg-[#FF4D8D]/10 group-hover:bg-[#FF4D8D]/20 transition-colors shadow-[0_0_15px_rgba(255,77,141,0.15)]"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </button>
    </motion.div>
  );
}
