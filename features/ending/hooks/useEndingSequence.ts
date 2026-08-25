'use client';

import { useState, useEffect, useCallback } from 'react';
import { EndingStatus } from '../types';
import { ENDING_TIMINGS, ENDING_CONTENT } from '../constants/endingContent';
import { useAudio } from '@/providers/AudioProvider';

export function useEndingSequence(isActive: boolean) {
  const [status, setStatus] = useState<EndingStatus>('idle');
  const { playSFX } = useAudio();

  // Load completed state from sessionStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isCompleted = sessionStorage.getItem('aurora_ending_completed') === 'true';
      if (isCompleted) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setStatus('complete');
      }
    }
  }, []);

  useEffect(() => {
    if (!isActive || status !== 'idle') return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStatus('entering');

    const timer = setTimeout(() => {
      setStatus('message');
    }, ENDING_TIMINGS.enterDelay);

    return () => clearTimeout(timer);
  }, [isActive, status]);

  const handleMessagesComplete = useCallback(() => {
    try {
      playSFX('success');
    } catch {
      // Audio system fallback
    }
    setStatus('closing');
  }, [playSFX]);

  const handleCreditsComplete = useCallback(() => {
    setStatus('complete');
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('aurora_ending_completed', 'true');
      // Dispatch custom event to let other systems know experience is complete
      window.dispatchEvent(new Event('aurora_ending_completed_change'));
    }
  }, []);

  const handleClosingComplete = useCallback(() => {
    if (ENDING_CONTENT.showCredits) {
      setStatus('credits');
    } else {
      handleCreditsComplete();
    }
  }, [handleCreditsComplete]);

  const handleRestart = useCallback(() => {
    try {
      playSFX('click');
    } catch {
      // Audio system fallback
    }
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('aurora_ending_completed');
      sessionStorage.removeItem('aurora_birthday_unlocked');
      // Dispatch events
      window.dispatchEvent(new Event('aurora_ending_completed_change'));
      window.dispatchEvent(new Event('aurora_birthday_unlock_change'));
      // Scroll back to hero
      const hero = document.getElementById('hero');
      if (hero) {
        hero.scrollIntoView({ behavior: 'smooth' });
      }
      setStatus('idle');
    }
  }, [playSFX]);

  return {
    status,
    handleMessagesComplete,
    handleClosingComplete,
    handleCreditsComplete,
    handleRestart,
  };
}
export type UseEndingSequenceReturn = ReturnType<typeof useEndingSequence>;
