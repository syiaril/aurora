import { WrappedData } from '../types';

export const relationshipWrappedData: WrappedData = {
  slides: [
    {
      id: 'intro',
      type: 'intro',
      title: 'Our Journey',
      subtitle: 'A Look Back',
      description: 'Before we step into the future, let\'s take a moment to look back at the chapters we\'ve written together.',
      accentColor: 'from-blue-500/20 to-purple-500/20'
    },
    {
      id: 'stat-days',
      type: 'statistic',
      title: 'Time Together',
      statValue: 1460,
      statSuffix: ' Days',
      statLabel: 'And counting every single one.',
      accentColor: 'from-emerald-500/20 to-teal-500/20'
    },
    {
      id: 'highlight-first',
      type: 'highlight',
      title: 'The Beginning',
      date: 'August 15, 2022',
      highlightText: 'The day two separate paths became one continuous journey.',
      accentColor: 'from-amber-500/20 to-orange-500/20'
    },
    {
      id: 'stat-memories',
      type: 'statistic',
      title: 'Shared Moments',
      statValue: 842,
      statSuffix: ' Photos',
      statLabel: 'Captured memories across 12 different cities.',
      accentColor: 'from-pink-500/20 to-rose-500/20'
    },
    {
      id: 'milestone-home',
      type: 'milestone',
      title: 'Our Space',
      date: 'March 10, 2024',
      highlightText: 'When a house finally became our home.',
      accentColor: 'from-indigo-500/20 to-blue-500/20'
    },
    {
      id: 'summary',
      type: 'summary',
      title: 'Through It All',
      description: 'Every laugh, every challenge, and every quiet moment has led us exactly where we are supposed to be.',
      accentColor: 'from-violet-500/20 to-fuchsia-500/20'
    },
    {
      id: 'final',
      type: 'final',
      title: 'And Now...',
      description: 'There are so many reasons why this journey is just beginning.',
      accentColor: 'from-white/10 to-white/5'
    }
  ]
};
