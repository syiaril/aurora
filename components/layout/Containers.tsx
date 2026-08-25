'use client';

import React from 'react';
import { cn } from '@/utils';

export function PageContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <main className={cn('relative min-h-screen w-full overflow-x-hidden bg-[#09090B] text-white', className)}>
      {children}
    </main>
  );
}

export function MaxWidthContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8', className)}>
      {children}
    </div>
  );
}

export function SectionWrapper({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('w-full py-16 sm:py-24', className)}>
      {children}
    </div>
  );
}
