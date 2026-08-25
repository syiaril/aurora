'use client';

import React from 'react';
import { Calendar, MapPin, Tag } from 'lucide-react';
import { VideoMemory } from '../types';

interface VideoMetadataProps {
  video: VideoMemory;
  currentTime?: number;
  showCaptions?: boolean;
}

export function VideoMetadata({ video, currentTime = 0, showCaptions = true }: VideoMetadataProps) {
  // Find current active caption
  const currentCaption = showCaptions && video.captions
    ? video.captions.find((cap) => currentTime >= cap.start && currentTime <= cap.end)
    : null;

  return (
    <div className="space-y-4 text-white">
      {/* Captions Overlay Banner (when active during playback) */}
      {currentCaption && (
        <div className="animate-fade-in rounded-lg bg-black/80 border border-rose-500/30 px-4 py-2 text-center text-sm font-medium text-rose-100 shadow-md backdrop-blur-md">
          <span>&ldquo;{currentCaption.text}&rdquo;</span>
        </div>
      )}

      {/* Main Metadata Section */}
      <div className="flex flex-col gap-2 border-t border-white/10 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-rose-200/70">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-rose-400" />
              {video.date}
            </span>
            {video.location && (
              <span className="flex items-center gap-1 text-white/60">
                <MapPin className="h-3.5 w-3.5 text-rose-400" />
                {video.location}
              </span>
            )}
          </div>
          <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 text-[11px] font-medium text-rose-300 capitalize border border-rose-500/30">
            {video.category}
          </span>
        </div>

        <h2 className="text-xl font-bold text-white tracking-tight">{video.title}</h2>

        <p className="text-sm text-white/75 leading-relaxed font-light">{video.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <Tag className="h-3.5 w-3.5 text-rose-400/70" />
          {video.tags.map((t) => (
            <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-white/60">
              #{t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
