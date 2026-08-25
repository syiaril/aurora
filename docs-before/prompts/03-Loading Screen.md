# ============================================================
# PROJECT AURORA
# SECTION 03 — LOADING SCREEN
# ============================================================

Metadata
------------------------------------------------------------

Section ID:
03

Section Name:
Loading Screen

Phase:
Phase 2 — First Impression

Priority:
Critical

Estimated Complexity:
Medium

Estimated Development Time:
2–4 Hours

Estimated Files:
12–18

Dependencies:

✅ Project Initialization & Architecture

✅ Global Theme, Layout & Navigation

Unlocks:

Cinematic Intro

Definition of Done:

Follow:

docs/05-definition-of-done.md

Architecture Rules:

Follow:

docs/00-ai-collaboration-rules.md

Creative Direction:

Follow:

docs/03-creative-direction.md

Experience Design:

Follow:

docs/06-experience-design-bible.md

Creative Pillars:

Follow:

docs/07-creative-pillars.md

------------------------------------------------------------

# 1. Context

This is the very first visual experience the visitor encounters.

It establishes the emotional tone, quality, and craftsmanship of the entire project.

This loading screen should immediately communicate that this is not an ordinary website.

It should feel like opening a carefully crafted digital gift.

The implementation must integrate seamlessly with the previously completed global layout, theme system, providers, animation system, and architecture.

No future sections should be implemented.

Only build everything required for the Loading Screen.

------------------------------------------------------------

# 2. Objective

Functional Goals

• Build a premium full-screen loading experience.

• Prepare required assets.

• Initialize application providers.

• Display loading progress.

• Prepare audio system.

• Handle loading completion.

• Transition smoothly into the Cinematic Intro.

Emotional Goals

The visitor should feel:

Curious.

Calm.

Excited.

Safe.

Premium.

Storytelling Goals

The loading screen should quietly say:

"Something special is about to begin."

Without revealing anything.

------------------------------------------------------------

# 3. Experience Contract

This loading screen is NOT a spinner.

It is the first chapter.

The visitor should naturally slow down.

No flashing.

No aggressive effects.

No overwhelming animation.

The interface should breathe.

The loading process should feel intentional rather than technical.

Think Apple.

Think Linear.

Think Awwwards.

Minimal.

Elegant.

Cinematic.

Premium.

------------------------------------------------------------

# 4. Storytelling Goal

Do not expose memories.

Do not expose photos.

Do not expose relationship content.

Only create anticipation.

The visitor should wonder:

"What am I about to experience?"

------------------------------------------------------------

# 4.5 Cinematic Loading Sequence

The loading experience should feel alive.

Instead of displaying only technical progress,
combine progress with emotional storytelling.

Suggested loading sequence:

0–15%

Preparing your journey...

15–35%

Collecting beautiful memories...

35–55%

Finding unforgettable moments...

55–75%

Adding the final touches...

75–95%

Everything is almost ready...

95–100%

Welcome to Project Aurora.

Messages should change naturally.

Transitions should fade smoothly.

The visitor should never feel like they are waiting.

The visitor should feel like the experience is being carefully prepared.

Do not hardcode the exact wording.

The implementation should support configurable loading messages for future localization.

------------------------------------------------------------

# 5. UI Requirements

Create a full-screen loading interface.

The layout should include:

• Ambient animated background

• Soft gradient lighting

• Aurora glow

• Animated logo or monogram placeholder

• Loading indicator

• Percentage indicator

• Optional loading message

• Optional animated dots

• Smooth fade transitions

Support:

Dark Theme

Glassmorphism

Soft shadows

Responsive spacing

Safe areas

No browser scroll.

No visible page behind loading.

The loading overlay must completely cover the application.

------------------------------------------------------------

# 6. Animation Requirements

All animations must use reusable animation wrappers.

Animation types:

Logo Fade

Logo Scale

Glow Pulse

Progress Animation

Background Movement

Fade In

Fade Out

Page Reveal

Animation Rules:

60 FPS

GPU accelerated

Use opacity and transform whenever possible.

Respect prefers-reduced-motion.

No animation duplication.

Use centralized animation constants.

------------------------------------------------------------

# 6.5 Ambient Motion

The background should never feel static.

Create extremely subtle movement.

Possible ideas:

Slow moving gradient.

Soft floating particles.

Aurora glow.

Light bloom.

Floating dust.

Noise texture.

Tiny blur movement.

Motion should be almost invisible.

The visitor should notice the atmosphere,

not the animation itself.

Avoid excessive effects.

The loading screen should remain calm.

------------------------------------------------------------

# 7. Interaction Requirements

The loading screen should not require user interaction.

Automatically:

Initialize providers.

Load assets.

Prepare fonts.

Prepare audio.

Track progress.

When loading finishes:

Play exit animation.

Reveal Cinematic Intro.

Prevent accidental interaction during loading.

------------------------------------------------------------

# 8. Data Requirements

No database queries are required.

However prepare the architecture for future asset loading.

Create reusable asset loading utilities if appropriate.

Prepare:

Loading Context

Loading Hook

Loading State

Progress Tracking

Audio Preparation

Do not load relationship data.

Do not query Supabase yet.

------------------------------------------------------------

# 9. Accessibility

Support:

ARIA

Screen readers

Reduced motion

Keyboard accessibility

Accessible loading announcement

Proper semantic HTML

Maintain sufficient color contrast.

------------------------------------------------------------

# 10. Responsive Rules

Support:

Mobile

Tablet

Desktop

Landscape

Large displays

Ultra-wide monitors

Safe area insets

The loading experience should remain centered on every screen.

------------------------------------------------------------

