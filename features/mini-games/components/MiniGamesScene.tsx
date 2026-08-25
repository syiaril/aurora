'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { GameHub } from './GameHub';
import { MemoryGame } from '../games/memory/components/MemoryGame';
import { DecoderGame } from '../games/decoder/components/DecoderGame';
import { GameId } from '../types';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { containerVariants } from '../animations/gameVariants';
import { ArrowDown } from 'lucide-react';

export function MiniGamesScene() {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [completedGames, setCompletedGames] = useState<Record<GameId, boolean>>({
    memory: false,
    decoder: false,
  });

  const shouldReduceMotion = useReducedMotion();

  // Check if all games are completed
  const isSectionCompleted = completedGames.memory && completedGames.decoder;

  const handleGameComplete = useCallback((id: GameId) => {
    setCompletedGames(prev => {
      const next = { ...prev, [id]: true };
      return next;
    });
  }, []);

  const handleBackToHub = useCallback(() => {
    setActiveGame(null);
  }, []);

  const handleScrollToLetters = useCallback(() => {
    const lettersSection = document.getElementById('letters');
    if (lettersSection) {
      lettersSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <SectionLayout id="games" className="relative bg-[#09090B] overflow-hidden min-h-screen flex flex-col justify-center border-t border-white/5">
      {/* Ambient background styling */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/[0.03] via-transparent to-[#FF4D8D]/[0.03]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF4D8D]/[0.02] rounded-full blur-[120px] pointer-events-none" />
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
            Section 10
          </span>
          <h2 className="text-lg md:text-xl text-white/30 font-light tracking-wide">
            Mini Games
          </h2>
        </motion.div>

        {/* Display Panel */}
        <div className="w-full flex-grow flex items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            {activeGame === null ? (
              <motion.div
                key="hub"
                variants={containerVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="w-full"
              >
                <GameHub
                  completedGames={completedGames}
                  onSelectGame={setActiveGame}
                />
              </motion.div>
            ) : activeGame === 'memory' ? (
              <motion.div
                key="game-memory"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                <MemoryGame
                  onComplete={() => handleGameComplete('memory')}
                  onBack={handleBackToHub}
                />
              </motion.div>
            ) : (
              <motion.div
                key="game-decoder"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                <DecoderGame
                  onComplete={() => handleGameComplete('decoder')}
                  onBack={handleBackToHub}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Section Completion & Next Section Trigger */}
        <AnimatePresence>
          {isSectionCompleted && activeGame === null && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-12 flex flex-col items-center gap-4 text-center z-20 pointer-events-auto"
            >
              <span className="text-xs text-[#FF4D8D]/70 tracking-widest uppercase">
                ✦ Challenge Complete ✦
              </span>
              <button
                onClick={handleScrollToLetters}
                className="flex items-center gap-2 px-6 py-3 rounded-full text-sm bg-white/10 text-white border border-white/20 hover:bg-[#FF4D8D] hover:border-[#FF4D8D] transition-all duration-300 font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50"
              >
                <span>Read the Letters</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </ContentContainer>
    </SectionLayout>
  );
}
