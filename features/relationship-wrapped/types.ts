export type SlideType = 'intro' | 'statistic' | 'highlight' | 'milestone' | 'summary' | 'final';

export interface WrappedSlideData {
  id: string;
  type: SlideType;
  title: string;
  subtitle?: string;
  description?: string;
  
  // For statistic slides
  statValue?: number;
  statSuffix?: string;
  statPrefix?: string;
  statLabel?: string;
  
  // For highlight/milestone slides
  date?: string;
  highlightText?: string;
  
  // Visuals
  accentColor?: string;
}

export interface WrappedData {
  slides: WrappedSlideData[];
}
