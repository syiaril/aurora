'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { VoiceProvider, useVoice } from '../context/VoiceProvider';
import { VoiceMessageCard } from './VoiceMessageCard';
import { VoicePlayer } from './VoicePlayer';
import { VOICE_MESSAGES } from '../constants/voiceData';
import { collectionContainerVariants, reducedMotionVariants } from '../animations/voiceVariants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function VoiceMessagesScene() {
  return (
    <VoiceProvider>
      <VoiceMessagesSceneContent />
    </VoiceProvider>
  );
}

function VoiceMessagesSceneContent() {
  const { activeVoiceId } = useVoice();
  const shouldReduceMotion = useReducedMotion();
  const containerVariants = shouldReduceMotion ? reducedMotionVariants : collectionContainerVariants;

  return (
    <SectionLayout id="voice" className="relative bg-[#09090B] overflow-hidden min-h-screen flex flex-col justify-center border-t border-white/5">
      {/* Ambient background styling */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF4D8D]/[0.02] via-transparent to-[#7C3AED]/[0.02]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#FF4D8D]/[0.015] rounded-full blur-[140px] pointer-events-none" />
      </div>

      <ContentContainer className="relative z-10 w-full h-full flex flex-col items-center justify-center py-20 pb-32">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-medium tracking-[0.3em] text-[#FF4D8D]/50 uppercase block mb-3">
            Section 12
          </span>
          <h2 className="text-2xl md:text-3xl text-white/90 font-light tracking-wide mb-3">
            Voice Messages
          </h2>
          <p className="text-sm text-white/40 max-w-md mx-auto leading-relaxed">
            Some memories are better heard. A collection of voice notes, quiet moments, and late-night thoughts.
          </p>
        </motion.div>

        {/* Collection Grid */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 w-full max-w-5xl"
        >
          {[...VOICE_MESSAGES].sort((a, b) => a.order - b.order).map((message) => (
            <VoiceMessageCard key={message.id} message={message} />
          ))}
        </motion.div>

      </ContentContainer>

      {/* Floating Active Player Overlay */}
      <AnimatePresence>
        {activeVoiceId && <VoicePlayer />}
      </AnimatePresence>
      
    </SectionLayout>
  );
}
