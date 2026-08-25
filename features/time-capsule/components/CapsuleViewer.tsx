'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { TextContainer } from '@/components/layout/Wrappers';
import { useTimeCapsule } from '../context/TimeCapsuleProvider';
import { getCapsuleEligibility } from '../utils/unlock';
import { capsuleViewerVariants, reducedMotionVariants } from '../animations/variants';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { formatDate } from '@/utils';

export function CapsuleViewer() {
  const { capsules, activeCapsuleId, setActiveCapsuleId, revealCapsule } = useTimeCapsule();
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? reducedMotionVariants : capsuleViewerVariants;

  const capsule = capsules.find((c) => c.id === activeCapsuleId);

  // Mark as revealed on first view (if not already)
  useEffect(() => {
    if (capsule && !capsule.is_revealed) {
      const eligibility = getCapsuleEligibility(capsule);
      if (eligibility.isUnlocked) {
        revealCapsule(capsule.id);
      }
    }
  }, [capsule, revealCapsule]);

  if (!capsule) return null;

  // Final safety check: never render content for a locked capsule
  const eligibility = getCapsuleEligibility(capsule);
  if (!eligibility.isUnlocked) {
    setActiveCapsuleId(null);
    return null;
  }

  return (
    <motion.article
      key={capsule.id}
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="relative w-full flex flex-col"
      aria-label={`Reading time capsule: ${capsule.title}`}
    >
      {/* Back button */}
      <button
        onClick={() => setActiveCapsuleId(null)}
        className="flex items-center gap-2 text-sm text-white/40 hover:text-[#7C3AED] transition-colors duration-200 mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]/50 w-fit rounded"
        aria-label="Back to capsule list"
      >
        <ArrowLeft className="w-4 h-4" />
        All capsules
      </button>

      <TextContainer className="mx-auto">
        {/* Capsule header */}
        <header className="mb-8">
          <span className="text-xs font-medium tracking-[0.3em] text-[#7C3AED]/50 uppercase block mb-3">
            Time Capsule
          </span>
          <h1 className="text-2xl md:text-3xl font-semibold text-white/95 leading-snug mb-3">
            {capsule.title}
          </h1>
          <div className="flex items-center gap-3 text-xs text-white/30">
            <span>Sealed on {formatDate(capsule.created_at)}</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>Opened on {formatDate(capsule.reveal_date)}</span>
          </div>
        </header>

        {/* Capsule content */}
        <section aria-label="Capsule message">
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 md:p-8">
            <p className="whitespace-pre-wrap text-base md:text-lg leading-[1.9] text-white/75 font-light">
              {capsule.message}
            </p>
          </div>
        </section>
      </TextContainer>

      {/* Return CTA */}
      <div className="mt-10 flex justify-center">
        <button
          onClick={() => setActiveCapsuleId(null)}
          className="text-sm text-white/40 hover:text-white/70 transition-colors underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded"
        >
          Return to all capsules
        </button>
      </div>
    </motion.article>
  );
}
