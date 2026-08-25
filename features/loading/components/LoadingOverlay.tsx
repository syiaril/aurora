'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { fadeOverlayVariants } from '../animations/loadingVariants';

interface LoadingOverlayProps {
  children: React.ReactNode;
}

export function LoadingOverlay({ children }: LoadingOverlayProps) {
  return (
    <motion.div
      variants={fadeOverlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09090B] overflow-hidden select-none touch-none"
      aria-label="Loading application"
      role="progressbar"
    >
      {children}
    </motion.div>
  );
}
