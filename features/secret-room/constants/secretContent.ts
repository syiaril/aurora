import { GalleryImage } from '@/features/gallery/constants/galleryData';
import { SecretLetter } from '../types';

// Helper to generate a clean, beautiful gradient SVG as a data URI to prevent 404s
const makeSvgUri = (title: string, fromColor: string, toColor: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
    <defs>
      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${fromColor}" />
        <stop offset="100%" stop-color="${toColor}" />
      </linearGradient>
    </defs>
    <rect width="800" height="800" fill="url(#grad)" />
    <rect width="800" height="800" fill="black" opacity="0.4" />
    <circle cx="400" cy="400" r="280" fill="none" stroke="white" stroke-width="1" opacity="0.15" />
    <circle cx="400" cy="400" r="200" fill="none" stroke="white" stroke-width="1" opacity="0.1" />
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="200" font-size="36" fill="#FAFAFA" letter-spacing="4">${title.toUpperCase()}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const SECRET_MEMORIES: GalleryImage[] = [
  {
    id: 'secret-mem-1',
    src: makeSvgUri('Under the Starlight', '#7C3AED', '#FF4D8D'),
    alt: 'Under the Starlight',
    caption: 'The night the stars aligned and we talked until dawn.',
  },
  {
    id: 'secret-mem-2',
    src: makeSvgUri('The Whispering Shore', '#00F2FE', '#4FACFE'),
    alt: 'The Whispering Shore',
    caption: 'Running against the cold ocean breeze, laughing at nothing.',
  },
  {
    id: 'secret-mem-3',
    src: makeSvgUri('Autumn Solace', '#FF0844', '#FFB199'),
    alt: 'Autumn Solace',
    caption: 'Shared warmth under one umbrella, watching the leaves fall.',
  },
  {
    id: 'secret-mem-4',
    src: makeSvgUri('Ethereal Mornings', '#FAD961', '#F76B1C'),
    alt: 'Ethereal Mornings',
    caption: 'Quiet coffee cups and the golden light hitting your face.',
  },
];

export const SECRET_LETTER: SecretLetter = {
  title: 'To the One Who Holds the Key',
  subtitle: 'The final whisper before the countdown',
  content: `If you are reading this, it means you've walked through every step of this journey with me. You've matched our milestones, deciphered our words, and unlocked the seals of the past.

This room was built for you, and you alone.

Behind the noise of the world, what we have built is something quiet, strong, and enduring. It is in the way we listen, the way we laugh, and the way we choose each other in the quiet hours of the night.

Thank you for being my anchor, my favorite adventure, and the soft glow in my sky.

As the timer begins to count down to our next chapter, know that my heart is already there.`,
  signature: 'Forever and always, Mu',
};
