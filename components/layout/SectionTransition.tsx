'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { ANIMATION_CONFIG } from '@/constants';
import { cn } from '@/utils';

interface SectionTransitionProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
}

/**
 * Reusable wrapper for section-level enter animations.
 * Provides a gentle fade and slide up when the section enters the viewport.
 */
export function SectionTransition({ children, delay = 0, className, ...props }: SectionTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ 
        duration: 0.8, 
        delay, 
        ease: ANIMATION_CONFIG.easing.apple
      }}
      className={cn('w-full flex flex-col', className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
