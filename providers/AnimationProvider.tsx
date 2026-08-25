'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';
import { useLenis } from '@/hooks/useLenis';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface AnimationProviderProps {
  children: React.ReactNode;
}

/**
 * Animation Provider wrapping global Lenis smooth scrolling & Framer Motion reduced motion preferences
 */
export function AnimationProvider({ children }: AnimationProviderProps) {
  useLenis();
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion={shouldReduceMotion ? 'always' : 'user'}>
      {children}
    </MotionConfig>
  );
}
