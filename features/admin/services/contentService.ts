'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { requireAdmin } from '@/lib/supabase/admin';
import type { ContentItem } from '../types';
import { letterSchema, galleryItemSchema } from '../schemas/contentSchema';

// Letters CRUD Operations

export async function listContent(): Promise<ContentItem[]> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from('letters').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return (data || []) as ContentItem[];
}

export async function getContent(id: string): Promise<ContentItem | null> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from('letters').select('*').eq('id', id).single();
  if (error) throw error;
  return data as ContentItem;
}

export async function createLetter(input: any) {
  await requireAdmin();
  const validated = letterSchema.parse(input);

  const supabase: any = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from('letters')
    .insert([validated])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateLetter(id: string, input: any) {
  await requireAdmin();
  const validated = letterSchema.parse(input);

  const supabase: any = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from('letters')
    .update(validated)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteLetter(id: string) {
  await requireAdmin();

  const supabase: any = await createServerSupabaseClient();
  const { error } = await supabase
    .from('letters')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return { success: true };
}

// Gallery CRUD Operations

export async function listGalleryItems() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from('gallery').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function getGalleryItem(id: string) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from('gallery').select('*').eq('id', id).single();
  if (error) throw error;
  return data;
}

export async function createGalleryItem(input: any) {
  await requireAdmin();
  const validated = galleryItemSchema.parse(input);

  const supabase: any = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from('gallery')
    .insert([validated])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateGalleryItem(id: string, input: any) {
  await requireAdmin();
  const validated = galleryItemSchema.parse(input);

  const supabase: any = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from('gallery')
    .update(validated)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteGalleryItem(id: string) {
  await requireAdmin();

  const supabase: any = await createServerSupabaseClient();
  const { error } = await supabase
    .from('gallery')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return { success: true };
}
