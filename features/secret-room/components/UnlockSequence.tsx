'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Unlock } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { clipPathRevealVariant } from '../animations/secretRoomVariants';

interface UnlockSequenceProps {
  onComplete: () => void;
}

export function UnlockSequence({ onComplete }: UnlockSequenceProps) {
  const shouldReduceMotion = useReducedMotion();

  // Fire completion callback after the animation completes (1.5 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      variants={shouldReduceMotion ? undefined : clipPathRevealVariant}
      initial={shouldReduceMotion ? { opacity: 0 } : 'hidden'}
      animate={shouldReduceMotion ? { opacity: 1, transition: { duration: 1 } } : 'visible'}
      exit="exit"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09090B]"
    >
      {/* Cinematic Radial Ambient Light */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.1)_0%,transparent_70%)] animate-pulse pointer-events-none" />

      <div className="relative flex flex-col items-center text-center z-10 p-6">
        {/* Unlocking animation elements */}
        <motion.div
          initial={shouldReduceMotion ? { scale: 1 } : { scale: 0.6, opacity: 0 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { scale: [0.6, 1.1, 1], opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="p-6 rounded-full border border-[#7C3AED]/40 bg-[#7C3AED]/10 text-[#7C3AED] mb-6 shadow-[0_0_40px_rgba(124,58,237,0.15)]"
        >
          <Unlock className="w-10 h-10 animate-bounce" strokeWidth={1.5} />
        </motion.div>

        {/* Narrative Feedback */}
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xl md:text-2xl font-light text-white tracking-widest uppercase mb-3"
        >
          Access Granted
        </motion.h3>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-xs text-white/40 tracking-wider font-light"
        >
          Releasing the inner sanctum...
        </motion.p>
      </div>
    </motion.div>
  );
}
