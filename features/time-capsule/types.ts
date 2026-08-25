/**
 * Time Capsule — Domain Types
 * Matches the `time_capsules` table in types/database.ts
 */

export interface TimeCapsule {
  id: string;
  title: string;
  message: string;
  reveal_date: string;
  is_revealed: boolean;
  created_at: string;
}

export type CapsuleId = TimeCapsule['id'];

/** Input for creating a new capsule (id and created_at are auto-generated) */
export interface CreateCapsuleInput {
  title: string;
  message: string;
  reveal_date: string;
}

/** Result of unlock validation */
export interface CapsuleEligibility {
  isUnlocked: boolean;
  reason: 'time_reached' | 'not_yet' | 'revealed';
  remainingMs: number | null;
}
