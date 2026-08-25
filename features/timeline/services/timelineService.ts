// features/timeline/services/timelineService.ts
import { supabase } from '@/lib/supabase/client';
import { FALLBACK_TIMELINE_EVENTS } from '../constants/timelineContent';
import { TimelineEvent } from '../types';

export const TimelineService = {
  /**
   * Fetches chronological story events from Supabase.
   * Gracefully falls back to placeholder constants on query/network/configuration failure.
   */
  async getTimelineEvents(): Promise<TimelineEvent[]> {
    const isConfigured = 
      process.env.NEXT_PUBLIC_SUPABASE_URL && 
      process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://placeholder.supabase.co';

    if (!isConfigured) {
      console.warn('[TimelineService] Supabase is not configured. Falling back to local placeholder data.');
      return FALLBACK_TIMELINE_EVENTS;
    }

    try {
      const { data, error } = await supabase
        .from('timeline')
        .select('*')
        .order('order_index', { ascending: true });

      if (error) {
        console.warn('[TimelineService] Failed to fetch from database, falling back to local data. Error:', error.message);
        return FALLBACK_TIMELINE_EVENTS;
      }

      if (!data || data.length === 0) {
        console.info('[TimelineService] Timeline table is empty. Using local fallback placeholders.');
        return FALLBACK_TIMELINE_EVENTS;
      }

      return data as TimelineEvent[];
    } catch (err) {
      console.error('[TimelineService] Unexpected error fetching timeline events, using fallback:', err);
      return FALLBACK_TIMELINE_EVENTS;
    }
  }
};
