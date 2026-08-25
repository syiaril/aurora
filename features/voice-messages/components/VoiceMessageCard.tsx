'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Play, Mic, Clock } from 'lucide-react';
import { VoiceMessage } from '../types';
import { useVoice } from '../context/VoiceProvider';
import { cardItemVariants, reducedMotionVariants } from '../animations/voiceVariants';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/utils';

interface VoiceMessageCardProps {
  message: VoiceMessage;
}

export function VoiceMessageCard({ message }: VoiceMessageCardProps) {
  const { activeVoiceId, setActiveVoiceId, playbackState } = useVoice();
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? reducedMotionVariants : cardItemVariants;

  const isActive = activeVoiceId === message.id;
  
  // Format duration from seconds to m:ss
  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <motion.button
      variants={variants}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.02, y: -4 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      onClick={() => setActiveVoiceId(message.id)}
      aria-label={`Listen to ${message.title}`}
      className={cn(
        "group relative w-full text-left rounded-2xl border p-6 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50 flex flex-col gap-4 overflow-hidden",
        isActive 
          ? "border-[#FF4D8D]/50 bg-[#FF4D8D]/10 shadow-[0_0_20px_rgba(255,77,141,0.1)]" 
          : "border-white/10 bg-white/[0.03] hover:border-[#FF4D8D]/30 hover:bg-[#FF4D8D]/[0.04]"
      )}
    >
      {/* Top row */}
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <div className={cn(
            "p-2 rounded-full transition-colors duration-300",
            isActive ? "bg-[#FF4D8D] text-white" : "bg-white/10 text-white/60 group-hover:bg-[#FF4D8D]/20 group-hover:text-[#FF4D8D]"
          )}>
            {isActive && playbackState === 'playing' ? (
              <div className="w-4 h-4 flex items-center justify-center gap-0.5">
                <span className="w-1 h-2 bg-current rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1 h-3 bg-current rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1 h-2 bg-current rounded-full animate-bounce" />
              </div>
            ) : (
              <Mic className="w-4 h-4" />
            )}
          </div>
          <span className="text-xs font-medium tracking-widest text-white/40 uppercase">
            {message.date}
          </span>
        </div>
        
        <div className="flex items-center gap-1.5 text-xs text-white/40 group-hover:text-white/60 transition-colors">
          <Clock className="w-3.5 h-3.5" />
          {formatDuration(message.duration)}
        </div>
      </div>

      {/* Title */}
      <div>
        <h3 className="text-lg font-semibold text-white/90 group-hover:text-white transition-colors duration-200 leading-snug">
          {message.title}
        </h3>
        <p className="text-sm text-white/40 mt-1">
          From {message.speaker}
        </p>
      </div>

      {/* Play CTA */}
      <div className={cn(
        "flex items-center gap-2 text-sm transition-all duration-300 mt-2",
        isActive ? "text-[#FF4D8D]" : "text-white/30 group-hover:text-[#FF4D8D]/70"
      )}>
        <Play className="w-4 h-4" fill="currentColor" />
        <span className="font-medium">{isActive ? 'Currently Active' : 'Play Message'}</span>
      </div>

      {/* Hover accent */}
      {!isActive && (
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FF4D8D]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl" />
      )}
    </motion.button>
  );
}
