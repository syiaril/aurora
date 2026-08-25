'use client';

import React, { useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowDown } from 'lucide-react';
import { TextContainer } from '@/components/layout/Wrappers';
import { LETTERS } from '../constants/lettersData';
import { useLetters } from '../context/LettersProvider';
import { viewerVariants, reducedMotionVariants } from '../animations/letterVariants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function LetterViewer() {
  const { activeLetterId, setActiveLetterId, readingProgress, markProgress } = useLetters();
  const shouldReduceMotion = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const hasRestoredScroll = useRef(false);

  const letter = LETTERS.find((l) => l.id === activeLetterId);
  const progress = activeLetterId ? (readingProgress[activeLetterId] ?? 0) : 0;
  const isFullyRead = progress >= 95;

  // Restore scroll position when viewer mounts
  useEffect(() => {
    if (!scrollRef.current || !activeLetterId || hasRestoredScroll.current) return;
    const savedProgress = readingProgress[activeLetterId] ?? 0;
    if (savedProgress > 0) {
      const el = scrollRef.current;
      const scrollable = el.scrollHeight - el.clientHeight;
      el.scrollTop = scrollable * (savedProgress / 100);
    }
    hasRestoredScroll.current = true;
  }, [activeLetterId, readingProgress]);

  const handleScroll = useCallback(() => {
    if (!scrollRef.current || !activeLetterId) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    const scrollable = scrollHeight - clientHeight;
    if (scrollable <= 0) return;
    const percent = (scrollTop / scrollable) * 100;
    markProgress(activeLetterId, percent);
  }, [activeLetterId, markProgress]);

  const handleScrollToVoice = useCallback(() => {
    const voiceSection = document.getElementById('voice');
    if (voiceSection) {
      voiceSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const variants = shouldReduceMotion ? reducedMotionVariants : viewerVariants;

  if (!letter) return null;

  return (
    <motion.article
      key={letter.id}
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="relative w-full flex flex-col"
      aria-label={`Reading letter: ${letter.title}`}
    >
      {/* Back button */}
      <button
        onClick={() => setActiveLetterId(null)}
        className="flex items-center gap-2 text-sm text-white/40 hover:text-[#FF4D8D] transition-colors duration-200 mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50 w-fit rounded"
        aria-label="Back to letter collection"
      >
        <ArrowLeft className="w-4 h-4" />
        All letters
      </button>

      {/* Reading progress bar — fixed to top of viewer */}
      <div className="w-full h-0.5 bg-white/10 rounded-full mb-8 overflow-hidden">
        <div
          className="h-full bg-[#FF4D8D] rounded-full transition-all duration-200"
          style={{ width: `${progress}%` }}
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Reading progress"
        />
      </div>

      {/* Letter content */}
      <TextContainer className="mx-auto">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="max-h-[60vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10"
        >
          {/* Letter header */}
          <header className="mb-8">
            <span className="text-xs font-medium tracking-[0.3em] text-[#FF4D8D]/50 uppercase block mb-3">
              Letter {String(letter.order).padStart(2, '0')}
            </span>
            <h1 className="text-2xl md:text-3xl font-semibold text-white/95 leading-snug mb-2">
              {letter.title}
            </h1>
            {letter.subtitle && (
              <p className="text-sm text-white/40 italic">{letter.subtitle}</p>
            )}
          </header>

          {/* Letter body */}
          <section aria-label="Letter content">
            <p className="whitespace-pre-wrap text-base md:text-lg leading-[1.9] text-white/75 font-light">
              {letter.content}
            </p>
          </section>
        </div>
      </TextContainer>

      {/* CTA — only shown after fully read */}
      <AnimatePresence>
        {isFullyRead && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-10 flex flex-col items-center gap-3 text-center"
          >
            <button
              onClick={() => setActiveLetterId(null)}
              className="text-sm text-white/40 hover:text-white/70 transition-colors underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded"
            >
              Return to all letters
            </button>
            <button
              onClick={handleScrollToVoice}
              className="flex items-center gap-2 px-6 py-3 rounded-full text-sm bg-white/10 text-white border border-white/20 hover:bg-[#FF4D8D] hover:border-[#FF4D8D] transition-all duration-300 font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50"
            >
              <span>Continue to Voice Messages</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
