'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Unlock, Clock } from 'lucide-react';
import { TimeCapsule } from '../types';
import { getCapsuleEligibility } from '../utils/unlock';
import { useCountdown } from '../hooks/useCountdown';
import { useTimeCapsule } from '../context/TimeCapsuleProvider';
import { capsuleItemVariants, reducedMotionVariants } from '../animations/variants';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { formatDate } from '@/utils';

interface Props {
  capsule: TimeCapsule;
  now: Date;
}

function CountdownDisplay({ revealDate }: { revealDate: string }) {
  const { days, hours, minutes, seconds, isReady, isExpired } = useCountdown(revealDate);

  if (!isReady) {
    return <span className="text-xs text-white/30">Loading...</span>;
  }

  if (isExpired) {
    return <span className="text-xs text-emerald-400/80">Ready to open</span>;
  }

  return (
    <span className="text-xs text-amber-300/70 font-mono tabular-nums">
      {days > 0 && `${days}d `}{String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
    </span>
  );
}

export function CapsuleCard({ capsule, now }: Props) {
  const { setActiveCapsuleId } = useTimeCapsule();
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? reducedMotionVariants : capsuleItemVariants;
  const eligibility = getCapsuleEligibility(capsule, now);

  const handleClick = () => {
    if (eligibility.isUnlocked) {
      setActiveCapsuleId(capsule.id);
    }
  };

  return (
    <motion.div
      variants={variants}
      whileHover={shouldReduceMotion ? undefined : eligibility.isUnlocked ? { scale: 1.02, y: -4 } : undefined}
      whileTap={shouldReduceMotion ? undefined : eligibility.isUnlocked ? { scale: 0.98 } : undefined}
      className={`group relative w-full text-left rounded-2xl border p-6 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]/50 ${
        eligibility.isUnlocked
          ? 'border-white/10 bg-white/[0.03] hover:border-[#7C3AED]/30 hover:bg-[#7C3AED]/[0.04] cursor-pointer'
          : 'border-white/5 bg-white/[0.01] cursor-default opacity-70'
      }`}
      role={eligibility.isUnlocked ? 'button' : undefined}
      tabIndex={eligibility.isUnlocked ? 0 : undefined}
      onClick={handleClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick(); } }}
      aria-label={
        eligibility.isUnlocked
          ? `Open time capsule: ${capsule.title}`
          : `Locked time capsule: ${capsule.title}. Unlocks on ${formatDate(capsule.reveal_date)}`
      }
    >
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {eligibility.isUnlocked ? (
            <Unlock className="w-3.5 h-3.5 text-emerald-400/60" aria-hidden="true" />
          ) : (
            <Lock className="w-3.5 h-3.5 text-amber-400/60" aria-hidden="true" />
          )}
          <span className="text-xs font-medium tracking-[0.2em] uppercase text-white/30">
            {eligibility.isUnlocked ? 'Unlocked' : 'Sealed'}
          </span>
        </div>
        {!eligibility.isUnlocked && (
          <div className="flex items-center gap-1.5">
            <Clock className="w-3 h-3 text-amber-300/50" aria-hidden="true" />
            <CountdownDisplay revealDate={capsule.reveal_date} />
          </div>
        )}
      </div>

      {/* Title */}
      <h3 className={`text-lg font-semibold leading-snug mb-2 transition-colors duration-200 ${
        eligibility.isUnlocked ? 'text-white/90 group-hover:text-white' : 'text-white/50'
      }`}>
        {capsule.title}
      </h3>

      {/* Date info */}
      <p className="text-xs text-white/30">
        {eligibility.isUnlocked ? (
          <>{capsule.is_revealed ? 'Opened' : 'Available'} · Created {formatDate(capsule.created_at)}</>
        ) : (
          <>Opens {formatDate(capsule.reveal_date)}</>
        )}
      </p>

      {/* Hover accent for unlocked */}
      {eligibility.isUnlocked && (
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#7C3AED]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl" />
      )}
    </motion.div>
  );
}
