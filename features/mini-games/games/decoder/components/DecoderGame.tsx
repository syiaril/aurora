'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DECODER_DATA } from '../../../constants/gamesData';
import { RefreshCw, ChevronLeft } from 'lucide-react';

interface DecoderGameProps {
  onComplete: () => void;
  onBack: () => void;
}

function generateInitialChoices(): string[] {
  const options = [...DECODER_DATA.options];
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return options;
}

export function DecoderGame({ onComplete, onBack }: DecoderGameProps) {
  const [selectedWords, setSelectedWords] = useState<(string | null)[]>([null, null, null, null]);
  const [choices, setChoices] = useState<string[]>(generateInitialChoices);
  const [isSuccess, setIsSuccess] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Reset/Initialize Game
  const initGame = useCallback(() => {
    setSelectedWords([null, null, null, null]);
    setChoices(generateInitialChoices());
    setIsSuccess(false);
    setHasError(false);
  }, []);

  // Handle selecting a choice word
  const selectChoice = useCallback((word: string) => {
    if (isSuccess) return;

    // Find the first empty slot
    const firstEmptyIndex = selectedWords.indexOf(null);
    if (firstEmptyIndex === -1) return; // All slots filled

    // Add to slot
    const nextSelected = [...selectedWords];
    nextSelected[firstEmptyIndex] = word;
    setSelectedWords(nextSelected);

    // Remove from choices
    setChoices(prev => prev.filter(w => w !== word));
    setHasError(false);

    // Check if this action filled the last empty slot
    const allFilled = nextSelected.every(w => w !== null);
    if (allFilled) {
      const isCorrect = nextSelected.every((w, idx) => w === DECODER_DATA.correctWords[idx]);
      if (isCorrect) {
        setIsSuccess(true);
        onComplete();
      } else {
        setHasError(true);
      }
    }
  }, [selectedWords, isSuccess, onComplete]);

  // Remove word from slot
  const removeSlot = useCallback((index: number) => {
    if (isSuccess) return;
    const word = selectedWords[index];
    if (!word) return;

    // Remove from slot
    const nextSelected = [...selectedWords];
    nextSelected[index] = null;
    setSelectedWords(nextSelected);

    // Put back to choices
    setChoices(prev => [...prev, word]);
    setHasError(false);
  }, [selectedWords, isSuccess]);

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
      {/* Header Controls */}
      <div className="w-full flex items-center justify-between mb-8 px-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50 px-3 py-1.5 rounded-full bg-[#18181B]/40 border border-white/5"
          aria-label="Back to Mini Games Hub"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Hub</span>
        </button>

        <button
          onClick={initGame}
          className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50 px-3 py-1.5 rounded-full bg-[#18181B]/40 border border-white/5"
          aria-label="Reset quote decoder"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Quote Display Area */}
      <div className="w-full px-6 py-10 rounded-2xl bg-[#18181B]/40 border border-white/5 backdrop-blur-xl mb-8 flex flex-col justify-center min-h-[160px]">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-4 text-lg md:text-xl font-light text-center leading-relaxed text-white/90">
          <span>Every</span>
          
          {/* Slot 0 */}
          <button
            onClick={() => removeSlot(0)}
            className={`min-w-[80px] h-8 px-2 border-b-2 text-sm md:text-base font-medium transition-all focus-visible:outline-none cursor-pointer rounded ${
              selectedWords[0]
                ? isSuccess
                  ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                  : hasError
                  ? 'border-rose-500 text-rose-400 bg-rose-500/5'
                  : 'border-[#FF4D8D] text-[#FF4D8D] bg-[#FF4D8D]/5'
                : 'border-white/20 text-white/10 hover:border-white/40'
            }`}
            aria-label={selectedWords[0] ? `Remove ${selectedWords[0]} from slot 1` : 'Empty slot 1'}
          >
            {selectedWords[0] || '_____'}
          </button>
          
          <span>day</span>

          {/* Slot 1 */}
          <button
            onClick={() => removeSlot(1)}
            className={`min-w-[80px] h-8 px-2 border-b-2 text-sm md:text-base font-medium transition-all focus-visible:outline-none cursor-pointer rounded ${
              selectedWords[1]
                ? isSuccess
                  ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                  : hasError
                  ? 'border-rose-500 text-rose-400 bg-rose-500/5'
                  : 'border-[#FF4D8D] text-[#FF4D8D] bg-[#FF4D8D]/5'
                : 'border-white/20 text-white/10 hover:border-white/40'
            }`}
            aria-label={selectedWords[1] ? `Remove ${selectedWords[1]} from slot 2` : 'Empty slot 2'}
          >
            {selectedWords[1] || '_____'}
          </button>

          <span>with you is my</span>

          {/* Slot 2 */}
          <button
            onClick={() => removeSlot(2)}
            className={`min-w-[80px] h-8 px-2 border-b-2 text-sm md:text-base font-medium transition-all focus-visible:outline-none cursor-pointer rounded ${
              selectedWords[2]
                ? isSuccess
                  ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                  : hasError
                  ? 'border-rose-500 text-rose-400 bg-rose-500/5'
                  : 'border-[#FF4D8D] text-[#FF4D8D] bg-[#FF4D8D]/5'
                : 'border-white/20 text-white/10 hover:border-white/40'
            }`}
            aria-label={selectedWords[2] ? `Remove ${selectedWords[2]} from slot 3` : 'Empty slot 3'}
          >
            {selectedWords[2] || '_____'}
          </button>

          {/* Slot 3 */}
          <button
            onClick={() => removeSlot(3)}
            className={`min-w-[80px] h-8 px-2 border-b-2 text-sm md:text-base font-medium transition-all focus-visible:outline-none cursor-pointer rounded ${
              selectedWords[3]
                ? isSuccess
                  ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                  : hasError
                  ? 'border-rose-500 text-rose-400 bg-rose-500/5'
                  : 'border-[#FF4D8D] text-[#FF4D8D] bg-[#FF4D8D]/5'
                : 'border-white/20 text-white/10 hover:border-white/40'
            }`}
            aria-label={selectedWords[3] ? `Remove ${selectedWords[3]} from slot 4` : 'Empty slot 4'}
          >
            {selectedWords[3] || '_____'}
          </button>
          
          <span>.</span>
        </div>
      </div>

      {/* Words Bank Choices */}
      <div className="w-full px-4 mb-8">
        <h4 className="text-white/40 text-xs uppercase font-medium tracking-widest text-center mb-4">
          Word Bank
        </h4>
        
        <div className="flex flex-wrap justify-center gap-3">
          {choices.map((word) => (
            <button
              key={word}
              onClick={() => selectChoice(word)}
              disabled={isSuccess}
              className="px-4 py-2 text-sm font-light rounded-full border border-white/10 bg-[#18181B]/30 text-white/80 hover:text-white hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {word}
            </button>
          ))}
        </div>
      </div>

      {/* Feedback Messages */}
      <div className="text-center min-h-[40px] px-4">
        <AnimatePresence mode="wait">
          {isSuccess && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-emerald-400 font-light text-sm tracking-wide"
            >
              ✦ Beautifully decoded. Our favorite adventure continues.
            </motion.div>
          )}

          {hasError && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-rose-400 font-light text-xs sm:text-sm"
            >
              Not quite right. Click a filled slot above to reset that word!
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
