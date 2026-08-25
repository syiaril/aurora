'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { textFadeVariants } from '../animations/loadingVariants';

interface LoadingMessageProps {
  message: string;
}

export function LoadingMessage({ message }: LoadingMessageProps) {
  return (
    <div className="h-6 mt-8 relative z-10 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.p
          key={message}
          variants={textFadeVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="text-sm sm:text-base text-white/70 font-light text-center"
        >
          {message}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
