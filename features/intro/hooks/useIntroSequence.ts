// features/intro/hooks/useIntroSequence.ts
import { useEffect, useState } from 'react';
import { useExperience } from '@/providers/ExperienceProvider';
import { IntroPhase } from '@/features/intro/types';
import { INTRO_TIMELINE } from '@/features/intro/constants/introTimeline';
import { introContent } from '@/features/intro/constants/introContent';

/**
 * Orchestrates the cinematic intro flow using a centralized timeline.
 * It locks scrolling, steps through the phases, and unlocks + advances the global experience
 * when the user scrolls (or when reduced‑motion is preferred).
 */
export function useIntroSequence() {
  const { lockScroll, unlockScroll } = useExperience();
  const [introPhase, setIntroPhase] = useState<IntroPhase>('welcome');

  useEffect(() => {
    // Lock scroll as soon as the intro is active
    lockScroll();

    // Compute cumulative delays based on INTRO_TIMELINE
    const tWelcomeEnd = INTRO_TIMELINE.welcomeVisible;
    const tStoryStart = tWelcomeEnd + INTRO_TIMELINE.welcomeFadeOut + INTRO_TIMELINE.pauseAfterWelcome;
    
    const storyDuration = (introContent.story.length - 1) * INTRO_TIMELINE.storyStagger + INTRO_TIMELINE.storyVisible;
    const tStoryEnd = tStoryStart + storyDuration;
    const tScrollHintStart = tStoryEnd + INTRO_TIMELINE.storyFadeOut + INTRO_TIMELINE.pauseAfterStory;

    // Timeline actions
    const timers = [
      setTimeout(() => setIntroPhase('idle'), tWelcomeEnd),
      setTimeout(() => setIntroPhase('story'), tStoryStart),
      setTimeout(() => setIntroPhase('idle'), tStoryEnd),
      setTimeout(() => setIntroPhase('scrollHint'), tScrollHintStart)
    ];

    // Cleanup on unmount / phase change
    return () => {
      timers.forEach(clearTimeout);
    };
  }, [lockScroll]);

  // Listen for the first scroll / key interaction to begin the exit sequence
  useEffect(() => {
    if (introPhase !== 'scrollHint') return undefined;
    
    const beginExit = () => {
      unlockScroll();
      setIntroPhase('exiting');
    };
    
    const onInteraction = (e: Event) => {
      e.preventDefault();
      beginExit();
    };
    
    window.addEventListener('wheel', onInteraction, { passive: false });
    window.addEventListener('touchstart', onInteraction, { passive: false });
    window.addEventListener('keydown', onInteraction, { passive: false });
    
    return () => {
      window.removeEventListener('wheel', onInteraction);
      window.removeEventListener('touchstart', onInteraction);
      window.removeEventListener('keydown', onInteraction);
    };
  }, [introPhase, unlockScroll]);

  return { introPhase };
}
