import { APP_SETTINGS } from '@/constants';
import { CountdownEvent } from '../types';

export const COUNTDOWN_EVENTS: CountdownEvent[] = [
  {
    id: 'birthday-celebration',
    title: 'The Great Celebration',
    description: 'The countdown to your special moment. The final page of anticipation before our celebration begins.',
    targetDate: APP_SETTINGS.birthdayDate,
  }
];

// Production target event
export const ACTIVE_EVENT = COUNTDOWN_EVENTS[0];

/**
 * Development testing override.
 * Change ENABLE_TEST_OVERRIDE to true during local testing to trigger a completion event
 * exactly 15 seconds after mounting.
 */
const ENABLE_TEST_OVERRIDE = false;

export function getTargetDate(): string {
  if (process.env.NODE_ENV === 'development' && ENABLE_TEST_OVERRIDE) {
    const testDate = new Date(Date.now() + 15000);
    return testDate.toISOString();
  }
  return ACTIVE_EVENT.targetDate;
}
