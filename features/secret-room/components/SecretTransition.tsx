'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { SectionTransition } from '@/components/layout/SectionTransition';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function SecretTransition() {
  const shouldReduceMotion = useReducedMotion();

  const handleScrollToCountdown = () => {
    const countdownSection = document.getElementById('countdown');
    if (countdownSection) {
      countdownSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full py-24 flex justify-center items-center border-t border-white/5 mt-16">
      <SectionTransition className="items-center max-w-lg text-center px-6">
        <h3 className="text-xl md:text-2xl font-light text-white/80 mb-4">
          The Clock Awaits
        </h3>
        <p className="text-sm text-white/40 leading-relaxed mb-10 font-light">
          You&apos;ve uncovered the hidden chamber. Now, the countdown to our next chapter begins.
        </p>

        <button
          onClick={handleScrollToCountdown}
          className="inline-flex flex-col items-center justify-center gap-3 text-[#7C3AED]/80 hover:text-[#7C3AED] transition-colors group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]/50 rounded-xl p-2"
          aria-label="Continue to Countdown section"
        >
          <span className="text-sm font-medium tracking-widest uppercase">
            Continue to Countdown
          </span>
          <motion.div
            animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-10 h-10 rounded-full border border-[#7C3AED]/30 flex items-center justify-center bg-[#7C3AED]/10 group-hover:bg-[#7C3AED]/20 transition-colors"
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </button>
      </SectionTransition>
    </div>
  );
}
