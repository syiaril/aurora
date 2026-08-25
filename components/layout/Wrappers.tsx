'use client';

import React from 'react';
import { cn } from '@/utils';

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

/**
 * Root wrapper for the entire application layout.
 * Ensures minimum height and handles core structure.
 */
export function AppLayout({ children, className }: LayoutProps) {
  return (
    <div className={cn('relative min-h-screen w-full flex flex-col', className)}>
      {children}
    </div>
  );
}

/**
 * Standard page wrapper. Sets up the main content area.
 */
export function PageLayout({ children, className }: LayoutProps) {
  return (
    <main className={cn('flex-1 w-full flex flex-col', className)}>
      {children}
    </main>
  );
}

/**
 * Responsive section wrapper.
 * Handles vertical padding and minimum height for story sections.
 */
export function SectionLayout({ children, className, id }: LayoutProps) {
  return (
    <section 
      id={id}
      className={cn(
        'relative w-full min-h-screen flex flex-col justify-center items-center',
        'py-sectionYMobile md:py-sectionY',
        className
      )}
    >
      {children}
    </section>
  );
}

/**
 * Maximum width container for standard content.
 */
export function ContentContainer({ children, className }: LayoutProps) {
  return (
    <div className={cn('w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24', className)}>
      {children}
    </div>
  );
}

/**
 * Narrow container specifically for text-heavy content (like letters).
 */
export function TextContainer({ children, className }: LayoutProps) {
  return (
    <div className={cn('w-full max-w-3xl mx-auto px-6 md:px-8', className)}>
      {children}
    </div>
  );
}

/**
 * Container that only shows on mobile/tablet (hidden on desktop).
 */
export function MobileContainer({ children, className }: LayoutProps) {
  return (
    <div className={cn('block lg:hidden w-full', className)}>
      {children}
    </div>
  );
}

/**
 * Container that only shows on desktop (hidden on mobile/tablet).
 */
export function DesktopContainer({ children, className }: LayoutProps) {
  return (
    <div className={cn('hidden lg:block w-full', className)}>
      {children}
    </div>
  );
}
