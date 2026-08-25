'use client';

import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface WrappedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  isActive: boolean;
  className?: string;
}

export function WrappedCounter({ 
  value, 
  suffix = '', 
  prefix = '', 
  isActive,
  className = '' 
}: WrappedCounterProps) {
  const [hasAnimated, setHasAnimated] = useState(false);
  const prefersReducedMotion = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
  
  const springValue = useSpring(0, {
    stiffness: 50,
    damping: 20,
    mass: 1,
    bounce: 0
  });

  const displayValue = useTransform(springValue, (current) => {
    return `${prefix}${Math.floor(current).toLocaleString()}${suffix}`;
  });

  useEffect(() => {
    if (isActive && !hasAnimated) {
      if (prefersReducedMotion) {
        springValue.set(value);
      } else {
        // Slight delay to allow slide transition to settle
        const timeout = setTimeout(() => {
          springValue.set(value);
        }, 300);
        return () => clearTimeout(timeout);
      }
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHasAnimated(true);
    }
  }, [isActive, value, springValue, hasAnimated, prefersReducedMotion]);

  // Reset animation if value changes dramatically (e.g. new data loaded)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHasAnimated(false);
    springValue.set(0);
  }, [value, springValue]);

  return (
    <motion.span className={className}>
      {displayValue}
    </motion.span>
  );
}
