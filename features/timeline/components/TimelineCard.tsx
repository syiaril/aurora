// features/timeline/components/TimelineCard.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TimelineEvent } from '../types';
import { timelineCardVariantLeft, timelineCardVariantRight } from '../animations/timelineVariants';
import { cn } from '@/utils';

interface TimelineCardProps {
  event: TimelineEvent;
  isLeft: boolean;
}

export function TimelineCard({ event, isLeft }: TimelineCardProps) {
  const isPendingDate = event.event_date === '1970-01-01';
  const displayDate = isPendingDate ? 'Date Pending' : formatDate(event.event_date);

  const cardVariants = isLeft ? timelineCardVariantLeft : timelineCardVariantRight;

  return (
    <motion.div
      variants={cardVariants}
      className={cn(
        'w-full md:w-[calc(50%-2rem)] flex mb-12 justify-center',
        isLeft ? 'md:mr-auto' : 'md:ml-auto'
      )}
    >
      {/* Content Container */}
      <div 
        className="w-full max-w-lg p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-xl transition-all duration-300 hover:border-white/20 hover:bg-white/10"
      >
        {/* Card Header (Date & Category) */}
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs uppercase tracking-widest text-[#FF4D8D] font-semibold">
            {displayDate}
          </span>
          {event.category && event.category !== 'pending' && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-medium bg-[#7C3AED]/20 text-[#7C3AED] border border-[#7C3AED]/30">
              {event.category}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-2 leading-snug">
          {event.title}
        </h3>

        {/* Description */}
        <p className="text-sm sm:text-base text-[#A1A1AA] font-light leading-relaxed">
          {event.description}
        </p>

        {/* Optional Media (Image or Video) */}
        {event.media_url && (
          <div className="mt-4 rounded-lg overflow-hidden border border-white/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={event.media_url} 
              alt={event.title} 
              className="w-full h-48 object-cover opacity-85 hover:opacity-100 transition-opacity duration-300"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}

function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return dateStr;
  }
}
