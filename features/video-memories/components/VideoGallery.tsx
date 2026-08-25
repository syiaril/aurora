'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { VideoCategory, VideoMemory } from '../types';
import { VIDEO_CATEGORIES, VIDEO_MEMORIES } from '../constants/videoData';
import { VideoCard } from './VideoCard';
import { containerVariants, itemVariants } from '../animations/videoVariants';
import { Sparkles } from 'lucide-react';

interface VideoGalleryProps {
  selectedVideoId?: string | null;
  onSelectVideo: (video: VideoMemory) => void;
}

export function VideoGallery({ selectedVideoId, onSelectVideo }: VideoGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<VideoCategory>('all');

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'all') return VIDEO_MEMORIES;
    return VIDEO_MEMORIES.filter((vid) => vid.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="w-full space-y-6">
      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {VIDEO_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-rose-500/50 ${
                isActive
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat.label}
              {isActive && (
                <motion.div
                  layoutId="activeCategoryIndicator"
                  className="absolute inset-0 rounded-full border border-rose-400/40"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Video Cards Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        key={activeCategory}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filteredVideos.map((video) => (
          <motion.div key={video.id} variants={itemVariants}>
            <VideoCard
              video={video}
              isSelected={video.id === selectedVideoId}
              onSelect={onSelectVideo}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State Fallback (Safety) */}
      {filteredVideos.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-white/10 rounded-2xl p-8 bg-black/20">
          <Sparkles className="h-8 w-8 text-rose-400/60 mb-2 animate-pulse" />
          <p className="text-sm font-medium text-white/70">No video memories found in this category.</p>
          <button
            onClick={() => setActiveCategory('all')}
            className="mt-3 text-xs text-rose-400 hover:underline"
          >
            Show all memories
          </button>
        </div>
      )}
    </div>
  );
}
