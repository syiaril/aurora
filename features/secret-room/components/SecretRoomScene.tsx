'use client';

import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { SectionLayout, ContentContainer } from '@/components/layout/Wrappers';
import { useSecretRoom } from '../hooks/useSecretRoom';
import { SecretRoomEntrance } from './SecretRoomEntrance';
import { SecretAccess } from './SecretAccess';
import { UnlockSequence } from './UnlockSequence';
import { SecretContent } from './SecretContent';
import { SecretTransition } from './SecretTransition';

export function SecretRoomScene() {
  const {
    roomState,
    error,
    isInitialized,
    startAccess,
    submitPasscode,
    completeUnlock,
    resetRoom,
  } = useSecretRoom();

  if (!isInitialized) {
    // Return a blank layout with same height to prevent hydration flashing
    return (
      <SectionLayout id="secret-room" className="relative bg-[#09090B] min-h-screen">
        <></>
      </SectionLayout>
    );
  }

  return (
    <SectionLayout
      id="secret-room"
      className="relative bg-[#09090B] overflow-hidden min-h-screen flex flex-col justify-center border-t border-white/5"
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/[0.01] via-transparent to-[#FFD166]/[0.01]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7C3AED]/[0.015] rounded-full blur-[140px]" />
        <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-[#FFD166]/[0.01] rounded-full blur-[100px]" />
      </div>

      <ContentContainer className="relative z-10 w-full h-full flex flex-col items-center justify-center py-16">
        <AnimatePresence mode="wait" initial={false}>
          {roomState === 'locked' && (
            <SecretRoomEntrance key="entrance" onEnter={startAccess} />
          )}

          {roomState === 'access' && (
            <SecretAccess
              key="access"
              onSubmit={submitPasscode}
              error={error}
              onBack={resetRoom}
            />
          )}

          {roomState === 'validating' && (
            <div
              key="validating"
              className="flex flex-col items-center justify-center text-center gap-4 min-h-[300px]"
            >
              <div className="w-8 h-8 rounded-full border border-white/10 border-t-white/60 animate-spin" />
              <p className="text-sm text-white/40 tracking-wider font-light">Verifying secret seal...</p>
            </div>
          )}

          {roomState === 'unlocking' && (
            <UnlockSequence key="unlocking" onComplete={completeUnlock} />
          )}

          {roomState === 'unlocked' && (
            <div key="unlocked" className="w-full flex flex-col items-center">
              <SecretContent />
              <SecretTransition />
            </div>
          )}
        </AnimatePresence>
      </ContentContainer>
    </SectionLayout>
  );
}
