'use client';

import { useState, useEffect, useCallback } from 'react';
import { SecretRoomState } from '../types';
import { SecretRoomService } from '../services/secretRoomService';
import { useAudio } from '@/providers/AudioProvider';

export function useSecretRoom() {
  const [roomState, setRoomState] = useState<SecretRoomState>('locked');
  const [error, setError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const { playSFX } = useAudio();

  // Load state from sessionStorage on mount (prevents SSR hydration mismatch)
  useEffect(() => {
    const unlocked = SecretRoomService.getUnlockedStatus();
    if (unlocked) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRoomState('unlocked');
    }
    setIsInitialized(true);
  }, []);

  const startAccess = useCallback(() => {
    if (roomState === 'locked') {
      setRoomState('access');
      setError(null);
    }
  }, [roomState]);

  const submitPasscode = useCallback(async (passcode: string): Promise<boolean> => {
    setRoomState('validating');
    setError(null);

    // Add a tiny artificial delay (e.g. 500ms) for cinematic check feel
    await new Promise((resolve) => setTimeout(resolve, 500));

    const result = SecretRoomService.validatePasscode(passcode);

    if (result.isValid) {
      setRoomState('unlocking');
      
      // Trigger unlock SFX if registered and available
      if (SecretRoomService.isSFXAvailable('unlock')) {
        playSFX('unlock');
      } else if (SecretRoomService.isSFXAvailable('success')) {
        // Fallback to success if unlock is missing but success is available
        playSFX('success');
      }
      
      return true;
    } else {
      setRoomState('access');
      setError(result.error);
      return false;
    }
  }, [playSFX]);

  const completeUnlock = useCallback(() => {
    setRoomState('unlocked');
    SecretRoomService.setUnlockedStatus(true);
  }, []);

  const resetRoom = useCallback(() => {
    setRoomState('locked');
    setError(null);
    SecretRoomService.setUnlockedStatus(false);
  }, []);

  return {
    roomState,
    error,
    isInitialized,
    startAccess,
    submitPasscode,
    completeUnlock,
    resetRoom,
    setError,
  };
}
