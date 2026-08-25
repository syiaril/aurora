'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface WrappedNavigationProps {
  currentIndex: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
}

export function WrappedNavigation({
  currentIndex,
  totalSlides,
  onNext,
  onPrev
}: WrappedNavigationProps) {
  const progress = ((currentIndex + 1) / totalSlides) * 100;

  return (
    <div className="absolute bottom-8 left-0 right-0 z-50 flex flex-col items-center justify-center gap-6 px-6 pointer-events-none">
      
      {/* Progress Bar */}
      <div className="w-full max-w-md h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-white/80"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 50, damping: 20 }}
        />
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-between w-full max-w-md pointer-events-auto">
        <button
          onClick={onPrev}
          disabled={currentIndex === 0}
          className={`p-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-300 hover:bg-white/10 active:scale-95 ${
            currentIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'opacity-100 hover:border-white/30'
          }`}
          aria-label="Previous slide"
        >
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <span className="text-sm font-medium text-white/50 tracking-widest font-mono">
          {(currentIndex + 1).toString().padStart(2, '0')} / {totalSlides.toString().padStart(2, '0')}
        </span>

        <button
          onClick={onNext}
          className={`p-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-300 hover:bg-white/10 active:scale-95 hover:border-white/30 ${currentIndex === totalSlides - 1 ? 'animate-pulse bg-white/10 border-white/30' : ''}`}
          aria-label={currentIndex === totalSlides - 1 ? 'Continue to next section' : 'Next slide'}
        >
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {currentIndex === totalSlides - 1 ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /> // Down arrow to indicate moving to next section
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /> // Right arrow
            )}
          </svg>
        </button>
      </div>
    </div>
  );
}