# 11. Performance Rules

Minimize layout shifts.

Lazy load heavy modules.

Optimize animation.

Avoid unnecessary renders.

Avoid expensive calculations.

Prepare future asset preloading architecture.

Loading should feel smooth even on slower devices.

------------------------------------------------------------

# 11.5 Asset Loading Strategy

Prepare the loading architecture for future expansion.

Separate loading into stages.

Suggested stages:

Application Initialization

↓

Theme Initialization

↓

Provider Initialization

↓

Audio Preparation

↓

Asset Preparation

↓

Ready

The loading system should support future asynchronous tasks without requiring architectural changes.

Avoid tightly coupling progress to specific assets.

Instead, create an extensible loading pipeline.

------------------------------------------------------------

# 12. Coding Rules

Follow Feature-Based Architecture.

Create reusable components.

Suggested components:

LoadingScreen

LoadingLogo

LoadingProgress

LoadingBackground

LoadingOverlay

Suggested hooks:

useLoading

usePreloader

Suggested providers:

LoadingProvider

Suggested utilities:

progress calculator

asset preloader

Suggested constants:

loading messages

animation durations

loading thresholds

Do not hardcode values that should become reusable constants.

Follow project naming conventions.

------------------------------------------------------------

# 13. Architecture Notes

Register this feature using the established Feature Manifest architecture.

Create:

manifest.ts

Export through feature index.

Update Section Registry.

Ensure the Loading Screen follows the Feature Manifest contract.

Keep all feature-specific logic inside:

features/loading/

Shared logic belongs in shared modules.

------------------------------------------------------------

# 14. Integration Requirements

Integrate with:

Theme System

Layout System

Animation System

Loading Provider

Global Providers

Audio Provider

Section Registry

Feature Manifest

Future Cinematic Intro

Future Analytics

Future Feature Flags

Do not implement future features.

------------------------------------------------------------

# 14.5 Audio Preparation

Do not autoplay music.

Only prepare the audio engine.

Tasks include:

Initialize audio provider.

Prepare audio context.

Load metadata if required.

Respect browser autoplay restrictions.

Respect user preferences.

Future sections should be able to start music instantly without noticeable delay.

------------------------------------------------------------

# 14.6 Transition Contract

The transition between the Loading Screen and the Cinematic Intro must feel seamless.

Avoid abrupt changes.

The loading screen should gracefully disappear.

The Cinematic Intro should emerge naturally.

Preferred transition techniques include:

Crossfade

Opacity blending

Shared glow

Background continuity

Avoid visible flashes.

Avoid white screens.

Avoid layout jumps.

The visitor should feel like the experience never stops.

------------------------------------------------------------

# 15. Deliverables

Expected implementation:

✅ Full-screen Loading Screen

✅ Loading Progress

✅ Animated Background

✅ Loading Animation

✅ Loading Hook

✅ Loading Provider

✅ Loading Manifest

✅ Registry Integration

✅ Audio Preparation

✅ Smooth Exit Animation

Do NOT implement:

❌ Intro

❌ Hero

❌ Timeline

❌ Gallery

❌ Birthday

❌ Secret Room

------------------------------------------------------------

# 16. Acceptance Criteria

Implementation is complete only if:

✓ Matches Definition of Done.

✓ Responsive.

✓ Accessible.

✓ Uses reusable components.

✓ Uses reusable animations.

✓ Integrates with project architecture.

✓ Uses Feature Manifest.

✓ Updates Section Registry.

✓ Zero TypeScript errors.

✓ Zero ESLint errors.

✓ Successful production build.

------------------------------------------------------------

# 16.5 Visual Quality Checklist

Before considering this section complete, verify:

✓ The loading experience feels premium.

✓ Motion feels smooth.

✓ The background is alive but subtle.

✓ Typography follows the design system.

✓ Progress feels meaningful.

✓ No visual clutter.

✓ No sudden flashes.

✓ No abrupt transitions.

✓ The loading sequence creates anticipation.

If the implementation feels like a standard loading screen,

continue refining it.

The loading screen should feel like the opening scene of a cinematic experience.

------------------------------------------------------------

# 17. AI Response Format

After implementation provide:

## Summary

## Files Created

## Files Modified

## Architecture Decisions

## Verification

- ESLint

- TypeScript

- Build

## Future Considerations

Mention only items intentionally deferred.

------------------------------------------------------------

# 18. Development Log

After implementation, create:

docs/development-logs/

Filename:

003-loading-screen.md

Include:

• Objective

• Summary

• Files Created

• Files Modified

• Folder Changes

• Components

• Hooks

• Providers

• Utilities

• Types

• Constants

• Architecture Decisions

• Design Decisions

• Technical Debt

• Verification Results

• Future Dependencies

• Notes For Next AI

The development log is mandatory.

------------------------------------------------------------

# Creative Freedom

The examples in this prompt are references, not strict designs.

If you discover a more elegant, more performant, or more emotionally engaging solution that still respects:

- Project Aurora Architecture
- Creative Direction
- Experience Design Bible
- Creative Pillars
- AI Collaboration Rules
- Definition of Done

you are encouraged to propose and implement that improvement.

Prioritize quality over literal interpretation.

Every creative decision must strengthen the emotional experience without compromising maintainability or performance.

------------------------------------------------------------

# 19. Stop Rule

When this section is complete:

1. Verify implementation.

2. Verify TypeScript.

3. Verify ESLint.

4. Verify production build.

5. Generate Development Log.

STOP.

Wait for the next prompt.

Do NOT implement:

Cinematic Intro

Landing / Hero

Timeline

Gallery

Memory Map

Relationship Wrapped

Any future section.