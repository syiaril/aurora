# Section 04 — Cinematic Intro

## Goal

Implement **Section 04 – Cinematic Intro** for Project Aurora.

This section begins immediately after the Loading Screen finishes.

The purpose is **not** to provide information, but to create emotion.

The user should feel as if they are entering a personal cinematic experience created exclusively for them.

Think of this sequence as the opening scene of a Pixar short film combined with Apple's product storytelling.

This section must feel elegant, premium, slow, emotional, and immersive.

---

# Scope

Only implement the Cinematic Intro.

Do NOT build:

- Hero Section
- Timeline
- Gallery
- Navigation logic beyond this section
- Birthday Surprise
- AI Chat
- Other future sections

Stop after completing this section.

---

# Emotional Direction

The intro should communicate:

Someone spent time creating something special.

Every transition should feel intentional.

Silence is valuable.

Whitespace is valuable.

Motion should feel natural.

Nothing should move simply because it can.

Every animation should support emotion.

---

# Experience Flow

Loading Finished

↓

Black Fade

↓

Ambient Background Appears

↓

Soft Glow

↓

Welcome Text

↓

Text Transition

↓

Short Story

↓

Scroll Hint Appears

↓

User Scroll

↓

Unlock Hero Section

---

# Layout

Full-screen section.

Centered content.

Minimal interface.

No navigation.

No buttons.

Only typography.

Background animation.

Ambient glow.

Very subtle floating particles.

Everything remains focused on the text.

---

# Welcome Animation

Display a short greeting.

Example structure:

Hello,

I made something for you.

or

Before today begins...

There is something I want to show you.

The exact wording must be stored separately from the component.

Never hardcode copy inside JSX.

---

# Text Reveal

Reveal text progressively.

Requirements:

Letter animation

Word animation

Line animation

Opacity transitions

Blur-to-sharp transitions

Stagger timing

Smooth easing

No typing effect.

No flashing.

No aggressive movement.

---

# Intro Story

After the welcome message fades,

display a short emotional sequence.

Example flow:

Every memory...

Every laugh...

Every little moment...

deserves to be remembered.

Each sentence appears individually.

Previous sentence softly fades.

Transitions should overlap naturally.

---

# Background

Reuse the existing Animated Background.

Do not duplicate.

Add:

Very soft radial glow.

Very subtle gradient movement.

Minimal floating particles.

Keep GPU-friendly animations.

Respect Reduced Motion.

---

# Scroll Unlock

The Hero Section must remain locked.

Only after the intro sequence finishes:

Show:

↓

Scroll to continue

or

Swipe to continue

depending on viewport.

Animate this hint gently.

When the first scroll occurs:

Fade out the intro.

Unlock scrolling.

Notify the global experience state.

---

# State Management

The intro should expose:

isPlaying

isFinished

canScroll

through the existing provider architecture.

Avoid local-only state when global coordination is required.

---

# Feature Architecture

All code belongs inside:

features/intro/

Suggested structure:

features/
└── intro/
    ├── components/
    │   ├── IntroScene.tsx
    │   ├── WelcomeText.tsx
    │   ├── StorySequence.tsx
    │   ├── ScrollUnlock.tsx
    │   └── IntroBackground.tsx
    │
    ├── hooks/
    │   └── useIntroSequence.ts
    │
    ├── animations/
    │   └── introVariants.ts
    │
    ├── services/
    │   └── introSequence.ts
    │
    ├── constants/
    │   └── introCopy.ts
    │
    ├── types/
    │   └── intro.ts
    │
    ├── manifest.ts
    └── index.ts

Follow the existing Feature-Based Architecture.

---

# Animation Rules

Use existing animation wrappers.

Do not create duplicate animation systems.

Animation timing should come from centralized constants.

Prefer:

opacity

transform

blur

scale (minimal)

Avoid:

layout animations

expensive filters

large repaints

Maintain 60 FPS.

---

# Accessibility

Support keyboard navigation.

Support Reduced Motion.

Maintain readable contrast.

Respect focus order.

Use semantic HTML.

Provide ARIA labels where appropriate.

---

# Performance

Lazy initialize heavy animations.

Avoid unnecessary re-renders.

Memoize only when beneficial.

Avoid hydration issues.

Avoid browser-only rendering differences.

---

# Definition of Done

This section is complete only if:

✓ Intro plays after Loading Screen

✓ Welcome animation works

✓ Story sequence works

✓ Text reveal is smooth

✓ Scroll hint appears

✓ Hero remains locked until intro finishes

✓ First scroll unlocks the experience

✓ Responsive on mobile & desktop

✓ Supports Reduced Motion

✓ Zero hydration warnings

✓ Zero runtime errors

✓ Zero TypeScript errors

✓ Zero ESLint errors

✓ Production build succeeds

---

# Required Response Format

Before implementation:

Provide an Implementation Plan including:

- Files to create
- Files to modify
- Component hierarchy
- State flow
- Animation flow
- Dependencies
- Verification plan

Wait for approval before writing code.

---

# Development Log

After implementation:

Update:

development-logs/004-cinematic-intro.md

Include:

- Summary
- Files created
- Files modified
- Architecture decisions
- Animation decisions
- State flow
- Verification results
- Future integration notes

---

# Stop Rule

After completing Section 04:

Stop immediately.

Do not implement the Hero Section.

Wait for the next Section Prompt.