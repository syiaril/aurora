'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, MapPin, Film } from 'lucide-react';
import { VideoMemory } from '../types';
import { cardHoverVariants, playButtonVariants } from '../animations/videoVariants';

interface VideoCardProps {
  video: VideoMemory;
  isSelected?: boolean;
  onSelect: (video: VideoMemory) => void;
}

export function VideoCard({ video, isSelected = false, onSelect }: VideoCardProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(video);
    }
  };

  return (
    <motion.div
      variants={cardHoverVariants}
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      onClick={() => onSelect(video)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Play memory video: ${video.title}`}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-rose-500/50 cursor-pointer ${
        isSelected
          ? 'border-rose-500/80 bg-rose-950/20 shadow-lg shadow-rose-500/10'
          : 'border-white/10 bg-black/40 hover:border-rose-400/40 hover:bg-black/60'
      }`}
    >
      {/* Visual Thumbnail / Poster Preview */}
      <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-rose-950/40 via-purple-950/30 to-black">
        {video.thumbnailUrl ? (
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              // Gracefully hide broken image element and show cinematic fallback state
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        ) : null}

        {/* Cinematic Backdrop Glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Category Pill */}
        <div className="absolute top-3 left-3 z-10">
          <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-xs font-medium text-rose-200/90 backdrop-blur-md">
            <Film className="h-3 w-3 text-rose-400" />
            <span className="capitalize">{video.category}</span>
          </span>
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-3 right-3 z-10">
          <span className="inline-flex items-center gap-1 rounded-md bg-black/70 px-2 py-0.5 text-xs font-mono text-white/80 backdrop-blur-md">
            <Clock className="h-3 w-3 text-rose-400" />
            {video.formattedDuration}
          </span>
        </div>

        {/* Centered Play Button Overlay */}
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <motion.div
            variants={playButtonVariants}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-rose-400/50 bg-rose-500/80 text-white shadow-lg shadow-rose-500/30 backdrop-blur-md group-hover:bg-rose-500 group-hover:scale-110 transition-all duration-300"
          >
            <Play className="h-5 w-5 fill-current translate-x-0.5" />
          </motion.div>
        </div>
      </div>

      {/* Card Metadata */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-rose-200/70 mb-1.5">
          <span>{video.date}</span>
          {video.location && (
            <span className="inline-flex items-center gap-1 truncate max-w-[140px] text-white/50">
              <MapPin className="h-3 w-3 text-rose-400/80 shrink-0" />
              {video.location}
            </span>
          )}
        </div>

        <h3 className="text-base font-semibold text-white/90 group-hover:text-rose-200 transition-colors line-clamp-1">
          {video.title}
        </h3>

        <p className="mt-1.5 text-xs text-white/60 line-clamp-2 leading-relaxed">
          {video.description}
        </p>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
          {video.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-rose-200/60"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
