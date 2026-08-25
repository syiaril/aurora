'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useTimeCapsule } from '../context/TimeCapsuleProvider';
import { CapsuleCard } from './CapsuleCard';
import { capsuleContainerVariants, reducedMotionVariants } from '../animations/variants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function CapsuleList() {
  const { capsules, isLoading, setIsCreating } = useTimeCapsule();
  const shouldReduceMotion = useReducedMotion();
  const containerVariants = shouldReduceMotion ? reducedMotionVariants : capsuleContainerVariants;

  // Client-safe "now" to avoid hydration mismatch
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(new Date());
  }, []);

  if (isLoading || !now) {
    return (
      <div className="w-full flex items-center justify-center py-16">
        <div className="w-8 h-8 border-2 border-[#7C3AED] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (capsules.length === 0) {
    return (
      <div className="w-full text-center py-16">
        <p className="text-sm text-white/40 leading-relaxed max-w-md mx-auto mb-8">
          You haven&apos;t created any time capsules yet. Write a message to your future self — it will be waiting for you.
        </p>
        <button
          onClick={() => setIsCreating(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/30 px-6 py-3 text-sm font-medium text-[#7C3AED] hover:bg-[#7C3AED]/20 hover:border-[#7C3AED]/50 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]/50"
          aria-label="Create your first time capsule"
        >
          <Plus className="w-4 h-4" />
          Create Your First Capsule
        </button>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <p className="text-sm text-white/40 leading-relaxed max-w-lg mx-auto mb-6">
          Messages sealed for the future. Some are waiting, some are ready to be opened.
        </p>
        <button
          onClick={() => setIsCreating(true)}
          className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-5 py-2.5 text-xs font-medium text-white/60 hover:bg-[#7C3AED]/10 hover:border-[#7C3AED]/30 hover:text-[#7C3AED] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]/50"
          aria-label="Create a new time capsule"
        >
          <Plus className="w-3.5 h-3.5" />
          New Capsule
        </button>
      </div>

      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {capsules.map((capsule) => (
          <CapsuleCard key={capsule.id} capsule={capsule} now={now} />
        ))}
      </motion.div>
    </div>
  );
}
