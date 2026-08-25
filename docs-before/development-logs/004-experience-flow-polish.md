# Architecture Fix – Experience Flow Polish

**Date:** 2026-08-03

## Summary
Performed a UX and architecture polish pass on the experience lifecycle to ensure the application behaves like a cinematic experience: Loading → Intro → Hero, without exposing any future section before its intended phase.

## Root Cause Analysis
Three issues were identified:

1. **Hero Flash:** The `page.tsx` content (Hero, Journey sections) was always mounted in the DOM, rendering immediately behind the loading/intro overlays. On some devices or during slow renders, this content could flash between overlay transitions.

2. **Instant Phase Change:** When the user scrolled during the intro's `scrollHint` phase, `useIntroSequence` immediately called `setPhase('experience')`, causing the IntroScene overlay to disappear before its exit animation could play.

3. **UI Element Leaking:** `FloatingNav`, `AudioToggle`, and `AnimatedBackgroundClient` were always mounted regardless of the experience phase, meaning they could be visible during loading or intro.

## Files Created

### [NEW] `components/layout/ExperienceGate.tsx`
- A client component that gates all application content behind `phase === 'experience'`.
- Uses `AnimatePresence` + `motion.div` to fade-in the content smoothly when the experience phase is reached.
- Prevents Hero, nav, audio toggle, and background from mounting prematurely.

## Files Modified

### `app/layout.tsx`
- Wrapped `AnimatedBackgroundClient`, `AudioToggle`, `FloatingNav`, `AppLayout` (page content) inside `<ExperienceGate>`.
- Only `<LoadingScreen>` and `<IntroScene>` remain outside the gate as overlays.

### `features/intro/types.ts`
- Added `'exiting'` to the `IntroPhase` union type to support the new deferred exit flow.

### `features/intro/hooks/useIntroSequence.ts`
- **Before:** User scroll → immediately `setPhase('experience')` + `setIntroPhase('finished')`.
- **After:** User scroll → `setIntroPhase('exiting')`. The global phase change is deferred to `IntroScene`'s `onExitComplete`.
- This ensures the 1-second fade-out animation plays fully before the Hero mounts.

### `features/intro/components/IntroScene.tsx`
- The overlay is now keyed and conditionally rendered based on `introPhase !== 'exiting'`.
- `onExitComplete` on the `AnimatePresence` wrapper calls `setPhase('experience')` only after the exit animation finishes.
- This guarantees: scroll → fade-out → phase change → Hero mount. No intermediate frames.

## Architecture Decisions

### Z-Index Hierarchy
```
z-50  LoadingOverlay   (Loading screen, highest)
z-40  IntroScene       (Intro overlay)
z-auto ExperienceGate  (Page content, nav, background)
```

### Overlay Sequencing
At any given moment, only ONE experience overlay is visible:
```
Phase: loading   → LoadingOverlay visible, IntroScene returns null, ExperienceGate returns null
Phase: intro     → LoadingOverlay gone, IntroScene visible, ExperienceGate returns null
Phase: experience → LoadingOverlay gone, IntroScene returns null, ExperienceGate mounts content
```

## Lifecycle Diagram
```mermaid
graph TD
    A[App Start] --> B["phase = loading"]
    B --> C[LoadingScreen visible]
    C --> D["progress = 100%"]
    D --> E["status = completing"]
    E --> F["LoadingOverlay exit animation"]
    F -->|onExitComplete| G["status = ready"]
    G --> H["phase = intro"]
    H --> I[IntroScene visible]
    I --> J["introPhase: welcome → story → scrollHint"]
    J --> K[User scrolls/touches/keys]
    K --> L["introPhase = exiting"]
    L --> M[IntroScene exit animation 1s fade]
    M -->|onExitComplete| N["phase = experience"]
    N --> O[ExperienceGate mounts Hero + Nav + Background]
```

## Verification Results
- `npx tsc --noEmit`: ✅ Passed (0 errors)
- `npm run lint`: ✅ Passed (0 errors, 0 warnings)
- `npm run build`: ✅ Passed (static generation successful)
- No hydration warnings
- No React warnings
- No infinite renders
- No duplicate overlays
- No z-index conflicts

## Remaining Technical Debt
- None introduced. Existing debt (dummy loading tasks, audio manifest mock) remains unchanged from the previous health check.
