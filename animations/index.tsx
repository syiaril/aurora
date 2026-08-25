'use client';

import React from 'react';
import { motion, HTMLMotionProps, Variants } from 'framer-motion';
import { ANIMATION_CONFIG } from '@/constants';

interface FadeProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  className?: string;
  distance?: number;
}

export function FadeIn({ children, duration = ANIMATION_CONFIG.duration.medium, delay = 0, className, ...props }: FadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration, delay, ease: ANIMATION_CONFIG.easing.smooth }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function FadeUp({ children, duration = ANIMATION_CONFIG.duration.medium, delay = 0, distance = 24, className, ...props }: FadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration, delay, ease: ANIMATION_CONFIG.easing.apple }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function FadeDown({ children, duration = ANIMATION_CONFIG.duration.medium, delay = 0, distance = 24, className, ...props }: FadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration, delay, ease: ANIMATION_CONFIG.easing.apple }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function SlideLeft({ children, duration = ANIMATION_CONFIG.duration.medium, delay = 0, distance = 30, className, ...props }: FadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: distance }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration, delay, ease: ANIMATION_CONFIG.easing.apple }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function SlideRight({ children, duration = ANIMATION_CONFIG.duration.medium, delay = 0, distance = 30, className, ...props }: FadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -distance }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration, delay, ease: ANIMATION_CONFIG.easing.apple }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function ScaleIn({ children, duration = ANIMATION_CONFIG.duration.medium, delay = 0, className, ...props }: FadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration, delay, ease: ANIMATION_CONFIG.easing.apple }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function ZoomIn({ children, duration = ANIMATION_CONFIG.duration.slow, delay = 0, className, ...props }: FadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration, delay, ease: ANIMATION_CONFIG.easing.outExpo }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  const words = text.split(' ');
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: delay * i },
    }),
  };

  const childVariants: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 14,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  };

  return (
    <motion.div
      style={{ display: 'flex', flexWrap: 'wrap' }}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={className}
    >
      {words.map((word, index) => (
        <motion.span key={index} variants={childVariants} style={{ marginRight: '0.25em', display: 'inline-block' }}>
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}

export function StaggerContainer({ children, delay = 0.1, className, ...props }: { children: React.ReactNode; delay?: number; className?: string } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-50px' }}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren: delay,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function HoverScale({ children, scale = 1.03, className, ...props }: { children: React.ReactNode; scale?: number; className?: string } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      whileHover={{ scale }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
