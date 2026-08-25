'use client';

import React, { useState, useRef, useEffect, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ShieldAlert } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { shakeVariant } from '../animations/secretRoomVariants';

interface SecretAccessProps {
  onSubmit: (passcode: string) => Promise<boolean>;
  error: string | null;
  onBack: () => void;
}

export function SecretAccess({ onSubmit, error, onBack }: SecretAccessProps) {
  const [passcode, setPasscode] = useState('');
  const [shakeKey, setShakeKey] = useState(0); // Trigger shake animation on consecutive errors
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Focus input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!passcode.trim() || isSubmitting) return;

    setIsSubmitting(true);
    const success = await onSubmit(passcode);
    setIsSubmitting(false);
    if (!success) {
      setShakeKey((prev) => prev + 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="max-w-md w-full"
    >
      {/* Back to threshold */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-xs text-white/40 hover:text-white/70 transition-colors duration-200 mb-6 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/30 rounded px-2 py-1"
        aria-label="Return to sealed threshold"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return</span>
      </button>

      {/* Form Container */}
      <motion.form
        key={shakeKey}
        variants={shakeVariant}
        animate={error && !shouldReduceMotion ? 'shake' : 'idle'}
        onSubmit={handleSubmit}
        className="w-full flex flex-col px-6 py-10 rounded-3xl border border-white/5 bg-[#18181B]/40 backdrop-blur-xl"
        noValidate
      >
        <h3 className="text-lg font-light text-white/90 tracking-wider mb-6 text-center">
          Decipher the Code
        </h3>

        {/* Form Group */}
        <div className="flex flex-col gap-2 mb-6">
          <label htmlFor="passcode" className="text-xs text-white/40 font-light mb-1">
            Passcode Prompt
          </label>
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              id="passcode"
              name="passcode"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              disabled={isSubmitting}
              placeholder="Enter passcode..."
              aria-describedby={error ? 'passcode-error' : 'passcode-clue'}
              className="w-full px-5 py-3.5 bg-black/45 border border-white/5 focus:border-[#7C3AED]/50 focus:ring-1 focus:ring-[#7C3AED]/30 rounded-2xl text-white placeholder-white/20 text-sm font-light tracking-widest text-center transition-all duration-300 outline-none disabled:opacity-50"
            />
            
            {/* Clue hint below the input */}
            <p id="passcode-clue" className="text-[11px] text-white/30 italic text-center mt-3 leading-relaxed">
              &ldquo;What glows softly in the dark polar nights of our journey?&rdquo;
            </p>
          </div>
        </div>

        {/* Accessible Error Feedback */}
        {error && (
          <div
            id="passcode-error"
            role="alert"
            className="flex items-center justify-center gap-2 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 py-2.5 px-4 rounded-xl mb-6 font-light animate-fadeIn"
          >
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Submit Action */}
        <button
          type="submit"
          disabled={!passcode.trim() || isSubmitting}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-medium bg-[#7C3AED] hover:bg-[#7C3AED]/90 text-white transition-all duration-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:bg-white/5 disabled:text-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#18181B]"
        >
          {isSubmitting ? (
            <div className="w-4 h-4 border border-white/25 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <span>Verify Key</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </motion.form>
    </motion.div>
  );
}
