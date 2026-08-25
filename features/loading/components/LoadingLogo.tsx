'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { logoVariants } from '../animations/loadingVariants';
import { Sparkles } from 'lucide-react';

export function LoadingLogo() {
  return (
    <motion.div 
      variants={logoVariants}
      className="relative z-10 mb-12 flex flex-col items-center"
    >
      <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-glow">
        <Sparkles className="w-8 h-8 text-[#FF4D8D]" />
        
        {/* Shimmer effect */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <motion.div 
            className="w-[200%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
          />
        </div>
      </div>
      
      <div className="mt-6 tracking-[0.3em] text-xs font-medium text-white/50 uppercase">
        Project Aurora
      </div>
    </motion.div>
  );
}
