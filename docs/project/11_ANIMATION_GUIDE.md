# ANIMATION GUIDE

This document defines the official animation system for Project Aurora.

Purpose:

* Maintain consistent motion language.
* Guide cinematic transitions.
* Help AI agents create animations aligned with the experience.
* Prevent unnecessary or performance-heavy animations.

---

# Animation Philosophy

Project Aurora treats animation as part of storytelling.

The animation should communicate:

```text id="a7m3x9"
Emotion

+

Focus

+

Progression

+

Interaction
```

Animation is not decoration.

Every motion must have a purpose.

---

# Core Animation Principles

---

# 1. Intentional Motion

Every animation must answer:

> Why does this element move?

Good:

* Text appears to reveal a story.
* Scene fades to transition.
* Object moves to guide attention.

Bad:

* Random floating effects.
* Excessive movement.
* Animations without meaning.

---

# 2. Smooth Over Fast

Preferred:

* Slow cinematic movement.
* Natural easing.
* Controlled pacing.

Avoid:

* Sudden changes.
* Aggressive movement.
* Instant appearance.

---

# 3. Respect User Settings

All animations must support:

* Reduced motion preferences.
* Accessibility.
* Performance limitations.

System:

```text id="m9q4x7"
AnimationProvider

↓

useReducedMotion()

↓

Animation Variants
```

---

# Animation Engine

Primary animation system:

```text id="x5m8q2"
Framer Motion
```

Use:

* motion components.
* variants.
* AnimatePresence.
* transitions.
* layout animations when necessary.

---

# Animation Architecture

Recommended structure:

```text id="p7x2m9"
features/

└── feature-name/

    └── animations/

        └── featureVariants.ts
```

Example:

```text id="h8m3q5"
features/intro/animations/

introVariants.ts
```

---

# Variant Pattern

Preferred:

```ts id="v4m8q2"
export const fadeVariant = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
  },

  exit: {
    opacity: 0,
  },
};
```

---

# Transition Standards

---

# Fast Interaction

Duration:

```text id="q2m7x9"
150ms - 300ms
```

Used for:

* Buttons.
* Hover.
* Small UI feedback.

---

# Medium Transition

Duration:

```text id="r8m3x5"
400ms - 700ms
```

Used for:

* Component appearance.
* UI transitions.

---

# Cinematic Transition

Duration:

```text id="s5m9x2"
800ms - 1500ms
```

Used for:

* Scene changes.
* Story moments.
* Major reveals.

---

# Long Atmosphere Motion

Duration:

```text id="t7m2x8"
2000ms+
```

Used for:

* Background movement.
* Ambient effects.

---

# Easing Standards

Preferred:

```text id="u3m8q6"
easeOut

easeInOut

circOut
```

---

For cinematic transitions:

Recommended:

```ts id="k5m7x2"
transition: {
  duration: 1.2,
  ease: "easeInOut"
}
```

---

# Allowed Animation Properties

Preferred:

```text id="b9m4x7"
opacity

transform

scale

rotate

blur

filter

clipPath
```

---

# Avoid Layout Animation

Avoid animating:

```text id="n8m2q5"
width

height

top

left

margin

padding
```

Reason:

Can trigger expensive browser layout calculations.

---

# Scene Transition System

Major sections should follow:

```text id="g6m2x9"
Current Scene

↓

Exit Animation

↓

Transition State

↓

New Scene Mount

↓

Enter Animation
```

---

# AnimatePresence Rules

Use for:

* Scene replacement.
* Overlay transitions.
* Conditional components.

Example:

```tsx id="w5m8q3"
<AnimatePresence mode="wait">
  {activeScene}
</AnimatePresence>
```

---

# Animation State Ownership

Animation state should belong to:

## Feature Level

For:

* Local animations.
* Component states.

Example:

```text id="e7m3x8"
Hero animation
```

---

## Provider Level

For:

* Global experience transitions.

Example:

```text id="f4m9x2"
Experience phase
```

---

# Scroll Animation Rules

Scroll is part of the storytelling system.

Use:

* Controlled progression.
* Intentional triggers.
* Smooth transitions.

Avoid:

* Random scroll effects.
* Excessive parallax.
* Scroll-jacking without purpose.

---

# Intro Animation Rules

The Intro section should feel:

* Calm.
* Emotional.
* Cinematic.

Recommended sequence:

```text id="m2x8q4"
Welcome Appears

↓

Pause

↓

Story Reveal

↓

Pause

↓

Interaction Prompt

↓

Exit Transition
```

---

# Hero Animation Rules

Hero should:

* Enter after intro completion.
* Not appear behind overlays.
* Establish visual identity.

Recommended:

```text id="q9m3x7"
Fade In

+

Slow Scale

+

Atmospheric Movement
```

---

# Background Animation Rules

Background motion should be:

* Slow.
* Subtle.
* Low priority.

Examples:

Allowed:

* Gradient movement.
* Particles.
* Light effects.

Avoid:

* Distracting movement.
* High CPU effects.

---

# Performance Rules

Animations should:

* Use GPU-friendly properties.
* Avoid unnecessary rerenders.
* Avoid continuous heavy calculations.

Preferred:

```text id="c8m4x1"
transform

opacity
```

---

# Animation Debug Checklist

Before completing:

* [ ] Animation has a purpose.
* [ ] Timing feels natural.
* [ ] Reduced motion supported.
* [ ] No layout thrashing.
* [ ] Performance tested.
* [ ] Transition does not expose hidden content.

---

# AI Agent Animation Rules

Before adding animation:

AI must:

1. Check existing variants.
2. Reuse patterns.
3. Avoid creating duplicate systems.
4. Match current motion language.

AI should not:

* Add animations only for visual effects.
* Change global timing without documentation.
* Replace Framer Motion with another library.

---

# Final Animation Rule

The best animation is the one the user feels, not the one the user notices.

---

End of Animation Guide.
