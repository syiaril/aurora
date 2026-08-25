# STATE MACHINE

This document defines the official application flow and state transitions for Project Aurora.

Purpose:

* Define the lifecycle of the application.
* Document how users move through the experience.
* Prevent invalid state transitions.
* Help AI Agents understand the application flow before implementing features.

---

# State Machine Philosophy

Project Aurora is an **experience-driven application**.

The application should always know:

* Current experience state.
* Previous state.
* Next valid state.
* Transition rules.

Every state transition must be intentional.

---

# Global Experience Flow

```text id="h8m3x5"
Application Start

↓

Project Initialization

↓

Loading

↓

Intro

↓

Hero

↓

Timeline

↓

Gallery

↓

Memory Map

↓

Relationship Wrapped

↓

50 Reasons Why I Love You

↓

Mini Games

↓

Letters

↓

Voice Messages

↓

Video Memories

↓

AI Chat

↓

Time Capsule

↓

Secret Room

↓

Countdown

↓

Birthday

↓

Ending

↓

Experience Complete
```

---

# High-Level State Diagram

```text id="v2m8x4"
Initialization
      │
      ▼
Loading
      │
      ▼
Intro
      │
      ▼
Hero
      │
      ▼
Story Experience
      │
      ▼
Interactive Experience
      │
      ▼
Emotional Finale
      │
      ▼
Experience Complete
```

---

# Application States

## 1. Initialization

Purpose:

Prepare the application.

Responsibilities:

* Load configuration.
* Initialize providers.
* Register manifests.
* Prepare global services.

Next State:

```text id="a7m2x8"
Loading
```

---

## 2. Loading

Responsibilities:

* Asset preloading.
* Font loading.
* Initial audio preparation.
* Progress animation.

Exit Condition:

All required startup assets are ready.

Next State:

```text id="r5m8x1"
Intro
```

---

## 3. Intro

Responsibilities:

* Welcome animation.
* Story introduction.
* Text reveal.
* Unlock scrolling.

Exit Condition:

Intro sequence finishes.

Next State:

```text id="k9m3x7"
Hero
```

---

## 4. Hero

Responsibilities:

* Main landing experience.
* Initial interaction.
* CTA.
* Countdown preview.

Exit Condition:

User continues the journey.

Next State:

```text id="n6m2x5"
Timeline
```

---

# Story States

The Story phase includes:

```text id="g4m8x3"
Timeline

↓

Gallery

↓

Memory Map

↓

Relationship Wrapped

↓

50 Reasons
```

Each state completes before moving to the next.

---

# Interactive States

```text id="q8m2x9"
Mini Games

↓

Letters

↓

Voice Messages

↓

Video Memories

↓

AI Chat
```

These states deepen user engagement.

---

# Emotional Finale States

```text id="x3m7x8"
Time Capsule

↓

Secret Room

↓

Countdown

↓

Birthday

↓

Ending
```

These represent the emotional climax of the experience.

---

# Completion State

Final state:

```text id="z5m2x6"
Experience Complete
```

Responsibilities:

* Final animation.
* Credits.
* Cleanup.
* Optional restart.

---

# State Categories

## System States

Examples:

```text id="b7m3x9"
Initialization

Loading
```

Managed automatically.

---

## Experience States

Examples:

```text id="d8m2x4"
Intro

Hero

Timeline

Gallery
```

Visible to users.

---

## Completion State

```text id="f4m8x7"
Ending
```

Marks the end of the experience.

---

# Valid Transition Rules

Allowed:

```text id="m2x8q5"
Loading

↓

Intro

↓

Hero

↓

Timeline
```

Not allowed:

```text id="w8m3x1"
Loading

↓

Gallery
```

or

```text id="c5m7x9"
Hero

↓

Ending
```

unless explicitly designed.

---

# Provider Responsibilities

Experience state should be managed by:

```text id="y6m2x8"
ExperienceProvider
```

Loading state:

```text id="u4m8x5"
LoadingProvider
```

Audio state:

```text id="r7m3x2"
AudioProvider
```

Animation state:

```text id="t9m2x6"
AnimationProvider
```

Each provider owns only its respective state.

---

# Transition Rules

Every transition should:

* Be predictable.
* Be animated.
* Preserve application stability.
* Avoid visual flashing.
* Avoid duplicated animations.

---

# Error Recovery

If a state fails:

```text id="o5m8x3"
Retry

↓

Fallback

↓

Error Screen
```

The application should never become stuck between states.

---

# Future Expansion

New states should:

* Fit within an existing phase when possible.
* Have a clearly defined purpose.
* Define entry and exit conditions.
* Avoid breaking existing transitions.

---

# AI Agent Rules

Before adding a new state, AI must:

1. Verify it belongs in the experience flow.
2. Define its entry condition.
3. Define its exit condition.
4. Identify the responsible provider.
5. Document the transition.

AI must not introduce hidden or undocumented states.

---

# State Machine Checklist

Before implementation:

* [ ] State purpose defined.
* [ ] Entry condition documented.
* [ ] Exit condition documented.
* [ ] Valid transition identified.
* [ ] Responsible provider assigned.
* [ ] Documentation updated.

---

# Final Rule

The application should always be in one—and only one—well-defined experience state.

Every transition should guide the user naturally from one emotional moment to the next.

---

End of State Machine.
