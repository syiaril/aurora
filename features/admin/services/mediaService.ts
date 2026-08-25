'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { STORAGE_BUCKETS } from '@/lib/supabase/client';
import { requireAdmin } from '@/lib/supabase/admin';

export async function listMedia(bucket: keyof typeof STORAGE_BUCKETS) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.storage.from(STORAGE_BUCKETS[bucket]).list('');
  if (error) throw error;
  return data || [];
}

export async function uploadMedia(bucket: keyof typeof STORAGE_BUCKETS, filePath: string, fileBody: any, contentType?: string) {
  await requireAdmin();
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.storage
    .from(STORAGE_BUCKETS[bucket])
    .upload(filePath, fileBody, {
      upsert: true,
      contentType
    });

  if (error) throw error;
  return data;
}

export async function deleteMedia(bucket: keyof typeof STORAGE_BUCKETS, filePaths: string[]) {
  await requireAdmin();
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.storage.from(STORAGE_BUCKETS[bucket]).remove(filePaths);
  if (error) throw error;
  return data;
}
