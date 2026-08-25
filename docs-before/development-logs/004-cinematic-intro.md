# Section 04 - Cinematic Intro

**Date:** 2026-08-03

## Overview
Implemented the Cinematic Intro sequence using a global `ExperienceProvider` to manage application phases (`loading` -> `intro` -> `experience`) and centralize scroll locking. The Intro is now a full-screen overlay independent of the main page content, preventing coupling with the `Hero` section.

## Files Created / Modified

- **Global State**:
  - Created `providers/ExperienceProvider.tsx` to handle the phase lifecycle and manage scroll lock via `useEffect` on `document.body`.
  - Added `ExperienceProvider` to `providers/AppProviders.tsx`.

- **Constants & Types**:
  - Created `features/intro/types.ts` for internal intro phases (`welcome`, `story`, `scrollHint`).
  - Created `features/intro/constants/introContent.ts` to centralize all user-facing copy (welcome text, story sentences, scroll hint) for easier CMS/localization integration.
  - Created `features/intro/constants/introDurations.ts` for animation timing.

- **Animations & Hooks**:
  - Created `features/intro/animations/introVariants.ts` for framer-motion animations (fade, reveal, bounce) respecting standard eases.
  - Created `features/intro/hooks/useIntroSequence.ts` to orchestrate transitions. The hook automatically locks scrolling on mount, schedules phase advances, listens for the first user interaction (wheel, touch, keyboard) during the `scrollHint` phase, and finally unlocks scrolling and sets the global phase to `experience`.

- **Components**:
  - Created `features/intro/components/IntroBackground.tsx`: A subtle radial background glow.
  - Created `features/intro/components/WelcomeText.tsx`: Animates the initial welcome text.
  - Created `features/intro/components/StorySequence.tsx`: Cross-fades the story sentences.
  - Created `features/intro/components/ScrollUnlock.tsx`: Renders the animated scroll prompt.
  - Created `features/intro/components/IntroScene.tsx`: The main orchestrator that conditionally mounts the above components based on the local phase, and only renders when the global phase is `intro`.

- **Integration**:
  - Created `features/intro/manifest.ts` and `features/intro/index.ts` to export the component and metadata.
  - Mounted `<IntroScene />` globally in `app/layout.tsx`.
  - Updated `constants/sections.ts` to replace the hardcoded intro configuration with `IntroManifest`.
  - Fixed a missing import of `useExperience` in `LoadingScreen.tsx`.
  - Fixed `setState` during effect error in `useIntroSequence.ts` by initializing state to `welcome` instead of calling `setIntroPhase` inside `useEffect`.

## Verification
- `npm run lint`: Passed (0 errors/warnings).
- `npx tsc --noEmit`: Passed (0 errors).
- `npm run build`: Passed with no SSR mismatch or hydration warnings. Static HTML matches client render.

## Next Steps
- Await the next prompt to begin implementing Section 05 (Hero / Landing Page).
