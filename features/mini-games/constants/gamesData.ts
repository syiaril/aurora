import { Brain, Puzzle } from 'lucide-react';
import { GameMetadata } from '../types';

export const GAMES_LIST: GameMetadata[] = [
  {
    id: 'memory',
    title: 'Matching Memories',
    description: 'Find matching pairs of our favorite relationship milestones.',
    instructions: 'Click cards to flip them. Match all pairs to complete the game.',
    icon: Brain,
    estimatedTime: '45s',
  },
  {
    id: 'decoder',
    title: 'Love Language Decoder',
    description: 'Unscramble the secret quote to reveal a special message.',
    instructions: 'Select the missing words in the correct sequence to complete the sentence.',
    icon: Puzzle,
    estimatedTime: '30s',
  },
];

export const MEMORY_CARDS_DATA = [
  { type: 'first-date', label: 'First Date', iconName: 'Heart' },
  { type: 'late-nights', label: 'Late Nights', iconName: 'Moon' },
  { type: 'coffee-chats', label: 'Coffee Chats', iconName: 'Coffee' },
  { type: 'travels', label: 'Our Travels', iconName: 'Compass' },
  { type: 'laughter', label: 'Inside Jokes', iconName: 'Smile' },
  { type: 'future', label: 'Our Future', iconName: 'Sparkles' },
];

export const DECODER_DATA = {
  // "Every single day spent with you is my favorite adventure."
  template: 'Every {word0} day {word1} with you is my {word2} {word3}.',
  correctWords: ['single', 'spent', 'favorite', 'adventure'],
  options: ['single', 'spent', 'favorite', 'adventure', 'moment', 'always', 'perfect', 'journey'],
};
