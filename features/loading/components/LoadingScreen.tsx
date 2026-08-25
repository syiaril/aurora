'use client';

import React, { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useLoading } from '../hooks/useLoading';
import { useExperience } from '@/providers/ExperienceProvider';

import { LoadingOverlay } from './LoadingOverlay';
import { LoadingBackground } from './LoadingBackground';
import { LoadingLogo } from './LoadingLogo';
import { LoadingMessage } from './LoadingMessage';
import { LoadingProgress } from './LoadingProgress';

export function LoadingScreen() {
  const { setPhase } = useExperience();
  const { progress, status, currentMessage, start, finish } = useLoading();

  // Start the loading pipeline when the component mounts and we are in idle state
  useEffect(() => {
    if (status === 'idle') {
      start();
    }
  }, [status, start]);

  // When the status reaches 'ready' (after exit animation), inform the global context
  useEffect(() => {
    if (status === 'ready') {
      setPhase('intro');
    }
  }, [status, setPhase]);

  return (
    <AnimatePresence 
      onExitComplete={() => {
        if (status === 'completing') {
          finish();
        }
      }}
    >
      {(status === 'idle' || status === 'loading') && (
        <LoadingOverlay key="loading-overlay">
          <LoadingBackground />
          <LoadingLogo />
          <LoadingProgress progress={progress} />
          <LoadingMessage message={currentMessage} />
        </LoadingOverlay>
      )}
    </AnimatePresence>
  );
}
