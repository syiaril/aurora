export interface VoiceMessage {
  id: string;
  title: string;
  speaker: string;
  date: string;
  duration: number; // in seconds
  audioUrl: string;
  transcript: string;
  emotionalTone: 'nostalgic' | 'warm' | 'intimate' | 'joyful';
  order: number;
}

export type VoiceMessageId = VoiceMessage['id'];

export type PlaybackState = 'idle' | 'loading' | 'playing' | 'paused' | 'stopped' | 'ended' | 'error';
