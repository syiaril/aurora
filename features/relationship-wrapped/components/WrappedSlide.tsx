'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { WrappedSlideData } from '../types';
import { contentVariants, itemVariants } from '../animations/wrappedVariants';
import { WrappedCounter } from './WrappedCounter';

interface WrappedSlideProps {
  data: WrappedSlideData;
  isActive: boolean;
}

export function WrappedSlide({ data, isActive }: WrappedSlideProps) {
  // Common visual container classes
  const containerClasses = "flex flex-col items-center justify-center text-center px-6 w-full max-w-4xl mx-auto min-h-[50vh]";

  const renderContent = () => {
    switch (data.type) {
      case 'intro':
      case 'summary':
      case 'final':
        return (
          <>
            {data.subtitle && (
              <motion.span variants={itemVariants} className="text-sm font-medium tracking-[0.2em] text-[#A1A1AA] uppercase mb-4 block">
                {data.subtitle}
              </motion.span>
            )}
            <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
              {data.title}
            </motion.h2>
            {data.description && (
              <motion.p variants={itemVariants} className="text-lg md:text-xl text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed">
                {data.description}
              </motion.p>
            )}
          </>
        );

      case 'statistic':
        return (
          <>
            <motion.span variants={itemVariants} className="text-sm font-medium tracking-[0.2em] text-white/50 uppercase mb-8 block">
              {data.title}
            </motion.span>
            <motion.div variants={itemVariants} className="mb-6">
              <span className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white drop-shadow-2xl">
                <WrappedCounter 
                  value={data.statValue || 0} 
                  suffix={data.statSuffix} 
                  prefix={data.statPrefix}
                  isActive={isActive}
                />
              </span>
            </motion.div>
            {data.statLabel && (
              <motion.p variants={itemVariants} className="text-xl md:text-2xl text-white/80 font-medium max-w-xl mx-auto">
                {data.statLabel}
              </motion.p>
            )}
          </>
        );

      case 'highlight':
      case 'milestone':
        return (
          <>
            <motion.span variants={itemVariants} className="text-sm font-medium tracking-[0.2em] text-white/50 uppercase mb-6 block">
              {data.title}
            </motion.span>
            {data.date && (
              <motion.div variants={itemVariants} className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8">
                <span className="text-sm font-mono text-white/80 tracking-widest">{data.date}</span>
              </motion.div>
            )}
            {data.highlightText && (
              <motion.h3 variants={itemVariants} className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight max-w-3xl mx-auto">
                {data.highlightText}
              </motion.h3>
            )}
          </>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div 
      className={containerClasses}
      variants={contentVariants}
      initial="initial"
      animate="animate"
      exit="initial" // Exit animation is handled by AnimatePresence in the parent, but we reset content here
    >
      {renderContent()}
    </motion.div>
  );
}
