'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export type ExperiencePhase = 'loading' | 'intro' | 'experience';

interface ExperienceContextType {
  phase: ExperiencePhase;
  setPhase: (phase: ExperiencePhase) => void;
  scrollLocked: boolean;
  lockScroll: () => void;
  unlockScroll: () => void;
}

const ExperienceContext = createContext<ExperienceContextType | undefined>(undefined);

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<ExperiencePhase>('loading');
  const [scrollLocked, setScrollLocked] = useState(false);

  const lockScroll = useCallback(() => setScrollLocked(true), []);
  const unlockScroll = useCallback(() => setScrollLocked(false), []);

  useEffect(() => {
    if (scrollLocked) {
      document.body.style.overflow = 'hidden';
      // Prevent overscroll and touchmove on mobile
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [scrollLocked]);

  return (
    <ExperienceContext.Provider value={{ phase, setPhase, scrollLocked, lockScroll, unlockScroll }}>
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  const context = useContext(ExperienceContext);
  if (context === undefined) {
    throw new Error('useExperience must be used within an ExperienceProvider');
  }
  return context;
}
