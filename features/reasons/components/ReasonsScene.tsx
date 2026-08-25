'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { reasonsData } from '../constants/reasonsData';
import { ReasonCard } from './ReasonCard';
import { ReasonNavigation } from './ReasonNavigation';
import { ReasonProgress } from './ReasonProgress';
import { cardSlideVariants, reducedMotionCardVariants } from '../animations/reasonVariants';

export function ReasonsScene() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const reasons = reasonsData.reasons;
  const activeReason = reasons[currentIndex];
  const isLast = currentIndex === reasons.length - 1;

  const handleNext = useCallback(() => {
    if (currentIndex < reasons.length - 1) {
      setDirection(1);
      setCurrentIndex(prev => prev + 1);
    } else if (!isCompleted) {
      // Mark as completed on the final reason
      setIsCompleted(true);
    } else {
      // Already completed — scroll to next section if it exists
      // Uses the section registry id 'games' from constants/sections.ts
      const nextSection = document.getElementById('games');
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [currentIndex, reasons.length, isCompleted]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const section = document.getElementById('reasons');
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

  const activeVariants = shouldReduceMotion ? reducedMotionCardVariants : cardSlideVariants;

  return (
    <SectionLayout id="reasons" className="relative bg-[#09090B] overflow-hidden min-h-screen flex flex-col justify-center">

      {/* Ambient Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Soft radial glow that subtly shifts */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF4D8D]/[0.04] via-transparent to-[#7C3AED]/[0.04]" />
        {/* Grain overlay */}
        <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <ContentContainer className="relative z-10 w-full h-full min-h-[80vh] flex flex-col items-center justify-center pt-16 pb-24">

        {/* Section Header — visible once, at the top */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-8"
        >
          <span className="text-xs font-medium tracking-[0.3em] text-[#FF4D8D]/50 uppercase block mb-2">
            50 Reasons
          </span>
          <h2 className="text-lg md:text-xl text-white/30 font-light tracking-wide">
            Why I Love You
          </h2>
        </motion.div>

        {/* Card Presentation Area */}
        <div className="relative w-full flex-grow flex items-center justify-center overflow-hidden">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeReason.id}
              custom={direction}
              variants={activeVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="absolute inset-0 flex items-center justify-center"
            >
              <ReasonCard
                data={activeReason}
                isActive={true}
                isCompleted={isLast && isCompleted}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Completion Message */}
        <AnimatePresence>
          {isCompleted && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm text-[#FF4D8D]/60 font-medium tracking-wide mb-4"
            >
              You&apos;ve read all 50 reasons ✦
            </motion.p>
          )}
        </AnimatePresence>

        {/* Progress + Navigation */}
        <div className="flex flex-col items-center gap-4 w-full pointer-events-none">
          <ReasonProgress
            currentIndex={currentIndex}
            totalReasons={reasons.length}
          />
          <ReasonNavigation
            currentIndex={currentIndex}
            totalReasons={reasons.length}
            isCompleted={isCompleted}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        </div>

      </ContentContainer>
    </SectionLayout>
  );
}
