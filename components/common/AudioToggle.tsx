'use client';

import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '@/providers/AudioProvider';
import { cn } from '@/utils';

export function AudioToggle({ className }: { className?: string }) {
  const { isPlaying, togglePlay } = useAudio();

  return (
    <button
      onClick={togglePlay}
      aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
      className={cn(
        'fixed top-6 right-6 z-50 p-3 rounded-full bg-[#18181B]/80 backdrop-blur-md border border-white/10 text-white/80 hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg',
        isPlaying && 'border-[#FF4D8D]/50 text-[#FF4D8D] shadow-[0_0_15px_rgba(255,77,141,0.3)]',
        className
      )}
    >
      {isPlaying ? (
        <Volume2 className="w-5 h-5 animate-pulse" />
      ) : (
        <VolumeX className="w-5 h-5" />
      )}
    </button>
  );
}
