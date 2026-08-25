'use client';

import React from 'react';
import { SupabaseProvider } from './SupabaseProvider';
import { AnimationProvider } from './AnimationProvider';
import { AudioProvider } from './AudioProvider';
import { LoadingProvider } from './LoadingProvider';
import { ExperienceProvider } from './ExperienceProvider';

interface AppProvidersProps {
  children: React.ReactNode;
}

/**
 * Root Application Providers container combining Supabase, Animations, and Audio
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <SupabaseProvider>
      <ExperienceProvider>
        <AnimationProvider>
          <LoadingProvider>
            <AudioProvider>
              {children}
            </AudioProvider>
          </LoadingProvider>
        </AnimationProvider>
      </ExperienceProvider>
    </SupabaseProvider>
  );
}
