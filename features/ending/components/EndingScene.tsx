'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { useEndingSequence } from '../hooks/useEndingSequence';
import { ENDING_CONTENT } from '../constants/endingContent';
import { FinalMessage } from './FinalMessage';
import { ClosingSequence } from './ClosingSequence';
import { EndCredits } from './EndCredits';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Heart, RefreshCw } from 'lucide-react';

export function EndingScene() {
  const [isActive, setIsActive] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Listen for dynamic birthday unlock changes (which must precede Ending)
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

  // Use IntersectionObserver to start sequence when visible in viewport
  useEffect(() => {
    if (!isUnlocked) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActive(true);
          observer.disconnect(); // Trigger sequence start once
        }
      },
      { threshold: 0.1 }
    );

    const el = sectionRef.current;
    if (el) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [isUnlocked]);

  const {
    status,
    handleMessagesComplete,
    handleClosingComplete,
    handleCreditsComplete,
    handleRestart,
  } = useEndingSequence(isActive);

  if (!isUnlocked) {
    return null; // Renders absolutely nothing when locked
  }

  const containerVariants = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        initial: { opacity: 0, scale: 0.98 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.98 },
      };

  return (
    <div id="ending" ref={sectionRef} className="w-full">
      <SectionLayout
        className="relative bg-[#050508] min-h-screen flex flex-col justify-center items-center py-20 border-t border-white/5 overflow-hidden"
      >
        {/* Cinematic dark ambient background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-[#050508]/90 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7C3AED]/[0.015] rounded-full blur-[140px] animate-pulse" />
          <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-black to-transparent" />
        </div>

        <ContentContainer className="relative z-10 w-full h-full flex flex-col items-center justify-center min-h-[500px]">
          <AnimatePresence mode="wait">
            {status === 'entering' && (
              <motion.div
                key="ending-entering"
                initial="initial"
                animate="animate"
                exit="exit"
                variants={containerVariants}
                transition={{ duration: 1 }}
                className="text-center"
              >
                <h2 className="text-3xl sm:text-4xl font-light text-white tracking-widest uppercase opacity-40 animate-pulse">
                  The End
                </h2>
              </motion.div>
            )}

            {status === 'message' && (
              <motion.div
                key="ending-message"
                initial="initial"
                animate="animate"
                exit="exit"
                variants={containerVariants}
                transition={{ duration: 1 }}
                className="w-full flex justify-center"
              >
                <FinalMessage
                  messages={ENDING_CONTENT.finalMessages}
                  onComplete={handleMessagesComplete}
                />
              </motion.div>
            )}

            {status === 'closing' && (
              <motion.div
                key="ending-closing"
                initial="initial"
                animate="animate"
                exit="exit"
                variants={containerVariants}
                transition={{ duration: 1 }}
                className="w-full flex justify-center"
              >
                <ClosingSequence
                  message={ENDING_CONTENT.closingMessage}
                  onComplete={handleClosingComplete}
                />
              </motion.div>
            )}

            {status === 'credits' && (
              <motion.div
                key="ending-credits"
                initial="initial"
                animate="animate"
                exit="exit"
                variants={containerVariants}
                transition={{ duration: 1 }}
                className="w-full"
              >
                <EndCredits
                  credits={ENDING_CONTENT.credits}
                  onComplete={handleCreditsComplete}
                />
              </motion.div>
            )}

            {status === 'complete' && (
              <motion.div
                key="ending-complete"
                initial="initial"
                animate="animate"
                exit="exit"
                variants={containerVariants}
                transition={{ duration: 1 }}
                className="flex flex-col items-center text-center space-y-8 max-w-md px-6"
              >
                <div className="relative mb-2">
                  <div className="absolute inset-0 bg-[#FF4D8D]/10 blur-[30px] rounded-full" />
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-lg">
                    <Heart className="w-6 h-6 text-[#FF4D8D]" />
                  </div>
                </div>

                <div className="space-y-3">
                  <h2 className="text-2xl sm:text-3xl font-light text-white tracking-wide">
                    Journey Completed
                  </h2>
                  <p className="text-sm text-[#A1A1AA] font-light leading-relaxed">
                    Thank you for experiencing Project Aurora V2. The path is complete, and the memory remains forever.
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                  <button
                    onClick={handleRestart}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold tracking-[0.2em] text-white/60 bg-white/5 hover:bg-white/10 border border-white/10 uppercase transition-all duration-300 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                    aria-label="Restart the experience"
                  >
                    <RefreshCw className="w-3 h-3 group-hover:rotate-180 transition-transform duration-500" />
                    Restart Journey
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </ContentContainer>
      </SectionLayout>
    </div>
  );
}
