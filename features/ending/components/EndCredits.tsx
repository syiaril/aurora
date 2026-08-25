'use client';

import React, { useEffect, useRef } from 'react';
import { CreditGroup } from '../types';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface EndCreditsProps {
  credits: CreditGroup[];
  onComplete: () => void;
}

export function EndCredits({ credits, onComplete }: EndCreditsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    // Auto-scroll credits down or up. We can use framer motion or a simple interval scroll
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId: number;
    let scrollY = 0;
    const speed = 1.0; // scroll speed

    const scroll = () => {
      scrollY += speed;
      if (container) {
        container.scrollTop = scrollY;

        // Check if we reached the end of the scroll
        const maxScroll = container.scrollHeight - container.clientHeight;
        if (scrollY >= maxScroll + 50) {
          onComplete();
          return;
        }
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    // Delay start of credits scroll
    const startTimeout = setTimeout(() => {
      animationFrameId = requestAnimationFrame(scroll);
    }, 1500);

    return () => {
      clearTimeout(startTimeout);
      cancelAnimationFrame(animationFrameId);
    };
  }, [onComplete, shouldReduceMotion]);

  // For reduced motion, let's automatically transition after 10 seconds or user manually skips
  useEffect(() => {
    if (!shouldReduceMotion) return;
    const timer = setTimeout(() => {
      onComplete();
    }, 10000);
    return () => clearTimeout(timer);
  }, [onComplete, shouldReduceMotion]);

  return (
    <div className="relative w-full max-w-md mx-auto h-[60vh] flex flex-col justify-between items-center px-6">
      <div
        ref={containerRef}
        className="w-full overflow-y-auto no-scrollbar flex-1 flex flex-col items-center space-y-12 py-10"
        style={{ scrollBehavior: 'auto' }}
      >
        <div className="text-center space-y-2 mb-8">
          <h2 className="text-xs uppercase tracking-[0.3em] text-[#FF4D8D]">Credits</h2>
          <div className="h-[1px] w-8 bg-white/20 mx-auto" />
        </div>

        {credits.map((group, groupIdx) => (
          <div key={groupIdx} className="w-full text-center space-y-6">
            <h3 className="text-sm font-semibold tracking-[0.2em] text-white/40 uppercase">
              {group.category}
            </h3>
            <div className="space-y-4">
              {group.items.map((item, itemIdx) => (
                <div key={itemIdx} className="space-y-1">
                  <p className="text-xs text-white/30 uppercase tracking-widest">{item.role}</p>
                  <p className="text-base text-white font-light">{item.name}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Extra spacer at the bottom to allow full scrolling */}
        {!shouldReduceMotion && <div className="h-[40vh] w-full flex-shrink-0" />}
      </div>

      <button
        onClick={onComplete}
        className="mt-6 text-xs uppercase tracking-[0.25em] text-white/30 hover:text-white/60 transition-colors p-2 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/20 relative z-10"
        aria-label="Skip credits"
      >
        Skip Credits
      </button>
    </div>
  );
}
