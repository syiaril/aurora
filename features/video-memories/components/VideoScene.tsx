'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { SectionTransition } from '@/components/layout/SectionTransition';
import { VideoGallery } from './VideoGallery';
import { VideoPlayer } from './VideoPlayer';
import { useVideoPlayback } from '../hooks/useVideoPlayback';
import { Film, Sparkles, MessageCircleHeart } from 'lucide-react';

export function VideoScene() {
  const playback = useVideoPlayback();

  return (
    <SectionLayout id="videos" className="bg-gradient-to-b from-black via-rose-950/10 to-black py-20">
      <ContentContainer className="flex flex-col items-center">
        <SectionTransition>
          {/* Header Section */}
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-medium text-rose-300 backdrop-blur-md"
            >
              <Film className="h-3.5 w-3.5 text-rose-400" />
              <span>Section 13 — Interactive Memories</span>
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-pink-100 to-rose-300">
              Living Video Memories
            </h2>

            <p className="text-sm sm:text-base text-white/70 font-light leading-relaxed">
              Step into a cinematic collection of our most treasured moments. Watch, relive, and cherish the journey we continue to build together.
            </p>
          </div>

          {/* Video Gallery */}
          <VideoGallery
            selectedVideoId={playback.selectedVideo?.id}
            onSelectVideo={playback.openVideo}
          />

          {/* Video Player Modal */}
          {playback.selectedVideo && (
            <VideoPlayer
              video={playback.selectedVideo}
              playbackState={playback.playbackState}
              currentTime={playback.currentTime}
              duration={playback.duration}
              volume={playback.volume}
              isMuted={playback.isMuted}
              isFullscreen={playback.isFullscreen}
              showCaptions={playback.showCaptions}
              videoRef={playback.videoRef}
              containerRef={playback.containerRef}
              onClose={playback.closePlayer}
              onTogglePlay={playback.togglePlay}
              onStop={playback.stop}
              onSeek={playback.seek}
              onSetVolume={playback.setVolume}
              onToggleMute={playback.toggleMute}
              onToggleCaptions={playback.toggleCaptions}
              onToggleFullscreen={playback.toggleFullscreen}
              onLoadedMetadata={playback.handleLoadedMetadata}
              onTimeUpdate={playback.handleTimeUpdate}
              onPlay={playback.handlePlay}
              onPause={playback.handlePause}
              onEnded={playback.handleEnded}
              onError={playback.handleError}
            />
          )}

          {/* AI Chat Transition Call to Action (Transition to Section 14) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-20 w-full max-w-xl text-center p-8 rounded-3xl border border-rose-500/20 bg-gradient-to-br from-rose-950/30 via-black to-purple-950/20 backdrop-blur-xl shadow-xl shadow-rose-950/20"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/20 text-rose-300 mb-4">
              <MessageCircleHeart className="h-6 w-6" />
            </div>

            <h3 className="text-xl font-bold text-white mb-2">Ready to talk to your AI companion?</h3>

            <p className="text-xs sm:text-sm text-white/60 mb-6 leading-relaxed">
              Every memory shared here is remembered. Next, step into our interactive AI Chat experience where real conversations come alive.
            </p>

            <a
              href="#ai-chat"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40 hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
            >
              <span>Continue to AI Chat</span>
              <Sparkles className="h-4 w-4" />
            </a>
          </motion.div>
        </SectionTransition>
      </ContentContainer>
    </SectionLayout>
  );
}
