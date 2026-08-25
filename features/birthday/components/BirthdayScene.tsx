'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { Gift, Heart } from 'lucide-react';
import { useBirthdayCelebration } from '../hooks/useBirthdayCelebration';
import { BIRTHDAY_MESSAGES } from '../constants/birthdayContent';
import { CelebrationEffects } from './CelebrationEffects';
import { BirthdayMessage } from './BirthdayMessage';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cinematicRevealVariants, fadeExitVariants, reducedMotionVariants } from '../animations/birthdayVariants';

export function BirthdayScene() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // 1. Listen for dynamic birthday unlock changes (Countdown completion event)
  useEffect(() => {
    const checkUnlock = () => {
      if (typeof window !== 'undefined') {
        const unlocked = sessionStorage.getItem('aurora_birthday_unlocked') === 'true';
        setIsUnlocked(unlocked);
      }
    };

    checkUnlock();
    window.addEventListener('aurora_birthday_unlock_change', checkUnlock);
    return () => window.removeEventListener('aurora_birthday_unlock_change', checkUnlock);
  }, []);

  // 2. Use IntersectionObserver to start sequence only when birthday section is visible in viewport
  useEffect(() => {
    if (!isUnlocked) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActive(true);
          observer.disconnect(); // Trigger sequence start once
        }
      },
      { threshold: 0.2 }
    );

    const el = sectionRef.current;
    if (el) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [isUnlocked]);

  const handleEndingTransition = () => {
    // Smoothly scroll to the next section: ending
    const endingSection = document.getElementById('ending');
    if (endingSection) {
      endingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const { phase, messageIndex, handleNextMessage } = useBirthdayCelebration(isActive);

  if (!isUnlocked) {
    return null; // Renders absolutely nothing when locked
  }

  const currentMessage = BIRTHDAY_MESSAGES[messageIndex];
  const variants = shouldReduceMotion ? reducedMotionVariants : cinematicRevealVariants;

  return (
    <div id="birthday" ref={sectionRef} className="w-full">
      <SectionLayout
        className="relative bg-[#09090B] min-h-screen flex flex-col justify-center items-center py-20 border-t border-white/5 overflow-hidden"
      >
        <CelebrationEffects />

        <ContentContainer className="relative z-10 w-full h-full flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {phase === 'intro' && (
            <motion.div
              key="birthday-phase-intro"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={shouldReduceMotion ? reducedMotionVariants : { ...variants, ...fadeExitVariants }}
              className="flex flex-col items-center text-center space-y-6 max-w-md px-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#FF4D8D] to-[#7C3AED] flex items-center justify-center shadow-lg shadow-purple-500/10 mb-2">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-light text-white tracking-wide">
                Magical Moments
              </h2>
              <p className="text-sm text-[#A1A1AA] font-light leading-relaxed">
                Step into a space created just for you. Take a deep breath as the celebration begins.
              </p>
            </motion.div>
          )}

          {phase === 'celebration' && (
            <motion.div
              key="birthday-phase-celebration"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={shouldReduceMotion ? reducedMotionVariants : { ...variants, ...fadeExitVariants }}
              className="flex flex-col items-center text-center space-y-6 max-w-md px-6"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#FFD166]/20 blur-[40px] rounded-full" />
                <span className="relative inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest text-[#FFD166] bg-[#FFD166]/10 border border-[#FFD166]/30 uppercase animate-pulse">
                  For You
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-light text-white tracking-wide">
                Our Climax
              </h2>
              <p className="text-sm text-[#A1A1AA] font-light leading-relaxed">
                Every smile shared, every letter written, and every memory kept has led to this special moment.
              </p>
            </motion.div>
          )}

          {phase === 'message' && (
            <motion.div
              key="birthday-phase-message"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={shouldReduceMotion ? reducedMotionVariants : { ...variants, ...fadeExitVariants }}
              className="w-full"
            >
              <BirthdayMessage
                message={currentMessage}
                onNext={() => handleNextMessage(BIRTHDAY_MESSAGES.length, handleEndingTransition)}
              />
            </motion.div>
          )}

          {phase === 'complete' && (
            <motion.div
              key="birthday-phase-complete"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={shouldReduceMotion ? reducedMotionVariants : { ...variants, ...fadeExitVariants }}
              className="flex flex-col items-center text-center space-y-6 max-w-md px-6"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#FF4D8D] flex items-center justify-center shadow-lg shadow-pink-500/10 mb-2">
                <Heart className="w-8 h-8 text-white animate-pulse" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-light text-white tracking-wide">
                The Journey Complete
              </h2>
              <p className="text-sm text-[#A1A1AA] font-light leading-relaxed">
                Thank you for celebrating with me. The ending chapter awaits. Click below to continue.
              </p>
              <button
                onClick={handleEndingTransition}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold tracking-[0.2em] text-[#FF4D8D] bg-[#FF4D8D]/10 hover:bg-[#FF4D8D]/20 border border-[#FF4D8D]/30 uppercase transition-all duration-300 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50 focus:ring-offset-2"
                aria-label="Continue to the Ending section"
              >
                Open Ending
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </ContentContainer>
      </SectionLayout>
    </div>
  );
}
