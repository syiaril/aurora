export type VideoCategory = 'all' | 'trips' | 'special' | 'daily' | 'celebration';

export type VideoPlaybackState = 'idle' | 'loading' | 'playing' | 'paused' | 'stopped' | 'ended' | 'error';

export interface CaptionItem {
  start: number; // in seconds
  end: number;   // in seconds
  text: string;
}

export interface VideoMemory {
  id: string;
  title: string;
  description: string;
  date: string;
  formattedDuration: string; // e.g. "02:15"
  durationSeconds: number;   // estimated duration in seconds
  thumbnailUrl?: string;
  videoUrl?: string;         // e.g. "/assets/videos/memory-1.mp4"
  category: Exclude<VideoCategory, 'all'>;
  tags: string[];
  captions?: CaptionItem[];
  location?: string;
}

export interface VideoPlaybackOptions {
  autoPlay?: boolean;
  loop?: boolean;
}
