'use client';

import React, { useRef, useCallback } from 'react';

interface VideoProgressProps {
  currentTime: number;
  duration: number;
  onSeek: (timeSeconds: number) => void;
  disabled?: boolean;
}

export function VideoProgress({ currentTime, duration, onSeek, disabled = false }: VideoProgressProps) {
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const calculateTimeFromEvent = useCallback(
    (e: React.PointerEvent<HTMLDivElement> | PointerEvent) => {
      if (!progressBarRef.current || duration <= 0) return 0;
      const rect = progressBarRef.current.getBoundingClientRect();
      const clickX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const percentage = clickX / rect.width;
      return percentage * duration;
    },
    [duration]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || duration <= 0) return;
    const seekTime = calculateTimeFromEvent(e);
    onSeek(seekTime);

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const time = calculateTimeFromEvent(moveEvent);
      onSeek(time);
    };

    const handlePointerUp = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled || duration <= 0) return;
    const step = 5; // 5 seconds jump
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      onSeek(Math.min(duration, currentTime + step));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      onSeek(Math.max(0, currentTime - step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      onSeek(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      onSeek(duration);
    }
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={progressBarRef}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      tabIndex={disabled ? -1 : 0}
      role="slider"
      aria-label="Video playback seeker"
      aria-valuemin={0}
      aria-valuemax={duration || 100}
      aria-valuenow={Math.round(currentTime)}
      aria-valuetext={`${Math.round(currentTime)} seconds of ${Math.round(duration)} seconds`}
      className={`group relative flex h-6 w-full cursor-pointer items-center focus:outline-none ${
        disabled ? 'cursor-not-allowed opacity-50' : ''
      }`}
    >
      {/* Track background */}
      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/20 transition-all duration-200 group-hover:h-2.5 group-focus-visible:h-2.5">
        {/* Progress Fill */}
        <div
          className="h-full bg-gradient-to-r from-rose-500 to-pink-500 rounded-full transition-all duration-75"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Scrubber Knob */}
      <div
        className="absolute top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full border-2 border-white bg-rose-500 shadow-md shadow-rose-500/40 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 -ml-1.75 pointer-events-none"
        style={{ left: `${progressPercent}%` }}
      />
    </div>
  );
}
