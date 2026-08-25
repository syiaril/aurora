// features/timeline/types.ts

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  event_date: string; // ISO date string (YYYY-MM-DD) or '1970-01-01' for pending content
  category: string;
  media_url: string | null;
  order_index: number;
  created_at: string;
}
