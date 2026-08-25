'use client';

// features/timeline/hooks/useTimelineEvents.ts
import { useState, useEffect } from 'react';
import { TimelineEvent } from '../types';
import { TimelineService } from '../services/timelineService';

/**
 * Custom hook to manage fetching and state lifecycle of timeline events.
 * Adheres strictly to the one-way data flow rules (State -> Component).
 */
export function useTimelineEvents() {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchEvents() {
      setIsLoading(true);
      try {
        const fetchedData = await TimelineService.getTimelineEvents();
        if (isMounted) {
          setEvents(fetchedData);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          console.error('[useTimelineEvents] Failed to load timeline events:', err);
          setError('Error loading timeline content.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  return { events, isLoading, error };
}
