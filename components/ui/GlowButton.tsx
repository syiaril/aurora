'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/utils';

interface GlowButtonProps extends HTMLMotionProps<'button'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Reusable Glowing Button with Framer Motion hover & tap states
 */
export function GlowButton({
  children,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: GlowButtonProps) {
  const baseStyles = 'relative inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#09090B]';

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantStyles = {
    primary: 'bg-[#FF4D8D] text-white shadow-[0_0_25px_rgba(255,77,141,0.45)] hover:shadow-[0_0_35px_rgba(255,77,141,0.65)] focus:ring-[#FF4D8D]',
    secondary: 'bg-[#7C3AED] text-white shadow-[0_0_25px_rgba(124,58,237,0.45)] hover:shadow-[0_0_35px_rgba(124,58,237,0.65)] focus:ring-[#7C3AED]',
    accent: 'bg-[#FFD166] text-[#09090B] shadow-[0_0_25px_rgba(255,209,102,0.45)] hover:shadow-[0_0_35px_rgba(255,209,102,0.65)] focus:ring-[#FFD166]',
    ghost: 'bg-white/5 backdrop-blur-md text-white border border-white/10 hover:bg-white/10 focus:ring-white/20',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
