'use client';

import React from 'react';
import { cn } from '@/utils';

interface SectionContainerProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export function SectionContainer({ children, id, className, ...props }: SectionContainerProps) {
  return React.createElement(
    'section',
    {
      id,
      className: cn('relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center overflow-hidden', className),
      ...props,
    },
    children
  );
}

export function SectionTitle({
  title,
  subtitle,
  className,
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return React.createElement(
    'div',
    { className: cn('text-center space-y-3 mb-12 max-w-2xl mx-auto', className) },
    React.createElement(
      'h2',
      { className: 'text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text text-transparent' },
      title
    ),
    subtitle &&
      React.createElement(
        'p',
        { className: 'text-base sm:text-lg text-[#A1A1AA] font-light leading-relaxed' },
        subtitle
      )
  );
}

export function AmbientBackground() {
  return React.createElement(
    'div',
    { className: 'fixed inset-0 pointer-events-none -z-50 overflow-hidden bg-[#09090B]' },
    React.createElement('div', { className: 'absolute -top-40 -left-40 w-96 h-96 bg-[#FF4D8D]/15 rounded-full blur-[128px]' }),
    React.createElement('div', { className: 'absolute top-1/2 -right-40 w-96 h-96 bg-[#7C3AED]/15 rounded-full blur-[128px]' }),
    React.createElement('div', { className: 'absolute bottom-10 left-1/2 -translate-x-1/2 w-80 h-80 bg-[#FFD166]/10 rounded-full blur-[140px]' })
  );
}

export function FloatingGradient() {
  return React.createElement('div', {
    className: 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-[#FF4D8D]/20 to-[#7C3AED]/20 rounded-full blur-[150px] pointer-events-none -z-10',
  });
}

export function Divider({ className }: { className?: string }) {
  return React.createElement('div', {
    className: cn('w-full max-w-[200px] h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent my-12 mx-auto', className),
  });
}

export function LoadingSpinner({ className }: { className?: string }) {
  return React.createElement(
    'div',
    { className: cn('flex items-center justify-center p-4', className) },
    React.createElement('div', { className: 'w-8 h-8 border-2 border-[#FF4D8D] border-t-transparent rounded-full animate-spin' })
  );
}
