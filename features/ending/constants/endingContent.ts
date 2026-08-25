import { EndingContent } from '../types';

export const ENDING_TIMINGS = {
  enterDelay: 1000,
  messageFade: 4000, // time per message page
  closingDuration: 5000,
  creditsScrollSpeed: 40, // pixels per second or relative speed
} as const;

export const ENDING_CONTENT: EndingContent = {
  finalMessages: [
    "Thank you for being the most beautiful part of this journey.",
    "Every memory we shared, every step we took, has led to this moment of gratitude.",
    "As this celebration draws to a close, a new and exciting chapter begins for us."
  ],
  closingMessage: "With all my love, forever and always.",
  showCredits: true,
  credits: [
    {
      category: "Dedicated To",
      items: [
        { role: "The Birthday Star", name: "You" }
      ]
    },
    {
      category: "Creative Direction & Engineering",
      items: [
        { role: "Director / Developer", name: "Me" }
      ]
    },
    {
      category: "Special Thanks",
      items: [
        { role: "Inspiration", name: "Our Beautiful Moments" },
        { role: "Supporter", name: "Every Shared Smile" }
      ]
    }
  ]
};
