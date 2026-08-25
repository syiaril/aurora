'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useVoice } from '../context/VoiceProvider';
import { waveformBarVariants } from '../animations/voiceVariants';
import { cn } from '@/utils';

interface WaveformVisualizerProps {
  className?: string;
  bars?: number;
}

export function WaveformVisualizer({ className, bars = 16 }: WaveformVisualizerProps) {
  const { playbackState } = useVoice();
  
  // Create an array of the given length
  const barArray = Array.from({ length: bars });

  const getVariant = () => {
    switch (playbackState) {
      case 'playing': return 'playing';
      case 'loading': return 'idle'; // Could have a specific loading state
      case 'paused': return 'paused';
      default: return 'idle';
    }
  };

  return (
    <div className={cn('flex items-end justify-center gap-1 h-12', className)} aria-hidden="true">
      {barArray.map((_, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={waveformBarVariants}
          initial="idle"
          animate={getVariant()}
          className="w-1.5 bg-[#FF4D8D]/70 rounded-full origin-bottom"
          style={{ height: '100%' }}
        />
      ))}
    </div>
  );
}
