'use client';

import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Square, X, Volume2, VolumeX } from 'lucide-react';
import { useVoice } from '../context/VoiceProvider';
import { VOICE_MESSAGES } from '../constants/voiceData';
import { playerVariants, reducedMotionVariants } from '../animations/voiceVariants';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { WaveformVisualizer } from './WaveformVisualizer';

export function VoicePlayer() {
  const { 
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
    seek 
  } = useVoice();
  
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? reducedMotionVariants : playerVariants;
  
  const progressRef = useRef<HTMLDivElement>(null);

  const message = VOICE_MESSAGES.find(m => m.id === activeVoiceId);

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current || !duration) return;
    const rect = progressRef.current.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seek(percent * duration);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (!message) return null;

  return (
    <motion.div
      key="voice-player"
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="fixed inset-x-0 bottom-0 z-50 p-4 md:p-8 flex justify-center pointer-events-none"
    >
      <div className="w-full max-w-4xl bg-[#18181B]/95 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-8 shadow-2xl pointer-events-auto">
        
        {/* Left column: Transcript */}
        <div className="flex-1 max-h-[30vh] md:max-h-[250px] overflow-y-auto pr-4 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
          <div className="flex items-center justify-between mb-4 sticky top-0 bg-[#18181B]/95 backdrop-blur-md pb-2">
            <div>
              <h3 className="text-xl font-semibold text-white/90">{message.title}</h3>
              <p className="text-sm text-white/40">{message.speaker} • {message.date}</p>
            </div>
            <button
              onClick={() => setActiveVoiceId(null)}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
              aria-label="Close player"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-white/70 leading-relaxed font-light whitespace-pre-wrap text-base">
            {message.transcript}
          </p>
        </div>

        {/* Right column: Controls & Visualizer */}
        <div className="w-full md:w-80 flex flex-col justify-end gap-6 border-t border-white/5 md:border-t-0 md:border-l md:pl-8 pt-6 md:pt-0">
          
          <div className="flex-1 flex flex-col items-center justify-center min-h-[60px]">
             {playbackState === 'error' ? (
                <div className="text-red-400/80 text-sm">Failed to load audio</div>
             ) : playbackState === 'loading' ? (
                <div className="text-white/40 text-sm animate-pulse">Loading audio...</div>
             ) : (
                <WaveformVisualizer bars={24} className="w-full" />
             )}
          </div>

          {/* Progress Bar */}
          <div className="flex flex-col gap-2">
            <div 
              ref={progressRef}
              onClick={handleProgressClick}
              className="h-2 w-full bg-white/10 rounded-full cursor-pointer overflow-hidden group relative"
            >
              <div 
                className="h-full bg-[#FF4D8D] rounded-full transition-all duration-75 relative"
                style={{ width: `${progressPercent}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <div className="flex justify-between text-xs text-white/40 font-mono">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setVolume(volume === 0 ? 1 : 0)}
              className="text-white/40 hover:text-white transition-colors p-2"
              aria-label={volume === 0 ? "Unmute" : "Mute"}
            >
              {volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-4">
              <button
                onClick={stop}
                disabled={playbackState === 'idle' || playbackState === 'loading'}
                className="p-2 text-white/40 hover:text-white transition-colors disabled:opacity-30"
                aria-label="Stop"
              >
                <Square className="w-5 h-5" />
              </button>
              
              <button
                onClick={playbackState === 'playing' ? pause : play}
                disabled={playbackState === 'loading' || playbackState === 'error'}
                className="w-14 h-14 rounded-full bg-[#FF4D8D] text-white flex items-center justify-center hover:bg-[#FF4D8D]/80 hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100 shadow-[0_0_20px_rgba(255,77,141,0.2)]"
                aria-label={playbackState === 'playing' ? "Pause" : "Play"}
              >
                {playbackState === 'playing' ? (
                  <Pause className="w-6 h-6 fill-current" />
                ) : (
                  <Play className="w-6 h-6 fill-current ml-1" />
                )}
              </button>
            </div>
            
            <div className="w-9" /> {/* Spacer for centering play button relative to mute */}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
