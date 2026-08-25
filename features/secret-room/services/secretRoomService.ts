import { AUDIO_MANIFEST } from '@/constants/audio';
import { SoundEffect } from '@/providers/AudioProvider';
import { ValidationResult } from '../types';

const STORAGE_KEY = 'aurora_secret_room_unlocked';
const DEFAULT_PASSCODE = 'aurora';

export const SecretRoomService = {
  /**
   * Safely reads the unlocked status from sessionStorage.
   * Handles SSR environments where sessionStorage is not available.
   */
  getUnlockedStatus(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      return sessionStorage.getItem(STORAGE_KEY) === 'true';
    } catch (e) {
      console.warn('[SecretRoomService] Failed to read from sessionStorage:', e);
      return false;
    }
  },

  /**
   * Safely writes the unlocked status to sessionStorage.
   */
  setUnlockedStatus(unlocked: boolean): void {
    if (typeof window === 'undefined') return;
    try {
      if (unlocked) {
        sessionStorage.setItem(STORAGE_KEY, 'true');
      } else {
        sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch (e) {
      console.warn('[SecretRoomService] Failed to write to sessionStorage:', e);
    }
  },

  /**
   * Validates user passcode.
   * Simple client-side case-insensitive trimmed check.
   */
  validatePasscode(input: string): ValidationResult {
    const normalized = input.trim().toLowerCase();
    
    if (!normalized) {
      return {
        isValid: false,
        error: 'Passcode cannot be empty.',
      };
    }

    if (normalized === DEFAULT_PASSCODE) {
      return {
        isValid: true,
        error: null,
      };
    }

    return {
      isValid: false,
      error: 'The passcode does not match. Please try again.',
    };
  },

  /**
   * Checks if a sound effect is registered and has a source in the audio configuration.
   */
  isSFXAvailable(effect: SoundEffect): boolean {
    try {
      const src = AUDIO_MANIFEST.sfx[effect];
      return typeof src === 'string' && src.trim().length > 0;
    } catch {
      return false;
    }
  }
};
