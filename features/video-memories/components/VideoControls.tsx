'use client';

import React from 'react';
import {
  Play,
  Pause,
  Square,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Subtitles,
} from 'lucide-react';
import { VideoPlaybackState } from '../types';
import { VideoProgress } from './VideoProgress';

interface VideoControlsProps {
  playbackState: VideoPlaybackState;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isFullscreen: boolean;
  showCaptions: boolean;
  hasCaptions?: boolean;
  onTogglePlay: () => void;
  onStop: () => void;
  onSeek: (time: number) => void;
  onSetVolume: (vol: number) => void;
  onToggleMute: () => void;
  onToggleCaptions: () => void;
  onToggleFullscreen: () => void;
}

function formatTime(seconds: number): string {
  if (isNaN(seconds) || !isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function VideoControls({
  playbackState,
  currentTime,
  duration,
  volume,
  isMuted,
  isFullscreen,
  showCaptions,
  hasCaptions = false,
  onTogglePlay,
  onStop,
  onSeek,
  onSetVolume,
  onToggleMute,
  onToggleCaptions,
  onToggleFullscreen,
}: VideoControlsProps) {
  const isPlaying = playbackState === 'playing';

  return (
    <div className="flex flex-col gap-2 w-full bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 text-white backdrop-blur-sm rounded-b-2xl">
      {/* Seeker / Progress Bar */}
      <VideoProgress
        currentTime={currentTime}
        duration={duration}
        onSeek={onSeek}
        disabled={playbackState === 'loading' || playbackState === 'error'}
      />

      {/* Primary Buttons & Options */}
      <div className="flex items-center justify-between gap-3 pt-1">
        {/* Left Side: Play/Pause, Stop, Time Display */}
        <div className="flex items-center gap-2">
          {/* Play/Pause */}
          <button
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-rose-500 text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 fill-current translate-x-0.5" />
            )}
          </button>

          {/* Stop */}
          <button
            onClick={onStop}
            aria-label="Stop video"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white/80 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
          >
            <Square className="h-3.5 w-3.5 fill-current" />
          </button>

          {/* Timestamp */}
          <div className="ml-2 font-mono text-xs text-white/80 select-none">
            <span>{formatTime(currentTime)}</span>
            <span className="mx-1 text-white/40">/</span>
            <span className="text-white/60">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Right Side: Captions, Volume, Fullscreen */}
        <div className="flex items-center gap-3">
          {/* Captions Toggle */}
          {hasCaptions && (
            <button
              onClick={onToggleCaptions}
              aria-label={showCaptions ? 'Disable captions' : 'Enable captions'}
              className={`flex h-8 px-2 items-center gap-1 rounded-md text-xs font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-rose-500/50 ${
                showCaptions ? 'bg-rose-500/30 text-rose-200 border border-rose-400/40' : 'bg-white/10 text-white/60 hover:text-white'
              }`}
            >
              <Subtitles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">CC</span>
            </button>
          )}

          {/* Volume Control */}
          <div className="flex items-center gap-1.5 group">
            <button
              onClick={onToggleMute}
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              className="flex h-8 w-8 items-center justify-center rounded-full text-white/80 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-4 w-4 text-rose-400" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>

            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => onSetVolume(parseFloat(e.target.value))}
              aria-label="Volume slider"
              className="h-1 w-16 accent-rose-500 cursor-pointer hidden sm:block"
            />
          </div>

          {/* Fullscreen Toggle */}
          <button
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/80 hover:text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50"
          >
            {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
