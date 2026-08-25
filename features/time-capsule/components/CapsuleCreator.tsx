'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Send } from 'lucide-react';
import { useTimeCapsule } from '../context/TimeCapsuleProvider';
import { capsuleCreatorVariants, reducedMotionVariants } from '../animations/variants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const DURATION_PRESETS = [
  { label: 'Tomorrow', days: 1 },
  { label: '1 Week', days: 7 },
  { label: '1 Month', days: 30 },
  { label: '6 Months', days: 180 },
  { label: '1 Year', days: 365 },
] as const;

function getRevealDate(daysFromNow: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString();
}

export function CapsuleCreator() {
  const { addCapsule, setIsCreating } = useTimeCapsule();
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? reducedMotionVariants : capsuleCreatorVariants;

  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [customDate, setCustomDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const titleRef = useRef<HTMLInputElement>(null);

  // Focus title input on mount
  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const getSelectedRevealDate = (): string | null => {
    if (selectedPreset !== null) {
      return getRevealDate(DURATION_PRESETS[selectedPreset].days);
    }
    if (customDate) {
      const d = new Date(customDate);
      if (d > new Date()) {
        return d.toISOString();
      }
    }
    return null;
  };

  const canSubmit = title.trim().length > 0 && message.trim().length > 0 && getSelectedRevealDate() !== null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const revealDate = getSelectedRevealDate();
    if (!revealDate || !title.trim() || !message.trim()) return;

    setIsSubmitting(true);
    try {
      const success = await addCapsule({
        title: title.trim(),
        message: message.trim(),
        reveal_date: revealDate,
      });
      if (!success) {
        setError('Failed to save your capsule. Please try again.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Minimum date for custom picker: tomorrow
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split('T')[0];

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full max-w-2xl mx-auto"
    >
      {/* Back button */}
      <button
        onClick={() => setIsCreating(false)}
        className="flex items-center gap-2 text-sm text-white/40 hover:text-[#7C3AED] transition-colors duration-200 mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]/50 w-fit rounded"
        aria-label="Back to capsule list"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8 backdrop-blur-sm">
        <h3 className="text-xl font-semibold text-white/90 mb-2">Seal a Message</h3>
        <p className="text-sm text-white/40 mb-8 leading-relaxed">
          Write something meaningful. Choose when it should be opened. Once sealed, your words will wait for the right moment.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label htmlFor="capsule-title" className="block text-xs font-medium text-white/50 mb-2 tracking-wide uppercase">
              Title
            </label>
            <input
              ref={titleRef}
              id="capsule-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="A name for this moment..."
              maxLength={100}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/90 placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 focus:border-[#7C3AED]/30 transition-all duration-200"
              required
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="capsule-message" className="block text-xs font-medium text-white/50 mb-2 tracking-wide uppercase">
              Message
            </label>
            <textarea
              id="capsule-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Dear future self..."
              rows={6}
              maxLength={2000}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/90 placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 focus:border-[#7C3AED]/30 transition-all duration-200 resize-none"
              required
            />
            <p className="mt-1 text-right text-xs text-white/20">{message.length}/2000</p>
          </div>

          {/* Reveal Date */}
          <div>
            <label className="block text-xs font-medium text-white/50 mb-3 tracking-wide uppercase">
              Open After
            </label>
            <div className="flex flex-wrap gap-2 mb-4" role="radiogroup" aria-label="Duration presets">
              {DURATION_PRESETS.map((preset, idx) => (
                <button
                  key={preset.label}
                  type="button"
                  role="radio"
                  aria-checked={selectedPreset === idx}
                  onClick={() => { setSelectedPreset(idx); setCustomDate(''); }}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]/50 ${
                    selectedPreset === idx
                      ? 'bg-[#7C3AED]/20 border-[#7C3AED]/40 text-[#7C3AED]'
                      : 'bg-white/5 border-white/10 text-white/50 hover:border-white/20 hover:text-white/70'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-white/30">or</span>
              <input
                type="date"
                value={customDate}
                min={minDateStr}
                onChange={(e) => { setCustomDate(e.target.value); setSelectedPreset(null); }}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white/70 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 focus:border-[#7C3AED]/30 transition-all duration-200"
                aria-label="Custom reveal date"
              />
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-400/80" role="alert">{error}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={!canSubmit || isSubmitting}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#7C3AED]/80 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#7C3AED]/20 hover:shadow-[#7C3AED]/30 hover:scale-[1.01] transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]/50"
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Send className="w-4 h-4" />
                Seal This Capsule
              </>
            )}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
