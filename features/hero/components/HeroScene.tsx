'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { GlowButton } from '@/components/ui/GlowButton';
import { heroContainerVariant, textRevealVariant, backgroundMotionVariant } from '../animations/heroVariants';
// We are skipping Audio registration as per user request, but we can still import useAudio for the button click
import { useAudio } from '@/providers/AudioProvider';

export function HeroScene() {
  const { playSFX } = useAudio();

  const handleBegin = () => {
    // Play interaction sound if available
    try {
      playSFX('click');
    } catch {
      // Ignore if not initialized
    }
    
    // Smooth scroll to the journey section
    const journeySection = document.getElementById('journey');
    if (journeySection) {
      journeySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <SectionLayout id="hero" className="relative overflow-hidden min-h-[100svh] flex items-center justify-center">
      {/* Atmospheric Background Layer */}
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none"
        variants={backgroundMotionVariant}
        initial="initial"
        animate="animate"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF4D8D]/10 via-transparent to-[#7C3AED]/10 opacity-50 blur-3xl" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF4D8D]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7C3AED]/5 rounded-full blur-[100px]" />
      </motion.div>

      {/* Main Content */}
      <ContentContainer className="relative z-10 flex flex-col justify-center items-center text-center">
        <motion.div
          className="space-y-12 max-w-2xl items-center text-center px-4"
          variants={heroContainerVariant}
          initial="hidden"
          animate="visible"
        >
          {/* Metadata / Small intro badge */}
          <motion.div variants={textRevealVariant}>
            <div className="inline-block px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs sm:text-sm font-medium tracking-widest text-[#FF4D8D] uppercase">
              Project Aurora
            </div>
          </motion.div>

          {/* Primary Cinematic Message */}
          <motion.h1 
            variants={textRevealVariant}
            className="text-5xl sm:text-7xl font-bold tracking-tight text-white leading-tight"
          >
            A Living Digital <span className="bg-gradient-to-r from-[#FF4D8D] via-[#7C3AED] to-[#FFD166] bg-clip-text text-transparent">Memory</span>
          </motion.h1>

          {/* Supporting Story Text */}
          <motion.p 
            variants={textRevealVariant}
            className="text-lg sm:text-xl text-[#A1A1AA] font-light leading-relaxed max-w-xl mx-auto"
          >
            Welcome to the beginning of our journey. Every moment captured, every pixel carefully placed to tell our story.
          </motion.p>

          {/* Interactive CTA */}
          <motion.div variants={textRevealVariant} className="pt-8">
            <GlowButton variant="primary" size="lg" onClick={handleBegin}>
              Begin Experience
            </GlowButton>
          </motion.div>
        </motion.div>
      </ContentContainer>
    </SectionLayout>
  );
}
