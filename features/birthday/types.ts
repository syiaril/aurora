export type CelebrationPhase = 'intro' | 'celebration' | 'message' | 'complete';

export interface MessageSegment {
  id: string;
  title: string;
  content: string;
  actionLabel?: string;
}
