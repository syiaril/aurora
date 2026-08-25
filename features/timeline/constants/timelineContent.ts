// features/timeline/constants/timelineContent.ts
import { TimelineEvent } from '../types';

export const FALLBACK_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'placeholder-milestone-1',
    title: 'Milestone 1 (Pending)',
    description: 'Story content is pending configuration.',
    event_date: '1970-01-01',
    category: 'pending',
    media_url: null,
    order_index: 1,
    created_at: new Date().toISOString(),
  },
  {
    id: 'placeholder-milestone-2',
    title: 'Milestone 2 (Pending)',
    description: 'Story content is pending configuration.',
    event_date: '1970-01-01',
    category: 'pending',
    media_url: null,
    order_index: 2,
    created_at: new Date().toISOString(),
  },
  {
    id: 'placeholder-milestone-3',
    title: 'Milestone 3 (Pending)',
    description: 'Story content is pending configuration.',
    event_date: '1970-01-01',
    category: 'pending',
    media_url: null,
    order_index: 3,
    created_at: new Date().toISOString(),
  },
];
