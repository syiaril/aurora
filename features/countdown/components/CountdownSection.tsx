'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { useCountdown } from '../hooks/useCountdown';
import { containerVariants, glowVariants } from '../animations/countdownVariants';
import { EventInformation } from './EventInformation';
import { CountdownDisplay } from './CountdownDisplay';
import { CountdownCompletion } from './CountdownCompletion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function CountdownSection() {
  const { isMounted, isComplete, remaining } = useCountdown();
  const shouldReduceMotion = useReducedMotion();

  // Prevent hydration mismatch
  if (!isMounted) {
    return (
      <SectionLayout id="countdown" className="relative bg-[#09090B] min-h-screen">
        <></>
      </SectionLayout>
    );
  }

  return (
    <SectionLayout
      id="countdown"
      className="relative bg-[#09090B] overflow-hidden min-h-screen flex flex-col justify-center border-t border-white/5"
    >
      {/* Ambient background glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/[0.01] via-transparent to-[#FF4D8D]/[0.01]" />
        
        <motion.div
          variants={shouldReduceMotion ? {} : glowVariants}
          animate="animate"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF4D8D]/[0.02] rounded-full blur-[120px]"
        />
        <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-[#7C3AED]/[0.01] rounded-full blur-[100px]" />
      </div>

      <ContentContainer className="relative z-10 w-full h-full flex flex-col items-center justify-center py-16">
        <motion.div
          variants={shouldReduceMotion ? {} : containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="w-full flex flex-col items-center"
        >
          <EventInformation />

          <div className="w-full min-h-[220px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {!isComplete ? (
                <motion.div
                  key="active-timer"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5 }}
                  className="w-full flex justify-center"
                >
                  <CountdownDisplay remaining={remaining} />
                </motion.div>
              ) : (
                <motion.div
                  key="completed-timer"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.6 }}
                  className="w-full flex justify-center"
                >
                  <CountdownCompletion />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </ContentContainer>
    </SectionLayout>
  );
}
export default CountdownSection;
