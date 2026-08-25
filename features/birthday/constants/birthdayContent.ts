import { MessageSegment } from '../types';

export const CELEBRATION_TIMINGS = {
  introDuration: 3000,       // Duration of initial magical intro phase
  celebrationDuration: 4000, // Duration of intense automatic celebration phase
} as const;

export const BIRTHDAY_MESSAGES: MessageSegment[] = [
  {
    id: 'msg-1',
    title: 'Happy Birthday!',
    content: 'Today is a milestone, a beautiful celebration of you. Thank you for being the most incredible person in my life and for sharing this journey with me.',
    actionLabel: 'Next',
  },
  {
    id: 'msg-2',
    title: 'Our Beautiful Story',
    content: 'From the quiet moments of connection to the shared laughter and challenges, every memory we have made has added colors to my world.',
    actionLabel: 'Continue',
  },
  {
    id: 'msg-3',
    title: 'My Promise to You',
    content: 'I promise to support you, to laugh with you, and to stand by your side through all the new chapters that await us. May this year bring you all the joy you deserve.',
    actionLabel: 'Begin Ending',
  },
];
