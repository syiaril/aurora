'use client';

import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { SectionTransition } from '@/components/layout/SectionTransition';
import { MapMarker } from './MapMarker';
import { MemoryDetail } from './MemoryDetail';
import { memoryLocations } from '../constants/memoryMapData';

export function MemoryMapScene() {
  const [activeMemoryId, setActiveMemoryId] = useState<string | null>(null);

  const activeMemory = memoryLocations.find(loc => loc.id === activeMemoryId);

  return (
    <SectionLayout id="memory-map" className="relative bg-[#09090B] overflow-hidden min-h-screen flex items-center justify-center py-20">
      {/* Cinematic Map Background */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 via-[#09090B] to-[#09090B]" />
        {/* Subtle grid pattern to suggest a map */}
        <div 
          className="absolute inset-0"
          style={{ 
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.07) 1px, transparent 0)', 
            backgroundSize: '64px 64px' 
          }}
        />
      </div>

      <ContentContainer className="relative z-10 w-full h-full min-h-[80vh] flex flex-col items-center justify-center">
        <SectionTransition className="w-full text-center mb-8 md:mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-[#FAFAFA] md:text-5xl">
            Memory Map
          </h2>
          <p className="text-sm text-white/40 max-w-md mx-auto leading-relaxed">
            Every place holds a piece of our story. Here are the locations that mean the most.
          </p>
        </SectionTransition>

        <SectionTransition className="w-full max-w-5xl" delay={0.2}>
          <div className="relative w-full aspect-[3/4] md:aspect-[21/9] rounded-3xl border border-white/5 bg-[#18181B]/40 backdrop-blur-md shadow-2xl overflow-hidden">
            {/* Map Surface containing markers */}
            <div className="absolute inset-0" role="application" aria-label="Interactive Memory Map">
              {memoryLocations.map(location => (
                <MapMarker
                  key={location.id}
                  location={location}
                  isActive={activeMemoryId === location.id}
                  onClick={() => setActiveMemoryId(location.id)}
                />
              ))}
            </div>

            {/* Memory Detail Overlay */}
            <div className="absolute inset-0 pointer-events-none flex flex-col justify-end md:justify-center items-center md:items-end p-4 md:p-8">
              <AnimatePresence mode="wait">
                {activeMemory && (
                  <MemoryDetail
                    key={activeMemory.id}
                    location={activeMemory}
                    onClose={() => setActiveMemoryId(null)}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>
        </SectionTransition>
      </ContentContainer>
    </SectionLayout>
  );
}
