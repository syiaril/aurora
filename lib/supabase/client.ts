import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

/**
 * Public client-side Supabase client singleton
 */
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

/**
 * Supabase Storage Buckets helper
 */
export const STORAGE_BUCKETS = {
  gallery: 'gallery',
  videos: 'videos',
  music: 'music',
  documents: 'documents',
} as const;

/**
 * Get public URL for a storage file
 */
export function getStorageUrl(bucket: keyof typeof STORAGE_BUCKETS, path: string): string {
  const { data } = supabase.storage.from(STORAGE_BUCKETS[bucket]).getPublicUrl(path);
  return data.publicUrl;
}
