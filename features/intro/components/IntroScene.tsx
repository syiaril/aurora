// features/intro/components/IntroScene.tsx
"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useExperience } from "@/providers/ExperienceProvider";
import { useIntroSequence } from "@/features/intro/hooks/useIntroSequence";
import { INTRO_TIMELINE } from "@/features/intro/constants/introTimeline";
import { IntroBackground } from "./IntroBackground";
import { WelcomeText } from "./WelcomeText";
import { StorySequence } from "./StorySequence";
import { ScrollUnlock } from "./ScrollUnlock";

/**
 * Top-level orchestrator for the cinematic intro.
 * Renders as a full-screen overlay only during the 'intro' global phase.
 * 
 * Sub-components transition using an inner AnimatePresence with popLayout mode
 * to ensure smooth overlap transitions without causing layout shifts.
 */
export function IntroScene() {
  const { phase, setPhase } = useExperience();
  const { introPhase } = useIntroSequence();

  // Don't render at all if we're not in the intro phase
  if (phase !== "intro") return null;

  // The overlay should be visible while the intro is active and NOT exiting
  const isVisible = introPhase !== "exiting" && introPhase !== "finished";

  return (
    <AnimatePresence
      onExitComplete={() => {
        // Only after the exit animation fully completes do we advance to the main experience
        setPhase("experience");
      }}
    >
      {isVisible && (
        <motion.div
          key="intro-overlay"
          className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#09090B]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            transition: { duration: INTRO_TIMELINE.exitTransition / 1000, ease: [0.16, 1, 0.3, 1] } 
          }}
        >
          <IntroBackground />
          <div className="relative z-10 flex flex-col items-center max-w-4xl px-6 min-h-[300px] justify-center w-full">
            <AnimatePresence mode="popLayout">
              {introPhase === "welcome" && (
                <div key="welcome" className="w-full flex justify-center">
                  <WelcomeText />
                </div>
              )}
              {introPhase === "story" && (
                <div key="story" className="w-full flex justify-center">
                  <StorySequence />
                </div>
              )}
              {introPhase === "scrollHint" && (
                <div key="scroll-hint" className="w-full flex justify-center">
                  <ScrollUnlock />
                </div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
