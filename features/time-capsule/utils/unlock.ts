/**
 * Time Capsule — Centralized Unlock Validation
 *
 * Single source of truth for capsule eligibility.
 * All components must use this utility instead of implementing
 * their own unlock checks.
 */

import { TimeCapsule, CapsuleEligibility } from '../types';

/**
 * Determines whether a capsule is eligible for viewing.
 *
 * Unlock logic:
 * 1. If `is_revealed` is true, the capsule has already been opened → unlocked.
 *    `is_revealed` is a persistent record that the capsule was viewed after
 *    its time-based unlock condition was met. It is NOT a manual override
 *    that bypasses time-based locks.
 * 2. If the current time >= reveal_date → unlocked (time condition met).
 * 3. Otherwise → locked, with remaining time calculated.
 */
export function getCapsuleEligibility(
  capsule: TimeCapsule,
  now: Date = new Date()
): CapsuleEligibility {
  if (capsule.is_revealed) {
    return {
      isUnlocked: true,
      reason: 'revealed',
      remainingMs: null,
    };
  }

  const revealTime = new Date(capsule.reveal_date).getTime();
  const currentTime = now.getTime();

  if (currentTime >= revealTime) {
    return {
      isUnlocked: true,
      reason: 'time_reached',
      remainingMs: null,
    };
  }

  return {
    isUnlocked: false,
    reason: 'not_yet',
    remainingMs: revealTime - currentTime,
  };
}

/** Convenience check */
export function isCapsuleUnlocked(
  capsule: TimeCapsule,
  now: Date = new Date()
): boolean {
  return getCapsuleEligibility(capsule, now).isUnlocked;
}
