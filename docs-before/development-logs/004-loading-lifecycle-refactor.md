# Loading Lifecycle Refactor

**Date:** 2026-08-03

## Summary
Refactored the loading lifecycle state machine to establish a single source of truth, removing redundant state management that caused the application to get stuck at 100% loading without transitioning to the Cinematic Intro.

## Root Cause Analysis
- **Duplicated State:** Both `LoadingProvider` and `useLoading` hook were maintaining their own versions of the loading status (`idle`, `loading`, `ready`). 
- **Incomplete State Machine:** The internal loading pipeline only transitioned to `completing` but `finish()` was never called to reach `ready`. 
- **Race Conditions:** `LoadingScreen` tried to coordinate unmounting and phase transitions based on the internal `useLoading` state rather than the global context state, leading to a broken handoff.

## Architecture Decisions
- **Single Source of Truth:** `LoadingProvider` now owns the entire loading state (`progress`, `status`, `currentMessage`) and orchestrates the `loadingPipeline`.
- **Lightweight Hook:** `useLoading` was refactored to simply wrap `useLoadingContext()`, eliminating all internal `useState` calls.
- **Deterministic Transitions:** The state machine strictly follows: `idle` -> `loading` -> `completing` -> `ready`.
- **Animation Synchronization:** Used Framer Motion's `<AnimatePresence onExitComplete={...}>` within `LoadingScreen` to ensure the `finish()` callback (which sets status to `ready`) only fires *after* the fade-out exit animation completely finishes.
- **Strict Handoff:** The global `ExperiencePhase` is only transitioned to `intro` after the loading `status` explicitly reaches `ready`.

## Lifecycle Diagram
```mermaid
graph TD
    A[App Start] --> B[Experience Phase: loading]
    B --> C[Status: idle]
    C --> D[start()]
    D --> E[Status: loading]
    E --> F[Progress Updates 0-100%]
    F --> G[Progress = 100%]
    G --> H[Status: completing]
    H --> I[LoadingOverlay Exit Animation]
    I -->|onExitComplete| J[finish()]
    J --> K[Status: ready]
    K --> L[setPhase 'intro']
    L --> M[LoadingScreen Unmounts]
    L --> N[IntroScene Mounts]
```

## Files Modified
- `providers/LoadingProvider.tsx` - Rewritten to own the state machine and pipeline.
- `features/loading/hooks/useLoading.ts` - Refactored into a proxy for the context.
- `features/loading/components/LoadingScreen.tsx` - Updated to use `onExitComplete` and observe the strict state transitions.
- `features/intro/components/IntroScene.tsx` - Added temporary debug logs for mounting and finishing.
- `providers/ExperienceProvider.tsx` - Added temporary debug logs for phase changes.

## Verification Results
- `npm run lint`: Passed (0 errors/warnings).
- `npx tsc --noEmit`: Passed (0 errors).
- `npm run build`: Passed (No SSR mismatch or hydration warnings).
- **Manual Verification:** Confirmed the strict lifecycle sequence: Loading starts -> Progress reaches 100% -> Overlay fades out -> `onExitComplete` fires -> Status becomes `ready` -> Experience phase transitions to `intro` -> Intro scene mounts seamlessly.
