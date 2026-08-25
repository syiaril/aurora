'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cardFlipVariants } from '../../../animations/gameVariants';
import { MEMORY_CARDS_DATA } from '../../../constants/gamesData';
import { Heart, Moon, Coffee, Compass, Smile, Sparkles, RefreshCw, ChevronLeft } from 'lucide-react';

// Map icon names to Lucide Icon Components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  Moon,
  Coffee,
  Compass,
  Smile,
  Sparkles,
};

interface MemoryGameProps {
  onComplete: () => void;
  onBack: () => void;
}

interface CardItem {
  uniqueId: string;
  type: string;
  label: string;
  iconName: string;
  isFlipped: boolean;
  isMatched: boolean;
}

function generateInitialCards(): CardItem[] {
  const duplicated = [...MEMORY_CARDS_DATA, ...MEMORY_CARDS_DATA].map((item, index) => ({
    ...item,
    uniqueId: `${item.type}-${index}`,
    isFlipped: false,
    isMatched: false,
  }));

  // Fisher-Yates Shuffle
  for (let i = duplicated.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [duplicated[i], duplicated[j]] = [duplicated[j], duplicated[i]];
  }
  return duplicated;
}

export function MemoryGame({ onComplete, onBack }: MemoryGameProps) {
  const [cards, setCards] = useState<CardItem[]>(generateInitialCards);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isGameCompleted, setIsGameCompleted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Refs for timeout cleanup
  const evaluationTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize and shuffle cards
  const initGame = useCallback(() => {
    // Clear any pending evaluation
    if (evaluationTimeoutRef.current) {
      clearTimeout(evaluationTimeoutRef.current);
      evaluationTimeoutRef.current = null;
    }

    setCards(generateInitialCards());
    setSelectedIndices([]);
    setIsEvaluating(false);
    setIsGameCompleted(false);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (evaluationTimeoutRef.current) {
        clearTimeout(evaluationTimeoutRef.current);
      }
    };
  }, []);

  // Handle card click
  const handleCardClick = useCallback((index: number) => {
    if (isEvaluating || cards[index].isMatched || cards[index].isFlipped) return;
    if (selectedIndices.includes(index)) return;

    // Flip the clicked card
    setCards(prev => {
      const updated = [...prev];
      updated[index].isFlipped = true;
      return updated;
    });

    const nextSelected = [...selectedIndices, index];
    setSelectedIndices(nextSelected);

    // If we have selected two cards, evaluate
    if (nextSelected.length === 2) {
      setIsEvaluating(true);
      const [firstIdx, secondIdx] = nextSelected;
      const firstCard = cards[firstIdx];
      const secondCard = cards[secondIdx];

      if (firstCard.type === secondCard.type) {
        // MATCH
        evaluationTimeoutRef.current = setTimeout(() => {
          setCards(prev => {
            const updated = [...prev];
            updated[firstIdx].isMatched = true;
            updated[secondIdx].isMatched = true;
            
            // Check overall game completion
            const allMatched = updated.every(c => c.isMatched);
            if (allMatched) {
              setIsGameCompleted(true);
              // Trigger parent completion
              onComplete();
            }
            return updated;
          });
          setSelectedIndices([]);
          setIsEvaluating(false);
        }, 500);
      } else {
        // NO MATCH
        evaluationTimeoutRef.current = setTimeout(() => {
          setCards(prev => {
            const updated = [...prev];
            updated[firstIdx].isFlipped = false;
            updated[secondIdx].isFlipped = false;
            return updated;
          });
          setSelectedIndices([]);
          setIsEvaluating(false);
        }, 1000);
      }
    }
  }, [cards, selectedIndices, isEvaluating, onComplete]);

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
      {/* Header Panel */}
      <div className="w-full flex items-center justify-between mb-8 px-4">
        <button
          onClick={() => {
            // Clean up timers
            if (evaluationTimeoutRef.current) clearTimeout(evaluationTimeoutRef.current);
            onBack();
          }}
          className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50 px-3 py-1.5 rounded-full bg-[#18181B]/40 border border-white/5"
          aria-label="Back to Mini Games Hub"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Hub</span>
        </button>

        <button
          onClick={initGame}
          className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50 px-3 py-1.5 rounded-full bg-[#18181B]/40 border border-white/5"
          aria-label="Restart game"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 w-full px-4 mb-8">
        {cards.map((card, idx) => {
          const IconComponent = iconMap[card.iconName] || Heart;
          const showFace = card.isFlipped || card.isMatched;

          return (
            <div
              key={card.uniqueId}
              className="aspect-square relative w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50 rounded-2xl"
              onClick={() => handleCardClick(idx)}
              role="button"
              tabIndex={card.isMatched ? -1 : 0}
              aria-label={card.isMatched ? `${card.label} Matched` : `Card ${idx + 1}`}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  handleCardClick(idx);
                }
              }}
            >
              {shouldReduceMotion ? (
                // Simple fade for reduced motion
                <div
                  className={`absolute inset-0 rounded-2xl border transition-all duration-300 flex items-center justify-center ${
                    showFace
                      ? 'bg-[#FF4D8D]/10 border-[#FF4D8D]/40 text-[#FF4D8D]'
                      : 'bg-[#18181B]/60 border-white/10 hover:border-white/20 text-white/20'
                  }`}
                >
                  {showFace ? (
                    <div className="flex flex-col items-center gap-1.5">
                      <IconComponent className="w-6 h-6 sm:w-8 h-8" />
                      <span className="text-[10px] sm:text-xs text-white/60 tracking-wider font-light text-center px-1">
                        {card.label}
                      </span>
                    </div>
                  ) : (
                    <Heart className="w-5 h-5 sm:w-6 h-6 animate-pulse" />
                  )}
                </div>
              ) : (
                // 3D Flip Anim
                <motion.div
                  className="w-full h-full relative"
                  style={{ transformStyle: 'preserve-3d' }}
                  animate={showFace ? 'flipped' : 'unflipped'}
                  variants={cardFlipVariants}
                >
                  {/* Card Back (Unflipped) */}
                  <div
                    className="absolute inset-0 w-full h-full rounded-2xl bg-[#18181B]/60 border border-white/10 flex items-center justify-center text-white/20 transition-colors hover:border-white/20"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <Heart className="w-6 h-6 text-white/10" />
                  </div>

                  {/* Card Front (Flipped) */}
                  <div
                    className={`absolute inset-0 w-full h-full rounded-2xl border flex flex-col items-center justify-center gap-1.5 text-center px-1`}
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      backgroundColor: card.isMatched ? 'rgba(255, 77, 141, 0.08)' : 'rgba(24, 24, 27, 0.8)',
                      borderColor: card.isMatched ? 'rgba(255, 77, 141, 0.4)' : 'rgba(255, 255, 255, 0.15)',
                      color: card.isMatched ? '#FF4D8D' : '#FFFFFF',
                    }}
                  >
                    <IconComponent className="w-6 h-6 sm:w-8 h-8" />
                    <span className="text-[10px] sm:text-xs text-white/60 tracking-wider font-light">
                      {card.label}
                    </span>
                  </div>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Completion feedback */}
      <AnimatePresence>
        {isGameCompleted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center px-4"
          >
            <h3 className="text-[#FF4D8D] font-medium text-lg tracking-wide mb-1">
              Perfect Match! ✦
            </h3>
            <p className="text-white/60 text-sm font-light">
              Every memory is safe and cherished.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
