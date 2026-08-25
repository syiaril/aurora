'use client';

import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function LoadingBackground() {
  const [isMounted, setIsMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  if (!isMounted || shouldReduceMotion) {
    return (
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#09090B] to-[#18181B] pointer-events-none" />
    );
  }

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Central glow */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vh] h-[60vh] bg-[#FF4D8D]/5 rounded-full blur-[100px]"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Secondary glow */}
      <motion.div 
        className="absolute bottom-[-10%] right-[-10%] w-[50vh] h-[50vh] bg-[#7C3AED]/5 rounded-full blur-[120px]"
        animate={{
          x: ['0%', '-5%', '0%'],
          y: ['0%', '-5%', '0%'],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
