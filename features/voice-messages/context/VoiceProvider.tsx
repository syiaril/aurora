'use client';

import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import { Howl } from 'howler';
import { VoiceMessageId, PlaybackState } from '../types';
import { VOICE_MESSAGES } from '../constants/voiceData';
import { useAudio } from '@/providers/AudioProvider';

interface VoiceContextProps {
  activeVoiceId: VoiceMessageId | null;
  setActiveVoiceId: (id: VoiceMessageId | null) => void;
  playbackState: PlaybackState;
  currentTime: number;
  duration: number;
  volume: number;
  setVolume: (v: number) => void;
  play: () => void;
  pause: () => void;
  stop: () => void;
  seek: (time: number) => void;
}

const VoiceContext = createContext<VoiceContextProps | undefined>(undefined);

export function VoiceProvider({ children }: { children: React.ReactNode }) {
  const [activeVoiceId, setActiveVoiceId] = useState<VoiceMessageId | null>(null);
  const [playbackState, setPlaybackState] = useState<PlaybackState>('idle');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  
  const howlRef = useRef<Howl | null>(null);
  const rafRef = useRef<number>(0);
  
  const { pauseAudio, playAudio } = useAudio();

  // Cleanup when active voice changes or unmounts
  useEffect(() => {
    return () => {
      if (howlRef.current) {
        howlRef.current.unload();
        howlRef.current = null;
      }
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      // Attempt to resume BGM when Voice unmounts or activeVoiceId is cleared, 
      // but only if we were playing voice messages. (For safety, we just let AudioProvider handle its own state, 
      // but we can call playAudio() if we explicitly paused it. To be clean, we'll call playAudio when voice is completely dismissed.)
    };
  }, []);

  const updateProgress = useCallback(function update() {
    if (howlRef.current && howlRef.current.playing()) {
      setCurrentTime(howlRef.current.seek() as number);
      rafRef.current = requestAnimationFrame(update);
    }
  }, []);

  useEffect(() => {
    if (!activeVoiceId) {
      if (howlRef.current) {
        howlRef.current.unload();
        howlRef.current = null;
      }
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPlaybackState('idle');
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCurrentTime(0);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDuration(0);
      
      // Resume background music when closing voice message
      playAudio();
      return;
    }

    const message = VOICE_MESSAGES.find(m => m.id === activeVoiceId);
    if (!message) return;

    setPlaybackState('loading');
    setCurrentTime(0);
    setDuration(message.duration);

    // Pause background music
    pauseAudio();

    if (howlRef.current) {
      howlRef.current.unload();
    }

    howlRef.current = new Howl({
      src: [message.audioUrl],
      html5: true, // Force HTML5 Audio to allow streaming large files and better progress tracking
      volume,
      onload: () => {
        setPlaybackState('paused'); // Ready to play
        setDuration(howlRef.current?.duration() || message.duration);
      },
      onplay: () => {
        setPlaybackState('playing');
        rafRef.current = requestAnimationFrame(updateProgress);
      },
      onpause: () => {
        setPlaybackState('paused');
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      },
      onstop: () => {
        setPlaybackState('stopped');
        setCurrentTime(0);
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      },
      onend: () => {
        setPlaybackState('ended');
        setCurrentTime(duration || message.duration);
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      },
      onloaderror: () => {
        console.error('Failed to load voice message:', message.audioUrl);
        setPlaybackState('error');
      },
      onplayerror: () => {
         setPlaybackState('error');
      }
    });

    howlRef.current.play();

  }, [activeVoiceId, pauseAudio, playAudio, updateProgress, volume, duration]); // volume might cause re-init if not careful, better handle volume separately

  // Handle volume changes without re-initializing Howl
  useEffect(() => {
    if (howlRef.current) {
      howlRef.current.volume(volume);
    }
  }, [volume]);

  const play = useCallback(() => {
    if (howlRef.current && playbackState !== 'playing') {
      howlRef.current.play();
    }
  }, [playbackState]);

  const pause = useCallback(() => {
    if (howlRef.current && playbackState === 'playing') {
      howlRef.current.pause();
    }
  }, [playbackState]);

  const stop = useCallback(() => {
    if (howlRef.current) {
      howlRef.current.stop();
    }
  }, []);

  const seek = useCallback((time: number) => {
    if (howlRef.current) {
      howlRef.current.seek(time);
      setCurrentTime(time);
    }
  }, []);

  return (
    <VoiceContext.Provider
      value={{
        activeVoiceId,
        setActiveVoiceId,
        playbackState,
        currentTime,
        duration,
        volume,
        setVolume,
        play,
        pause,
        stop,
        seek,
      }}
    >
      {children}
    </VoiceContext.Provider>
  );
}

export function useVoice(): VoiceContextProps {
  const ctx = useContext(VoiceContext);
  if (!ctx) throw new Error('useVoice must be used within VoiceProvider');
  return ctx;
}
