'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollDirection } from '@/hooks/useScrollDirection';
import { getNavigationSections } from '@/constants/sections';
import { cn } from '@/utils';
import Link from 'next/link';

export function FloatingNav() {
  const scrollDirection = useScrollDirection(15);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [sections, setSections] = useState(() => getNavigationSections());
  const [isAtTop, setIsAtTop] = useState(true);

  // Re-fetch sections when birthday section unlocks
  useEffect(() => {
    const handleUnlockChange = () => {
      setSections(getNavigationSections());
    };
    window.addEventListener('aurora_birthday_unlock_change', handleUnlockChange);
    return () => window.removeEventListener('aurora_birthday_unlock_change', handleUnlockChange);
  }, []);

  // Track scroll position to determine if at top
  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY < 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  // Simple intersection observer to update active section based on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  // Hide nav if scrolling down and not at top
  const isHidden = scrollDirection === 'down' && !isAtTop;

  return (
    <AnimatePresence>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: isHidden ? (typeof window !== 'undefined' && window.innerWidth < 1024 ? 100 : -100) : 0,
          opacity: isHidden ? 0 : 1,
        }}
        transition={{
          duration: 0.4,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={cn(
          'fixed z-40 w-full lg:w-auto left-0 lg:left-1/2 lg:-translate-x-1/2 flex justify-center',
          'bottom-0 pb-safe-bottom lg:bottom-auto lg:top-6',
          'px-4 lg:px-0 py-4 lg:py-0 pointer-events-none'
        )}
      >
        <div 
          className={cn(
            'flex items-center gap-1 sm:gap-2 px-3 py-3 rounded-full',
            'bg-[#18181B]/70 backdrop-blur-xl border border-white/10 shadow-lg pointer-events-auto',
            'max-w-full overflow-x-auto no-scrollbar touch-pan-x'
          )}
        >
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            const Icon = section.icon;

            return (
              <Link
                key={section.id}
                href={section.href}
                className={cn(
                  'relative flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]',
                  isActive ? 'text-white' : 'text-white/50 hover:text-white/80 hover:bg-white/5'
                )}
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById(section.id);
                  if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    // Provide a small vibration feedback on mobile
                    if (typeof navigator !== 'undefined' && navigator.vibrate) {
                      navigator.vibrate(50);
                    }
                  }
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 bg-white/10 rounded-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10 hidden sm:block whitespace-nowrap">
                  {section.label}
                </span>
              </Link>
            );
          })}
        </div>
      </motion.nav>
    </AnimatePresence>
  );
}
