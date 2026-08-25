'use client';

import { useEffect, useState, useCallback } from 'react';

type ScrollDirection = 'up' | 'down' | 'idle';

/**
 * Detects scroll direction for navigation auto-hide behavior.
 */
export function useScrollDirection(threshold: number = 10): ScrollDirection {
  const [direction, setDirection] = useState<ScrollDirection>('idle');
  const [lastY, setLastY] = useState(() => typeof window !== 'undefined' ? window.scrollY : 0);

  const handleScroll = useCallback(() => {
    const currentY = window.scrollY;
    const diff = currentY - lastY;

    if (Math.abs(diff) < threshold) return;

    setDirection(diff > 0 ? 'down' : 'up');
    setLastY(currentY);
  }, [lastY, threshold]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return direction;
}
