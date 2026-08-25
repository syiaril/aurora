'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { MemoryLocation } from '../types';
import { detailVariants } from '../animations/memoryMapVariants';
import { X } from 'lucide-react';

interface MemoryDetailProps {
  location: MemoryLocation;
  onClose: () => void;
}

export function MemoryDetail({ location, onClose }: MemoryDetailProps) {
  return (
    <motion.div
      variants={detailVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full max-w-sm md:max-w-md bg-[#18181B]/95 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] flex flex-col pointer-events-auto"
      role="dialog"
      aria-label={`Memory details for ${location.title}`}
    >
      <div className="relative w-full h-40 md:h-56">
        <Image
          src={location.image}
          alt={location.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 400px"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/95 to-transparent pointer-events-none" />
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white/80 hover:text-white backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          aria-label="Close memory details"
        >
          <X className="w-4 h-4 md:w-5 md:h-5" />
        </button>
      </div>
      <div className="p-5 md:p-8 flex flex-col gap-3 md:gap-4 -mt-10 relative z-10">
        <div>
          {location.date && (
            <span className="text-[10px] md:text-xs font-medium tracking-widest text-[#A1A1AA] uppercase block mb-1">
              {location.date}
            </span>
          )}
          <h3 className="text-lg md:text-2xl font-bold text-[#FAFAFA] tracking-tight">
            {location.title}
          </h3>
        </div>
        <p className="text-[#A1A1AA] text-xs md:text-sm italic">
          {location.description}
        </p>
        <div className="w-full h-px bg-white/5 my-1 md:my-2" />
        <p className="text-[#FAFAFA] text-sm md:text-base leading-relaxed">
          {location.story}
        </p>
      </div>
    </motion.div>
  );
}
