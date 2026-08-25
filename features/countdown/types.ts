/**
 * Project Aurora — Countdown Feature Types
 */

export type CountdownStatus = 'pending' | 'active' | 'completed';

export interface CountdownEvent {
  id: string;
  title: string;
  description?: string;
  targetDate: string;
}

export interface CountdownTimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMilliseconds: number;
}

export interface CountdownState {
  status: CountdownStatus;
  remaining: CountdownTimeRemaining;
  isComplete: boolean;
}
