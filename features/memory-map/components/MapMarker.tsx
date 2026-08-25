'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MemoryLocation } from '../types';
import { markerVariants } from '../animations/memoryMapVariants';

interface MapMarkerProps {
  location: MemoryLocation;
  isActive: boolean;
  onClick: () => void;
}

export function MapMarker({ location, isActive, onClick }: MapMarkerProps) {
  return (
    <motion.button
      className="absolute flex items-center justify-center group outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] rounded-full"
      style={{
        left: `${location.coordinates.x}%`,
        top: `${location.coordinates.y}%`,
        transform: 'translate(-50%, -50%)'
      }}
      variants={markerVariants}
      initial="hidden"
      animate="visible"
      whileHover={!isActive ? "hover" : undefined}
      whileTap="active"
      onClick={onClick}
      aria-label={`Open memory: ${location.title}`}
      aria-pressed={isActive}
    >
      <div className={`
        relative w-5 h-5 md:w-6 md:h-6 rounded-full border-2 
        transition-colors duration-300
        ${isActive 
          ? 'bg-white border-white shadow-[0_0_15px_rgba(255,255,255,0.8)]' 
          : 'bg-[#18181B] border-[#A1A1AA] group-hover:border-white'
        }
      `}>
        {isActive && (
          <motion.div 
            layoutId="active-marker-glow"
            className="absolute inset-0 rounded-full bg-white opacity-40 blur-md"
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          />
        )}
      </div>
      <div className={`
        absolute top-full mt-2 whitespace-nowrap text-xs font-medium tracking-wide
        transition-all duration-300 pointer-events-none
        ${isActive ? 'text-white opacity-100' : 'text-[#A1A1AA] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'}
      `}>
        {location.title}
      </div>
    </motion.button>
  );
}
