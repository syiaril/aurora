'use client';

import React from 'react';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { LettersProvider, useLetters } from '../context/LettersProvider';
import { LetterCollection } from './LetterCollection';
import { LetterViewer } from './LetterViewer';
import { motion, AnimatePresence } from 'framer-motion';

export function LettersScene() {
  return (
    <LettersProvider>
      <LettersSceneContent />
    </LettersProvider>
  );
}

function LettersSceneContent() {
  const { activeLetterId } = useLetters();

  return (
    <SectionLayout id="letters" className="relative bg-[#09090B] overflow-hidden min-h-screen flex flex-col justify-center border-t border-white/5">
      {/* Ambient background styling similar to other scenes */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/[0.02] via-transparent to-[#FF4D8D]/[0.02]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#7C3AED]/[0.01] rounded-full blur-[120px] pointer-events-none" />
      </div>

      <ContentContainer className="relative z-10 w-full h-full flex flex-col items-center justify-center py-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <span className="text-xs font-medium tracking-[0.3em] text-[#FF4D8D]/50 uppercase block mb-2">
            Section 11
          </span>
          <h2 className="text-lg md:text-xl text-white/30 font-light tracking-wide">
            Letters
          </h2>
        </motion.div>

        {/* Display Panel */}
        <div className="w-full flex-grow flex items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            {activeLetterId === null ? (
              <motion.div
                key="collection"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <LetterCollection />
              </motion.div>
            ) : (
              <motion.div
                key="viewer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <LetterViewer />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ContentContainer>
    </SectionLayout>
  );
}
