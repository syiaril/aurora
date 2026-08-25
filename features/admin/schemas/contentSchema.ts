import { z } from 'zod';

export const letterSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title is too long'),
  content: z.string().min(1, 'Content is required'),
  is_locked: z.boolean().default(false),
  unlock_at: z.string().nullable().optional(),
  secret_passcode: z.string().nullable().optional(),
});

export const galleryItemSchema = z.object({
  title: z.string().nullable().optional(),
  caption: z.string().nullable().optional(),
  media_url: z.string().url('Invalid media URL'),
  media_type: z.enum(['image', 'video']),
  tag: z.string().nullable().optional(),
  is_favorite: z.boolean().default(false),
  taken_at: z.string().nullable().optional(),
});

export type LetterInput = z.infer<typeof letterSchema>;
export type GalleryItemInput = z.infer<typeof galleryItemSchema>;
