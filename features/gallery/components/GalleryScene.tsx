'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { SectionTransition } from '@/components/layout/SectionTransition';
import { ImageGrid } from './ImageGrid';
import { FullscreenViewer } from './FullscreenViewer';
import { galleryData } from '../constants/galleryData';

export function GalleryScene() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const handleOpenViewer = (index: number) => {
    setSelectedImageIndex(index);
  };

  const handleCloseViewer = () => {
    setSelectedImageIndex(null);
  };

  const handleNavigate = (newIndex: number) => {
    setSelectedImageIndex(newIndex);
  };

  const isEmpty = galleryData.length === 0;

  return (
    <SectionLayout id="gallery" className="relative bg-[#09090B]">
      <ContentContainer className="flex flex-col py-24 md:py-32">
        <SectionTransition>
          <div className="mb-12 md:mb-20 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#FAFAFA] md:text-5xl">
              Gallery
            </h2>
            <p className="mt-4 text-base text-[#A1A1AA] md:text-lg">
              Visual memories along the journey.
            </p>
          </div>

          {isEmpty ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="flex min-h-[40vh] items-center justify-center rounded-2xl border border-white/5 bg-[#18181B]/50"
            >
              <p className="text-lg font-medium text-[#A1A1AA] md:text-xl">
                Awaiting Visuals
              </p>
            </motion.div>
          ) : (
            <ImageGrid images={galleryData} onImageClick={handleOpenViewer} />
          )}
        </SectionTransition>
      </ContentContainer>

      <AnimatePresence>
        {selectedImageIndex !== null && !isEmpty && (
          <FullscreenViewer
            images={galleryData}
            currentIndex={selectedImageIndex}
            onClose={handleCloseViewer}
            onNavigate={handleNavigate}
          />
        )}
      </AnimatePresence>
    </SectionLayout>
  );
}
