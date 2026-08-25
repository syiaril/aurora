'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Archive, ArrowDown } from 'lucide-react';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { SectionTransition } from '@/components/layout/SectionTransition';
import { TimeCapsuleProvider, useTimeCapsule } from '../context/TimeCapsuleProvider';
import { CapsuleList } from './CapsuleList';
import { CapsuleCreator } from './CapsuleCreator';
import { CapsuleViewer } from './CapsuleViewer';

export function TimeCapsuleScene() {
  return (
    <TimeCapsuleProvider>
      <TimeCapsuleSceneContent />
    </TimeCapsuleProvider>
  );
}

function TimeCapsuleSceneContent() {
  const { activeCapsuleId, isCreating } = useTimeCapsule();

  // Determine current view
  const showViewer = activeCapsuleId !== null;
  const showCreator = isCreating && !showViewer;
  const showList = !showViewer && !showCreator;

  return (
    <SectionLayout id="time-capsule" className="relative bg-[#09090B] overflow-hidden min-h-screen flex flex-col justify-center border-t border-white/5">
      {/* Ambient background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/[0.02] via-transparent to-[#FF4D8D]/[0.01]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7C3AED]/[0.015] rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-[#FF4D8D]/[0.01] rounded-full blur-[100px] pointer-events-none" />
      </div>

      <ContentContainer className="relative z-10 w-full h-full flex flex-col items-center justify-center py-16">
        {/* Section Header */}
        <SectionTransition className="items-center text-center mb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-3 py-1 text-xs font-medium text-[#7C3AED]/80 backdrop-blur-md mb-4"
          >
            <Archive className="h-3 w-3" aria-hidden="true" />
            <span>Section 15</span>
          </motion.div>

          <h2 className="text-xl md:text-2xl font-light text-white/90 tracking-wide mb-3">
            Time Capsule
          </h2>

          <p className="text-sm text-white/40 max-w-lg leading-relaxed">
            Preserve a message for the future. Seal your thoughts and let time decide when they should be read again.
          </p>
        </SectionTransition>

        {/* Display Panel */}
        <div className="w-full flex-grow flex items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            {showList && (
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <CapsuleList />
              </motion.div>
            )}

            {showCreator && (
              <motion.div
                key="creator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <CapsuleCreator />
              </motion.div>
            )}

            {showViewer && (
              <motion.div
                key="viewer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <CapsuleViewer />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ContentContainer>

      {/* Transition to Secret Room (Section 16) */}
      <div className="w-full bg-[#09090B] py-32 flex justify-center items-center z-10 border-t border-white/5 relative">
        <SectionTransition className="items-center max-w-lg text-center px-6">
          <h3 className="text-2xl font-light text-white/80 mb-4">Something Hidden Awaits</h3>
          <p className="text-sm text-white/40 leading-relaxed mb-10">
            You&apos;ve sealed your words for the future. But there&apos;s one more place to discover — a room that reveals itself only to those who look closely.
          </p>

          <a
            href="#secret-room"
            className="inline-flex flex-col items-center justify-center gap-3 text-[#7C3AED]/80 hover:text-[#7C3AED] transition-colors group"
          >
            <span className="text-sm font-medium tracking-widest uppercase">Enter the Secret Room</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-10 h-10 rounded-full border border-[#7C3AED]/30 flex items-center justify-center bg-[#7C3AED]/10 group-hover:bg-[#7C3AED]/20 transition-colors"
            >
              <ArrowDown className="w-4 h-4" />
            </motion.div>
          </a>
        </SectionTransition>
      </div>
    </SectionLayout>
  );
}
