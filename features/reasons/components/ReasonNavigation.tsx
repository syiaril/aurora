'use client';

import React from 'react';

interface ReasonNavigationProps {
  currentIndex: number;
  totalReasons: number;
  isCompleted: boolean;
  onNext: () => void;
  onPrev: () => void;
}

export function ReasonNavigation({
  currentIndex,
  totalReasons,
  isCompleted,
  onNext,
  onPrev,
}: ReasonNavigationProps) {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalReasons - 1;

  return (
    <div className="flex items-center justify-between w-full max-w-md pointer-events-auto">
      {/* Previous Button */}
      <button
        onClick={onPrev}
        disabled={isFirst}
        className={`p-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-300 hover:bg-white/10 active:scale-95 ${
          isFirst ? 'opacity-30 cursor-not-allowed' : 'opacity-100 hover:border-white/30'
        }`}
        aria-label="Previous reason"
      >
        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Counter */}
      <span className="text-sm font-medium text-white/50 tracking-widest font-mono">
        {(currentIndex + 1).toString().padStart(2, '0')} / {totalReasons.toString().padStart(2, '0')}
      </span>

      {/* Next / Complete Button */}
      <button
        onClick={onNext}
        className={`p-3 rounded-full backdrop-blur-md border transition-all duration-300 active:scale-95 ${
          isLast && !isCompleted
            ? 'bg-[#FF4D8D]/20 border-[#FF4D8D]/40 hover:bg-[#FF4D8D]/30 hover:border-[#FF4D8D]/60'
            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30'
        }`}
        aria-label={isLast ? 'Complete reasons and continue' : 'Next reason'}
      >
        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {isLast ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          )}
        </svg>
      </button>
    </div>
  );
}
