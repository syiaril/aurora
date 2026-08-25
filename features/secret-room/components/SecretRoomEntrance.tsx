'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { entranceVariants } from '../animations/secretRoomVariants';

interface SecretRoomEntranceProps {
  onEnter: () => void;
}

export function SecretRoomEntrance({ onEnter }: SecretRoomEntranceProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={entranceVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="max-w-md w-full text-center flex flex-col items-center px-6 py-12 rounded-3xl border border-white/5 bg-[#18181B]/40 backdrop-blur-xl"
    >
      {/* Cinematic Lock Icon */}
      <motion.div
        animate={shouldReduceMotion ? {} : { y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="p-5 rounded-full border border-white/10 bg-white/[0.02] text-white/60 mb-8"
      >
        <Lock className="w-8 h-8" strokeWidth={1.5} />
      </motion.div>

      {/* Narrative Header */}
      <h3 className="text-xl md:text-2xl font-light text-white/90 tracking-wider mb-4">
        A Sealed Threshold
      </h3>

      {/* Description */}
      <p className="text-sm text-white/40 leading-relaxed font-light mb-10">
        You stand before a room that stays quiet and hidden. It contains exclusive visual memories and words meant only for us. It yields only to the key of our shared story.
      </p>

      {/* Action Button */}
      <button
        onClick={onEnter}
        className="px-8 py-3 rounded-full text-sm font-medium border border-[#7C3AED]/30 bg-[#7C3AED]/10 hover:bg-[#7C3AED]/20 text-[#7C3AED]/90 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
        aria-label="Seek entry into the Secret Room"
      >
        Seek Entry
      </button>
    </motion.div>
  );
}
