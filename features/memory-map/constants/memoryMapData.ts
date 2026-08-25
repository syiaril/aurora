import { MemoryLocation } from '../types';

export const memoryLocations: MemoryLocation[] = [
  {
    id: 'mem-first-meet',
    title: 'Where It Started',
    date: 'Autumn 2024',
    description: 'The cafe corner by the window.',
    story: 'We sat here for hours talking about everything and nothing. The coffee got cold but neither of us noticed. This was the moment I knew this was something special.',
    image: '/images/memory-first-meet.webp',
    coordinates: { x: 25, y: 35 },
  },
  {
    id: 'mem-special-day',
    title: 'A Special Day',
    date: 'Winter 2024',
    description: 'The city park under the lights.',
    story: 'Walking through the park as the snow started to fall. Everything was quiet except for our laughter. A perfect evening preserved in time.',
    image: '/images/memory-special-day.webp',
    coordinates: { x: 65, y: 20 },
  },
  {
    id: 'mem-journey',
    title: 'The Journey',
    date: 'Spring 2025',
    description: 'The scenic overlook.',
    story: 'The long drive up the coast. We stopped here just to take it all in. The world felt huge, but all I focused on was the person standing next to me.',
    image: '/images/journey-01.webp',
    coordinates: { x: 80, y: 65 },
  },
  {
    id: 'mem-gallery',
    title: 'Shared Moments',
    date: 'Summer 2025',
    description: 'The old art museum.',
    story: 'We spent the entire afternoon getting lost in the exhibits. You kept pointing out the little details in every painting. It was a beautiful day of shared inspiration.',
    image: '/images/gallery-memory-01.webp',
    coordinates: { x: 40, y: 75 },
  },
];
