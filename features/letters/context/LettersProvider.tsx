'use client';

import React, { createContext, useContext, useState } from 'react';
import { LetterId } from '../types';

interface LettersContextProps {
  activeLetterId: LetterId | null;
  setActiveLetterId: (id: LetterId | null) => void;
  readingProgress: Record<LetterId, number>;
  markProgress: (id: LetterId, percent: number) => void;
}

const LettersContext = createContext<LettersContextProps | undefined>(undefined);

export function LettersProvider({ children }: { children: React.ReactNode }) {
  const [activeLetterId, setActiveLetterId] = useState<LetterId | null>(null);
  const [readingProgress, setReadingProgress] = useState<Record<LetterId, number>>({});

  const markProgress = (id: LetterId, percent: number) => {
    setReadingProgress((prev) => ({ ...prev, [id]: Math.min(100, Math.max(0, percent)) }));
  };

  return (
    <LettersContext.Provider value={{ activeLetterId, setActiveLetterId, readingProgress, markProgress }}>
      {children}
    </LettersContext.Provider>
  );
}

export function useLetters(): LettersContextProps {
  const ctx = useContext(LettersContext);
  if (!ctx) throw new Error('useLetters must be used within LettersProvider');
  return ctx;
}
