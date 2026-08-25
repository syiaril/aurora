'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { VideoMemory, VideoPlaybackState } from '../types';
import { useAudio } from '@/providers/AudioProvider';

export function useVideoPlayback() {
  const [selectedVideo, setSelectedVideo] = useState<VideoMemory | null>(null);
  const [playbackState, setPlaybackState] = useState<VideoPlaybackState>('idle');
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolumeState] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showCaptions, setShowCaptions] = useState<boolean>(true);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wasBgmPlayingRef = useRef<boolean>(false);

  const { isPlaying: isBgmPlaying, pauseAudio, playAudio } = useAudio();

  // BGM coordination helper
  const pauseBgmIfActive = useCallback(() => {
    if (isBgmPlaying) {
      wasBgmPlayingRef.current = true;
      pauseAudio();
    }
  }, [isBgmPlaying, pauseAudio]);

  const restoreBgmIfWasActive = useCallback(() => {
    if (wasBgmPlayingRef.current) {
      playAudio();
      wasBgmPlayingRef.current = false;
    }
  }, [playAudio]);

  // Clean up when active video changes or unmounts
  const closePlayer = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setSelectedVideo(null);
    setPlaybackState('idle');
    setCurrentTime(0);
    setDuration(0);
    restoreBgmIfWasActive();
  }, [restoreBgmIfWasActive]);

  // Open video
  const openVideo = useCallback((video: VideoMemory) => {
    setSelectedVideo(video);
    setPlaybackState('loading');
    setCurrentTime(0);
    setDuration(video.durationSeconds || 0);
    pauseBgmIfActive();
  }, [pauseBgmIfActive]);

  // Media event handlers
  const handleLoadedMetadata = useCallback(() => {
    if (videoRef.current) {
      const videoDuration = videoRef.current.duration;
      if (!isNaN(videoDuration) && isFinite(videoDuration) && videoDuration > 0) {
        setDuration(videoDuration);
      }
      setPlaybackState('paused');
    }
  }, []);

  const handleTimeUpdate = useCallback(() => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  }, []);

  const handlePlay = useCallback(() => {
    setPlaybackState('playing');
    pauseBgmIfActive();
  }, [pauseBgmIfActive]);

  const handlePause = useCallback(() => {
    if (videoRef.current && !videoRef.current.ended) {
      setPlaybackState('paused');
    }
  }, []);

  const handleEnded = useCallback(() => {
    setPlaybackState('ended');
    restoreBgmIfWasActive();
  }, [restoreBgmIfWasActive]);

  const handleError = useCallback(() => {
    setPlaybackState('error');
  }, []);

  // Controls API
  const play = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        setPlaybackState('error');
      });
    }
  }, []);

  const pause = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (playbackState === 'playing') {
      pause();
    } else {
      play();
    }
  }, [playbackState, pause, play]);

  const stop = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setPlaybackState('stopped');
    setCurrentTime(0);
    restoreBgmIfWasActive();
  }, [restoreBgmIfWasActive]);

  const seek = useCallback((timeSeconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = timeSeconds;
      setCurrentTime(timeSeconds);
    }
  }, []);

  const setVolume = useCallback((val: number) => {
    const clamped = Math.max(0, Math.min(1, val));
    setVolumeState(clamped);
    if (videoRef.current) {
      videoRef.current.volume = clamped;
    }
    if (clamped > 0 && isMuted) {
      setIsMuted(false);
      if (videoRef.current) videoRef.current.muted = false;
    }
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
      }
      return next;
    });
  }, []);

  const toggleCaptions = useCallback(() => {
    setShowCaptions((prev) => !prev);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (!containerRef.current) return;

    try {
      if (!document.fullscreenElement) {
        if (containerRef.current.requestFullscreen) {
          await containerRef.current.requestFullscreen();
          setIsFullscreen(true);
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
          setIsFullscreen(false);
        }
      }
    } catch (e) {
      console.warn('Fullscreen API notice:', e);
    }
  }, []);

  // Listen to browser fullscreen changes (e.g. Esc key)
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Sync volume state to video element when video element changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume;
      videoRef.current.muted = isMuted;
    }
  }, [selectedVideo, volume, isMuted]);

  // Clean up on unmount
  useEffect(() => {
    const videoEl = videoRef.current;
    return () => {
      if (videoEl) {
        videoEl.pause();
      }
      restoreBgmIfWasActive();
    };
  }, [restoreBgmIfWasActive]);

  return {
    selectedVideo,
    playbackState,
    currentTime,
    duration,
    volume,
    isMuted,
    isFullscreen,
    showCaptions,
    videoRef,
    containerRef,
    openVideo,
    closePlayer,
    play,
    pause,
    togglePlay,
    stop,
    seek,
    setVolume,
    toggleMute,
    toggleCaptions,
    toggleFullscreen,
    handleLoadedMetadata,
    handleTimeUpdate,
    handlePlay,
    handlePause,
    handleEnded,
    handleError,
  };
}
