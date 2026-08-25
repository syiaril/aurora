'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

export interface CountdownResult {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
  /** true once the hook has initialized on the client */
  isReady: boolean;
}

const EXPIRED_STATE: CountdownResult = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  isExpired: true,
  isReady: true,
};

const INITIAL_STATE: CountdownResult = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  isExpired: false,
  isReady: false,
};

function calculateRemaining(targetMs: number): CountdownResult {
  const now = Date.now();
  const diff = targetMs - now;

  if (diff <= 0) {
    return EXPIRED_STATE;
  }

  const seconds = Math.floor((diff / 1000) % 60);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  return { days, hours, minutes, seconds, isExpired: false, isReady: true };
}

/**
 * Client-safe countdown hook.
 *
 * Hydration safety:
 * - Returns `isReady: false` during SSR and initial hydration.
 * - Only calculates time-dependent values after client mount.
 * - This prevents server/client mismatch.
 *
 * Performance:
 * - Uses a single setInterval per hook instance.
 * - Clears interval on unmount or when expired.
 * - Updates once per second.
 */
export function useCountdown(targetDateString: string | null): CountdownResult {
  const [state, setState] = useState<CountdownResult>(INITIAL_STATE);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const cleanup = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!targetDateString) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState(EXPIRED_STATE);
      return;
    }

    const targetMs = new Date(targetDateString).getTime();

    // Initial client-side calculation
    const initial = calculateRemaining(targetMs);
    setState(initial);

    if (initial.isExpired) {
      return;
    }

    // Start interval for updates
    intervalRef.current = setInterval(() => {
      const updated = calculateRemaining(targetMs);
      setState(updated);

      if (updated.isExpired) {
        cleanup();
      }
    }, 1000);

    return cleanup;
  }, [targetDateString, cleanup]);

  return state;
}
