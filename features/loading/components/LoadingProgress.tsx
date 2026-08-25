'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface LoadingProgressProps {
  progress: number;
}

export function LoadingProgress({ progress }: LoadingProgressProps) {
  return (
    <div className="w-full max-w-[200px] mt-8 relative z-10 flex flex-col items-center gap-3">
      {/* Percentage */}
      <div className="text-xs font-medium text-white/40 tracking-wider font-mono">
        {progress}%
      </div>
      
      {/* Progress Bar Container */}
      <div className="w-full h-[2px] bg-white/5 rounded-full overflow-hidden">
        {/* Progress Bar Fill */}
        <motion.div 
          className="h-full bg-gradient-to-r from-transparent via-[#FF4D8D]/50 to-white/80 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
