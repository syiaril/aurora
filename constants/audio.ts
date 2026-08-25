import type { AudioTrack, SoundEffect } from '@/providers/AudioProvider';

export interface AudioManifestConfig {
  tracks: Partial<Record<AudioTrack, string>>;
  sfx: Partial<Record<SoundEffect, string>>;
}

export const AUDIO_MANIFEST: AudioManifestConfig = {
  tracks: {
    // Example:
    // background: '/audio/bg.mp3',
    // celebration: '/audio/celebration.mp3',
    // secret: '/audio/secret.mp3',
  },
  sfx: {
    // Example:
    // click: '/audio/sfx/click.mp3',
    // hover: '/audio/sfx/hover.mp3',
    // unlock: '/audio/sfx/unlock.mp3',
    // success: '/audio/sfx/success.mp3',
  }
};
