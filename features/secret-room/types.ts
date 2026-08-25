/**
 * Project Aurora — Secret Room Types
 * Types for state transitions and feature data.
 */

export type SecretRoomState = 'locked' | 'access' | 'validating' | 'unlocking' | 'unlocked';

export interface ValidationResult {
  isValid: boolean;
  error: string | null;
}

export interface SecretLetter {
  title: string;
  subtitle?: string;
  content: string;
  signature?: string;
}
