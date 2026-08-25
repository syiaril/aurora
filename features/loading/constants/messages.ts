import { LoadingMessage } from '../types';

export const LOADING_MESSAGES: LoadingMessage[] = [
  { minProgress: 0, maxProgress: 15, text: 'Preparing your journey...' },
  { minProgress: 15, maxProgress: 35, text: 'Collecting beautiful memories...' },
  { minProgress: 35, maxProgress: 55, text: 'Finding unforgettable moments...' },
  { minProgress: 55, maxProgress: 75, text: 'Adding the final touches...' },
  { minProgress: 75, maxProgress: 95, text: 'Everything is almost ready...' },
  { minProgress: 95, maxProgress: 100, text: 'Welcome to Project Aurora.' },
];

export const FALLBACK_MESSAGE = 'Loading...';
