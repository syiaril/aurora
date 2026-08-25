'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface FinalMessageProps {
  messages: string[];
  onComplete: () => void;
}

export function FinalMessage({ messages, onComplete }: FinalMessageProps) {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const handleNext = () => {
    if (index < messages.length - 1) {
      setIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  useEffect(() => {
    // Autoplay transitions or let user click to proceed. Let's auto progress every 5s, but support manually clicking to skip
    const timer = setTimeout(() => {
      handleNext();
    }, 5000);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const variants = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        initial: { opacity: 0, y: 15 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -15 },
      };

  return (
    <div className="flex flex-col items-center justify-center text-center max-w-xl px-6 min-h-[300px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={variants}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.8, ease: 'easeInOut' }}
          className="space-y-8"
        >
          <p className="text-xl sm:text-2xl font-light text-white leading-relaxed tracking-wide">
            {messages[index]}
          </p>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={handleNext}
        className="mt-12 text-xs uppercase tracking-[0.25em] text-white/40 hover:text-white/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/20 p-2 rounded-lg cursor-pointer"
        aria-label="Skip to next message"
      >
        {index === messages.length - 1 ? 'Continue' : 'Next'}
      </button>
    </div>
  );
}
