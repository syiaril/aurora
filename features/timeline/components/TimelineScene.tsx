// features/timeline/components/TimelineScene.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { useTimelineEvents } from '../hooks/useTimelineEvents';
import { TimelineCard } from './TimelineCard';
import { timelineContainerVariant, timelineLineVariant } from '../animations/timelineVariants';

export function TimelineScene() {
  const { events, isLoading, error } = useTimelineEvents();

  return (
    <SectionLayout id="timeline" className="relative bg-black/40 overflow-hidden py-24 min-h-screen">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#7C3AED]/5 rounded-full blur-[120px] pointer-events-none" />

      <ContentContainer className="relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-20">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Our Timeline
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1AA] font-light leading-relaxed">
            A chronological walk through the key moments that define our story together.
          </p>
        </div>

        {/* Loading and Graceful Fallback States */}
        {isLoading ? (
          <div className="flex justify-center items-center h-48">
            <div className="w-8 h-8 border-4 border-[#FF4D8D] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : error && events.length === 0 ? (
          <div className="text-center text-[#A1A1AA] py-12">
            <p>{error}</p>
          </div>
        ) : (
          /* Timeline Content Wrapper */
          <motion.div 
            variants={timelineContainerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="relative w-full max-w-5xl mx-auto flex flex-col items-center"
          >
            {/* Center / Left Vertical Timeline Line */}
            <motion.div 
              variants={timelineLineVariant}
              className="absolute h-full w-[2px] bg-gradient-to-b from-[#FF4D8D]/40 via-[#7C3AED]/40 to-[#FFD166]/10 left-4 md:left-1/2 -translate-x-1/2 top-0 transform origin-top pointer-events-none"
            />

            {/* Timeline Cards Container */}
            <div className="relative w-full flex flex-col pl-8 md:pl-0">
              {events.map((event, index) => {
                const isLeft = index % 2 === 0;
                return (
                  <div key={event.id} className="relative w-full flex flex-col items-center">
                    {/* Connecting Dot on the Timeline Line */}
                    <div 
                      className="absolute w-4 h-4 rounded-full bg-[#09090B] border-2 border-[#FF4D8D] left-[-24px] md:left-1/2 md:-translate-x-1/2 top-7 z-10 shadow-[0_0_8px_rgba(255,77,141,0.5)]" 
                      aria-hidden="true"
                    />
                    
                    <TimelineCard event={event} isLeft={isLeft} />
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </ContentContainer>
    </SectionLayout>
  );
}
