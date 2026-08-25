'use client';

import { useState, useEffect, useRef } from 'react';
import { CountdownState, CountdownTimeRemaining } from '../types';
import { getTargetDate } from '../constants/countdownData';

const calculateRemaining = (targetTimeMs: number): CountdownTimeRemaining => {
  const now = Date.now();
  const diff = Math.max(0, targetTimeMs - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMilliseconds: diff,
  };
};

const INITIAL_REMAINING: CountdownTimeRemaining = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  totalMilliseconds: 0,
};

export function useCountdown() {
  const [isMounted, setIsMounted] = useState(false);
  const [state, setState] = useState<CountdownState>({
    status: 'pending',
    remaining: INITIAL_REMAINING,
    isComplete: false,
  });

  const completionTriggered = useRef(false);
  const targetDateStr = getTargetDate();
  const targetTimeMs = new Date(targetDateStr).getTime();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    // Check if already completed on mount
    const initialRemaining = calculateRemaining(targetTimeMs);
    if (initialRemaining.totalMilliseconds <= 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState({
        status: 'completed',
        remaining: initialRemaining,
        isComplete: true,
      });
      if (!completionTriggered.current) {
        completionTriggered.current = true;
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('aurora_birthday_unlocked', 'true');
          window.dispatchEvent(new Event('aurora_birthday_unlock_change'));
        }
      }
      return;
    }

    setState({
      status: 'active',
      remaining: initialRemaining,
      isComplete: false,
    });

    const intervalId = setInterval(() => {
      const remaining = calculateRemaining(targetTimeMs);

      if (remaining.totalMilliseconds <= 0) {
        clearInterval(intervalId);
        setState({
          status: 'completed',
          remaining,
          isComplete: true,
        });

        if (!completionTriggered.current) {
          completionTriggered.current = true;
          if (typeof window !== 'undefined') {
            sessionStorage.setItem('aurora_birthday_unlocked', 'true');
            window.dispatchEvent(new Event('aurora_birthday_unlock_change'));
          }
        }
      } else {
        setState({
          status: 'active',
          remaining,
          isComplete: false,
        });
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isMounted, targetTimeMs]);

  return {
    ...state,
    isMounted,
  };
}
export type UseCountdownReturn = ReturnType<typeof useCountdown>;
