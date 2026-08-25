/**
 * Time Capsule — Service Layer
 *
 * Handles data access for time capsules.
 * Persistence: Supabase → localStorage fallback.
 *
 * This service is responsible ONLY for data operations.
 * Unlock validation and countdown logic live elsewhere.
 */

import { supabase } from '@/lib/supabase/client';
import { TimeCapsule, CreateCapsuleInput } from '../types';

const STORAGE_KEY = 'aurora_time_capsules';

/** Check if Supabase is properly configured */
function isSupabaseConfigured(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://placeholder.supabase.co'
  );
}

/** localStorage helpers */
function getLocalCapsules(): TimeCapsule[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    console.warn('[TimeCapsuleService] Failed to parse localStorage data.');
    return [];
  }
}

function setLocalCapsules(capsules: TimeCapsule[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(capsules));
  } catch {
    console.warn('[TimeCapsuleService] Failed to write to localStorage.');
  }
}

export const TimeCapsuleService = {
  /**
   * Fetch all time capsules.
   * Falls back to localStorage when Supabase is unconfigured.
   */
  async getCapsules(): Promise<TimeCapsule[]> {
    if (!isSupabaseConfigured()) {
      console.info('[TimeCapsuleService] Supabase not configured. Using localStorage.');
      return getLocalCapsules();
    }

    try {
      const { data, error } = await (supabase as any)
        .from('time_capsules')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.warn('[TimeCapsuleService] Supabase fetch failed, using localStorage:', error.message);
        return getLocalCapsules();
      }

      return (data as TimeCapsule[]) ?? [];
    } catch (err) {
      console.error('[TimeCapsuleService] Unexpected error, using localStorage:', err);
      return getLocalCapsules();
    }
  },

  /**
   * Create a new time capsule.
   * Falls back to localStorage when Supabase is unconfigured.
   */
  async createCapsule(input: CreateCapsuleInput): Promise<TimeCapsule | null> {
    if (!isSupabaseConfigured()) {
      console.info('[TimeCapsuleService] Supabase not configured. Saving to localStorage.');
      const capsule: TimeCapsule = {
        id: crypto.randomUUID(),
        title: input.title,
        message: input.message,
        reveal_date: input.reveal_date,
        is_revealed: false,
        created_at: new Date().toISOString(),
      };
      const existing = getLocalCapsules();
      setLocalCapsules([capsule, ...existing]);
      return capsule;
    }

    try {
      const { data, error } = await (supabase as any)
        .from('time_capsules')
        .insert({
          title: input.title,
          message: input.message,
          reveal_date: input.reveal_date,
          is_revealed: false,
        })
        .select()
        .single();

      if (error) {
        console.error('[TimeCapsuleService] Failed to create capsule:', error.message);
        return null;
      }

      return data as TimeCapsule;
    } catch (err) {
      console.error('[TimeCapsuleService] Unexpected error creating capsule:', err);
      return null;
    }
  },

  /**
   * Mark a capsule as revealed (after user opens an eligible capsule).
   */
  async markRevealed(capsuleId: string): Promise<void> {
    if (!isSupabaseConfigured()) {
      const capsules = getLocalCapsules();
      const updated = capsules.map((c) =>
        c.id === capsuleId ? { ...c, is_revealed: true } : c
      );
      setLocalCapsules(updated);
      return;
    }

    try {
      await (supabase as any)
        .from('time_capsules')
        .update({ is_revealed: true })
        .eq('id', capsuleId);
    } catch (err) {
      console.error('[TimeCapsuleService] Failed to mark capsule as revealed:', err);
    }
  },
};
