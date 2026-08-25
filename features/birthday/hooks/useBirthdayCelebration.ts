import { useState, useEffect, useRef } from 'react';
import { CelebrationPhase } from '../types';
import { CELEBRATION_TIMINGS } from '../constants/birthdayContent';
import { useAudio } from '@/providers/AudioProvider';

export function useBirthdayCelebration(isActive: boolean) {
  const [phase, setPhase] = useState<CelebrationPhase>('intro');
  const [messageIndex, setMessageIndex] = useState(0);
  const { changeTrack, playSFX } = useAudio();
  const initRef = useRef(false);

  useEffect(() => {
    if (!isActive) return;

    if (!initRef.current) {
      initRef.current = true;
      
      // Try to transition audio to celebration track if configured in manifest
      try {
        changeTrack('celebration');
      } catch (err) {
        console.warn('[Birthday] Failed to change audio track to celebration', err);
      }

      // Play introductory/success sound effect
      try {
        playSFX('success');
      } catch (err) {
        console.warn('[Birthday] Failed to play SFX', err);
      }

      // Start automatic timers for intro & celebration phases
      const introTimer = setTimeout(() => {
        setPhase('celebration');
      }, CELEBRATION_TIMINGS.introDuration);

      const celebrationTimer = setTimeout(() => {
        setPhase('message');
      }, CELEBRATION_TIMINGS.introDuration + CELEBRATION_TIMINGS.celebrationDuration);

      return () => {
        clearTimeout(introTimer);
        clearTimeout(celebrationTimer);
      };
    }
  }, [isActive, changeTrack, playSFX]);

  const handleNextMessage = (totalMessages: number, onComplete: () => void) => {
    try {
      playSFX('click');
    } catch {
      // Audio system click fallback
    }

    if (messageIndex < totalMessages - 1) {
      setMessageIndex((prev) => prev + 1);
    } else {
      setPhase('complete');
      onComplete();
    }
  };

  return {
    phase,
    messageIndex,
    handleNextMessage,
  };
}
