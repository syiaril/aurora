'use client';

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { Howl } from 'howler';
import { AUDIO_SETTINGS } from '@/constants/settings';
import { AUDIO_MANIFEST } from '@/constants/audio';

const missingAudioWarnings = new Set<string>();

const logMissingAudioOnce = (src: string) => {
  if (process.env.NODE_ENV === 'development' && !missingAudioWarnings.has(src)) {
    console.warn(`[AudioProvider] Missing audio asset: ${src}. This is expected during development if assets are not yet added.`);
    missingAudioWarnings.add(src);
  }
};

export type AudioTrack = 'background' | 'celebration' | 'secret';
export type SoundEffect = 'click' | 'hover' | 'unlock' | 'success';

interface AudioState {
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
}

interface AudioContextType extends AudioState {
  togglePlay: () => void;
  playAudio: () => void;
  pauseAudio: () => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  playSFX: (effect: SoundEffect) => void;
  changeTrack: (track: AudioTrack) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolumeState] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      try {
        const persisted = localStorage.getItem(AUDIO_SETTINGS.storageKey);
        if (persisted) {
          const state: Partial<AudioState> = JSON.parse(persisted);
          if (state.volume !== undefined) return state.volume;
        }
      } catch (e) {
        console.error('Failed to load audio volume', e);
      }
    }
    return AUDIO_SETTINGS.defaultVolume;
  });

  const [isMuted, setIsMuted] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        const persisted = localStorage.getItem(AUDIO_SETTINGS.storageKey);
        if (persisted) {
          const state: Partial<AudioState> = JSON.parse(persisted);
          if (state.isMuted !== undefined) return state.isMuted;
        }
      } catch (e) {
        console.error('Failed to load audio mute state', e);
      }
    }
    return false;
  });

  const [currentTrack, setCurrentTrack] = useState<AudioTrack>('background');
  
  const bgmRef = useRef<Howl | null>(null);
  const sfxRefs = useRef<Record<string, Howl>>({});

  // Persist state changes
  useEffect(() => {
    try {
      localStorage.setItem(AUDIO_SETTINGS.storageKey, JSON.stringify({
        volume,
        isMuted,
      }));
    } catch (e) {
      console.error('Failed to save audio settings', e);
    }
  }, [volume, isMuted]);

  // Initialize or update Howl instance when track changes
  useEffect(() => {
    // Stop current track if exists
    if (bgmRef.current) {
      bgmRef.current.fade(volume, 0, AUDIO_SETTINGS.fadeOutDuration);
      setTimeout(() => {
        bgmRef.current?.unload();
      }, AUDIO_SETTINGS.fadeOutDuration);
    }

    const src = AUDIO_MANIFEST.tracks[currentTrack];
    if (!src) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsPlaying(false);
      return;
    }

    // Initialize new track
    bgmRef.current = new Howl({
      src: [src],
      html5: true,
      loop: true,
      volume: 0, // Start at 0 for fade in
      autoplay: false, // Never autoplay
      mute: isMuted,
      onplay: () => {
        setIsPlaying(true);
        bgmRef.current?.fade(0, volume, AUDIO_SETTINGS.fadeInDuration);
      },
      onpause: () => setIsPlaying(false),
      onstop: () => setIsPlaying(false),
      onend: () => setIsPlaying(false),
      onloaderror: () => {
        logMissingAudioOnce(src);
        // Keep state consistent even if file is missing
        setIsPlaying(false);
      }
    });

    // Clean up
    return () => {
      if (bgmRef.current) {
        bgmRef.current.unload();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrack]); // Omit volume/isMuted so it doesn't re-init on volume change

  // Update Howl volume/mute when state changes
  useEffect(() => {
    if (bgmRef.current) {
      bgmRef.current.volume(volume);
      bgmRef.current.mute(isMuted);
    }
  }, [volume, isMuted]);

  // Preload SFX
  useEffect(() => {
    Object.entries(AUDIO_MANIFEST.sfx).forEach(([key, src]) => {
      if (src && !sfxRefs.current[key]) {
        sfxRefs.current[key] = new Howl({
          src: [src],
          volume: volume * 1.5,
          mute: isMuted,
          preload: true,
          onloaderror: () => logMissingAudioOnce(src),
        });
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update SFX volume/mute when state changes
  useEffect(() => {
    Object.values(sfxRefs.current).forEach(sound => {
      sound.volume(volume * 1.5);
      sound.mute(isMuted);
    });
  }, [volume, isMuted]);

  const togglePlay = useCallback(() => {
    if (!bgmRef.current) return;
    if (isPlaying) {
      bgmRef.current.pause();
    } else {
      bgmRef.current.play();
    }
  }, [isPlaying]);

  const playAudio = useCallback(() => {
    if (bgmRef.current && !isPlaying) {
      bgmRef.current.play();
    }
  }, [isPlaying]);

  const pauseAudio = useCallback(() => {
    if (bgmRef.current && isPlaying) {
      bgmRef.current.pause();
    }
  }, [isPlaying]);

  const setVolume = useCallback((val: number) => {
    const clamped = Math.max(0, Math.min(1, val));
    setVolumeState(clamped);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted(prev => !prev);
  }, []);

  const playSFX = useCallback((effect: SoundEffect) => {
    if (isMuted) return;
    const sound = sfxRefs.current[effect];
    if (sound) {
      sound.play();
    }
  }, [isMuted]);

  const changeTrack = useCallback((track: AudioTrack) => {
    if (track !== currentTrack) {
      const wasPlaying = isPlaying;
      setCurrentTrack(track);
      
      // If it was playing, we want the new track to play automatically after it loads
      // This is handled by a listener or by playing it directly if we want
      if (wasPlaying) {
        // A slight delay allows the unload/fade-out to begin
        setTimeout(() => {
           bgmRef.current?.play();
        }, 100);
      }
    }
  }, [currentTrack, isPlaying]);

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        volume,
        isMuted,
        togglePlay,
        playAudio,
        pauseAudio,
        setVolume,
        toggleMute,
        playSFX,
        changeTrack,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio(): AudioContextType {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
