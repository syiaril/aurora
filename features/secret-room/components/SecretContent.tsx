'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { SECRET_MEMORIES, SECRET_LETTER } from '../constants/secretContent';
import { FullscreenViewer } from '@/features/gallery/components/FullscreenViewer';
import { containerVariants, itemVariants } from '../animations/secretRoomVariants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function SecretContent() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleOpenViewer = (index: number) => {
    setSelectedImageIndex(index);
  };

  const handleCloseViewer = () => {
    setSelectedImageIndex(null);
  };

  const handleNavigate = (newIndex: number) => {
    setSelectedImageIndex(newIndex);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-4xl mx-auto flex flex-col items-center gap-16 px-4"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/20 text-[#7C3AED] text-xs font-light tracking-widest uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Exclusive Chamber</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-light text-white tracking-wide mb-3">
          Our Secret Archives
        </h2>
        <p className="text-xs md:text-sm text-white/40 max-w-md mx-auto font-light leading-relaxed">
          A collection of moments sealed away, now visible. Take a silent moment to walk through these memories.
        </p>
      </motion.div>

      {/* Grid of Polaroid visual memory cards */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full"
      >
        {SECRET_MEMORIES.map((img, index) => (
          <motion.div
            key={img.id}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -4 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            onClick={() => handleOpenViewer(index)}
            className="flex flex-col p-4 bg-[#18181B]/35 border border-white/5 hover:border-white/10 rounded-2xl cursor-pointer shadow-lg transition-colors group"
          >
            {/* Image display */}
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-black mb-4">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-white/0 transition-colors duration-300 group-hover:bg-white/5" />
            </div>

            {/* Polaroid Label */}
            <div className="text-center pt-2">
              <span className="text-[11px] font-medium tracking-widest text-white/70 uppercase">
                {img.alt}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* The Letter card */}
      <motion.div
        variants={itemVariants}
        className="w-full max-w-2xl bg-[#18181B]/20 backdrop-blur-xl border border-white/5 rounded-3xl p-8 md:p-12 relative overflow-hidden"
      >
        {/* Soft corner gradient glows */}
        <div className="absolute -top-10 -left-10 w-24 h-24 bg-[#7C3AED]/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-[#FF4D8D]/5 rounded-full blur-2xl pointer-events-none" />

        <article className="flex flex-col items-center">
          {/* Heart icon */}
          <Heart className="w-5 h-5 text-[#7C3AED]/40 mb-6" />

          {/* Letter header */}
          <header className="text-center mb-8">
            <h3 className="text-lg md:text-xl font-light text-white/90 tracking-wide mb-2">
              {SECRET_LETTER.title}
            </h3>
            {SECRET_LETTER.subtitle && (
              <p className="text-xs text-white/30 italic">{SECRET_LETTER.subtitle}</p>
            )}
          </header>

          {/* Letter body */}
          <section className="w-full">
            <p className="whitespace-pre-wrap text-sm md:text-base leading-relaxed text-white/60 font-light pr-2 max-h-[350px] overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
              {SECRET_LETTER.content}
            </p>
          </section>

          {/* Signature */}
          {SECRET_LETTER.signature && (
            <footer className="text-right w-full mt-8 border-t border-white/5 pt-6">
              <p className="text-sm font-serif italic text-[#7C3AED]/80 tracking-wide">
                {SECRET_LETTER.signature}
              </p>
            </footer>
          )}
        </article>
      </motion.div>

      {/* Reusable Image Lightbox */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <FullscreenViewer
            images={SECRET_MEMORIES}
            currentIndex={selectedImageIndex}
            onClose={handleCloseViewer}
            onNavigate={handleNavigate}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
