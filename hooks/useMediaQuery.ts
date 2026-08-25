'use client';

import { useState, useEffect } from 'react';
import { THEME } from '@/constants/theme';

/**
 * Returns true when viewport width matches the given breakpoint or wider.
 */
export function useMediaQuery(breakpoint: keyof typeof THEME.breakpoints): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window !== 'undefined') {
      const query = `(min-width: ${THEME.breakpoints[breakpoint]}px)`;
      return window.matchMedia(query).matches;
    }
    return false;
  });

  useEffect(() => {
    const query = `(min-width: ${THEME.breakpoints[breakpoint]}px)`;
    const mediaQuery = window.matchMedia(query);
    
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [breakpoint]);

  return matches;
}
