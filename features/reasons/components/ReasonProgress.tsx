'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ReasonProgressProps {
  currentIndex: number;
  totalReasons: number;
}

export function ReasonProgress({ currentIndex, totalReasons }: ReasonProgressProps) {
  const progress = ((currentIndex + 1) / totalReasons) * 100;

  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-md">
      {/* Progress Bar */}
      <div className="w-full h-0.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-[#FF4D8D]/80 to-[#7C3AED]/80"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 50, damping: 20 }}
        />
      </div>
    </div>
  );
}
