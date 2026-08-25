'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { relationshipWrappedData } from '../constants/wrappedData';
import { WrappedSlide } from './WrappedSlide';
import { WrappedNavigation } from './WrappedNavigation';
import { slideVariants } from '../animations/wrappedVariants';

export function RelationshipWrappedScene() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  
  const slides = relationshipWrappedData.slides;
  const activeSlide = slides[currentIndex];
  
  const handleNext = useCallback(() => {
    if (currentIndex < slides.length - 1) {
      setDirection(1);
      setCurrentIndex(prev => prev + 1);
    } else {
      // Reached the end. 
      // User clicks next on the final slide. This is the integration point for Section 09 - Reasons.
      // We simulate moving to the next section via standard scroll behavior if the container allows it.
      // Assuming a standard scroll to the next section ID if it exists:
      const nextSection = document.getElementById('reasons') || document.getElementById('journey'); // Fallback for now
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [currentIndex, slides.length]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only process keyboard if this section is likely in view (simple check)
      const section = document.getElementById('relationship-wrapped');
      if (!section) return;
      
      const rect = section.getBoundingClientRect();
      const isInView = rect.top >= -window.innerHeight / 2 && rect.bottom <= window.innerHeight * 1.5;
      
      if (!isInView) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  return (
    <SectionLayout id="relationship-wrapped" className="relative bg-[#09090B] overflow-hidden min-h-screen flex flex-col justify-center">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none transition-colors duration-1000 ease-in-out">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className={`absolute inset-0 bg-gradient-to-br ${activeSlide.accentColor || 'from-white/5 to-transparent'} opacity-30`}
          />
        </AnimatePresence>
        {/* Grain overlay */}
        <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      <ContentContainer className="relative z-10 w-full h-full min-h-[80vh] flex flex-col items-center justify-center pt-16 pb-24">
        
        {/* Slide Presentation Area */}
        <div className="relative w-full h-full flex-grow flex items-center justify-center overflow-hidden">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeSlide.id}
              custom={direction}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0 flex items-center justify-center"
            >
              <WrappedSlide data={activeSlide} isActive={true} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <WrappedNavigation
          currentIndex={currentIndex}
          totalSlides={slides.length}
          onNext={handleNext}
          onPrev={handlePrev}
        />
        
      </ContentContainer>
    </SectionLayout>
  );
}
