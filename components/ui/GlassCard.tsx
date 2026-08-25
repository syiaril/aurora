'use client';

import React from 'react';
import { cn } from '@/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}

/**
 * Reusable Glassmorphism Card Component
 */
export function GlassCard({ children, className, glow = false, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        'relative rounded-3xl bg-[#18181B]/60 backdrop-blur-xl border border-white/10 p-6 shadow-2xl transition-all duration-300',
        glow && 'before:absolute before:-inset-0.5 before:rounded-3xl before:bg-gradient-to-r before:from-[#FF4D8D]/30 before:to-[#7C3AED]/30 before:blur-xl before:-z-10',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
