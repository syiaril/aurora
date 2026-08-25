'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, AlertCircle, Film } from 'lucide-react';
import { VideoMemory, VideoPlaybackState } from '../types';
import { modalVariants } from '../animations/videoVariants';
import { VideoControls } from './VideoControls';
import { VideoMetadata } from './VideoMetadata';

interface VideoPlayerProps {
  video: VideoMemory | null;
  playbackState: VideoPlaybackState;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isFullscreen: boolean;
  showCaptions: boolean;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  containerRef: React.RefObject<HTMLDivElement | null>;
  onClose: () => void;
  onTogglePlay: () => void;
  onStop: () => void;
  onSeek: (time: number) => void;
  onSetVolume: (vol: number) => void;
  onToggleMute: () => void;
  onToggleCaptions: () => void;
  onToggleFullscreen: () => void;
  onLoadedMetadata: () => void;
  onTimeUpdate: () => void;
  onPlay: () => void;
  onPause: () => void;
  onEnded: () => void;
  onError: () => void;
}

export function VideoPlayer({
  video,
  playbackState,
  currentTime,
  duration,
  volume,
  isMuted,
  isFullscreen,
  showCaptions,
  videoRef,
  containerRef,
  onClose,
  onTogglePlay,
  onStop,
  onSeek,
  onSetVolume,
  onToggleMute,
  onToggleCaptions,
  onToggleFullscreen,
  onLoadedMetadata,
  onTimeUpdate,
  onPlay,
  onPause,
  onEnded,
  onError,
}: VideoPlayerProps) {
  // Esc key listener to close player
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && video) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [video, onClose]);

  if (!video) return null;

  const isErrorOrMissing = playbackState === 'error' || !video.videoUrl;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/85 backdrop-blur-xl">
        {/* Backdrop Overlay Click to Close */}
        <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

        <motion.div
          ref={containerRef}
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative z-10 flex flex-col w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 shadow-2xl shadow-rose-950/40"
        >
          {/* Top Bar / Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/40">
            <div className="flex items-center gap-2">
              <Film className="h-5 w-5 text-rose-400" />
              <span className="font-semibold text-white/90 text-sm sm:text-base">
                Memory Theater
              </span>
            </div>
            <button
              onClick={onClose}
              aria-label="Close video player"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white/80 transition-all focus:outline-none focus:ring-2 focus:ring-rose-500/50"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Player Media Container */}
          <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
            {/* HTML5 Video Element */}
            {video.videoUrl && !isErrorOrMissing ? (
              <video
                ref={videoRef}
                src={video.videoUrl}
                poster={video.thumbnailUrl}
                playsInline
                preload="metadata"
                onLoadedMetadata={onLoadedMetadata}
                onTimeUpdate={onTimeUpdate}
                onPlay={onPlay}
                onPause={onPause}
                onEnded={onEnded}
                onError={onError}
                className="h-full w-full object-contain"
              />
            ) : null}

            {/* Development Fallback Poster view when video asset is absent/fails */}
            {isErrorOrMissing && (
              <div className="relative flex flex-col items-center justify-center h-full w-full p-6 text-center bg-gradient-to-br from-rose-950/60 via-neutral-950 to-purple-950/40">
                {video.thumbnailUrl && (
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-20 filter blur-sm"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                )}
                <div className="relative z-10 max-w-md space-y-3 p-6 rounded-2xl bg-black/60 border border-rose-500/20 backdrop-blur-md">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/20 text-rose-300">
                    <Sparkles className="h-6 w-6 animate-pulse" />
                  </div>
                  <h4 className="text-base font-semibold text-white/90">{video.title}</h4>
                  <p className="text-xs text-white/60 leading-relaxed">
                    Development Preview: Video asset is ready for drop-in placement under{' '}
                    <code className="text-rose-300 font-mono">public/assets/videos/</code>.
                  </p>
                  <div className="flex items-center justify-center gap-1 text-[11px] text-amber-300/80 pt-2 border-t border-white/10">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>Poster & metadata preview loaded cleanly</span>
                  </div>
                </div>
              </div>
            )}

            {/* Controls Overlay Bar */}
            <div className="absolute bottom-0 inset-x-0 z-20">
              <VideoControls
                playbackState={playbackState}
                currentTime={currentTime}
                duration={duration}
                volume={volume}
                isMuted={isMuted}
                isFullscreen={isFullscreen}
                showCaptions={showCaptions}
                hasCaptions={!!(video.captions && video.captions.length > 0)}
                onTogglePlay={onTogglePlay}
                onStop={onStop}
                onSeek={onSeek}
                onSetVolume={onSetVolume}
                onToggleMute={onToggleMute}
                onToggleCaptions={onToggleCaptions}
                onToggleFullscreen={onToggleFullscreen}
              />
            </div>
          </div>

          {/* Bottom Section: Detailed Metadata & Story */}
          <div className="p-6 overflow-y-auto max-h-[30vh] bg-black/40">
            <VideoMetadata
              video={video}
              currentTime={currentTime}
              showCaptions={showCaptions}
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
