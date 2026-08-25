# FEATURE REGISTRY

This document defines the official feature registry for Project Aurora.

Purpose:

* Maintain a single source of truth for all experience sections.
* Track feature ownership and responsibilities.
* Help AI agents understand section boundaries.
* Prevent feature duplication and architectural overlap.

---

# Feature Architecture Principle

Project Aurora is built using independent feature modules.

Each feature owns:

* Components.
* Hooks.
* Animations.
* Constants.
* Types.
* Internal logic.

Features communicate through:

* Global providers.
* Shared systems.
* Defined interfaces.

Features should not directly control each other.

---

# Feature Registry

Current experience flow:

```text id="1o9c0q"
Loading

↓

Intro

↓

Hero

↓

Journey

↓

Timeline

↓

Gallery

↓

Memories

↓

Message

↓

Ending
```

---

# FEATURE-001 — Loading

## ID

```text
loading
```

## Status

Implemented

## Location

```text id="7v4d2n"
features/loading/
```

---

## Purpose

Prepare the application before entering the cinematic experience.

---

## Responsibilities

Handles:

* Loading screen.
* Progress display.
* Asset preparation pipeline.
* Loading lifecycle.

---

## Main Components

```text id="9p2q3v"
LoadingScreen
LoadingOverlay
LoadingLogo
LoadingProgress
LoadingMessage
```

---

## Global Communication

Uses:

```text id="2shf9x"
LoadingProvider

↓

ExperienceProvider
```

---

## Completion State

```text id="l8a1c9"
loading

↓

intro
```

---

# FEATURE-002 — Intro

## ID

```text
intro
```

## Status

Implemented

## Location

```text id="q1h7d4"
features/intro/
```

---

## Purpose

Create the cinematic opening sequence.

---

## Responsibilities

Handles:

* Welcome scene.
* Story introduction.
* Emotional pacing.
* Scroll unlock interaction.

---

## Main Components

```text id="r8m2k7"
IntroScene

├── WelcomeText
├── StorySequence
├── ScrollUnlock
└── IntroBackground
```

---

## Global Communication

Uses:

```text id="p5d8q2"
ExperienceProvider
```

---

## Completion State

```text id="a6m4z8"
intro

↓

experience
```

---

# FEATURE-003 — Hero

## ID

```text
hero
```

## Status

Planned

## Location

```text id="5j8n2c"
features/hero/
```

---

## Purpose

Introduce the main visual identity of Project Aurora.

---

## Responsibilities

Expected:

* Main visual statement.
* First emotional connection.
* Experience introduction.

---

## Planned Components

```text id="8m4q6x"
HeroScene

HeroTitle

HeroVisual

HeroInteraction
```

---

## Dependencies

Allowed:

```text id="k7n3p5"
ExperienceProvider

AnimationProvider

Asset System
```

---

## Completion State

Continues into:

```text
journey
```

---

# FEATURE-004 — Journey

## ID

```text
journey
```

## Status

Planned

## Location

```text
features/journey/
```

---

## Purpose

Guide users through the main story progression.

---

## Responsibilities

Expected:

* Narrative sections.
* Scroll-based storytelling.
* Emotional transitions.

---

# FEATURE-005 — Timeline

## ID

```text
timeline
```

## Status

Planned

## Location

```text
features/timeline/
```

---

## Purpose

Present chronological events or important moments.

---

## Responsibilities

Expected:

* Date-based storytelling.
* Visual progression.
* Interactive moments.

---

# FEATURE-006 — Gallery

## ID

```text
gallery
```

## Status

Planned

## Location

```text
features/gallery/
```

---

## Purpose

Display visual memories and important content.

---

## Responsibilities

Expected:

* Image presentation.
* Media transitions.
* Immersive viewing.

---

# FEATURE-007 — Memories

## ID

```text
memories
```

## Status

Planned

## Location

```text
features/memories/
```

---

## Purpose

Create emotional reflection through personal moments.

---

## Responsibilities

Expected:

* Memory cards.
* Interactive storytelling.
* Visual nostalgia.

---

# FEATURE-008 — Message

## ID

```text
message
```

## Status

Planned

## Location

```text
features/message/
```

---

## Purpose

Deliver the main personal message.

---

## Responsibilities

Expected:

* Emotional writing.
* Cinematic reveal.
* Focused interaction.

---

# FEATURE-009 — Ending

## ID

```text
ending
```

## Status

Planned

## Location

```text
features/ending/
```

---

## Purpose

Create the final emotional conclusion.

---

## Responsibilities

Expected:

* Closing scene.
* Final message.
* Experience completion.

---

# Feature Manifest Standard

Every feature must expose:

```ts id="n3v7bx"
FeatureManifest
```

Example:

```ts
export const FeatureManifest = {
  id: "hero",
  name: "Hero Section",
  status: "planned"
};
```

---

# Feature Status Rules

Allowed states:

```text id="7z9p2m"
planned

↓

development

↓

testing

↓

completed

↓

deprecated
```

---

# Feature Development Rules

Before implementing a feature:

Required:

1. Update registry status.
2. Create feature folder.
3. Define components.
4. Define animation strategy.
5. Define completion criteria.
6. Update documentation.

---

# Feature Dependency Rules

Allowed:

```text id="2f5c8m"
Feature

↓

Global Provider

↓

Shared Component
```

Forbidden:

```text id="7x1q9d"
Hero

↓

Intro

↓

Gallery
```

---

# Final Feature Goal

Every feature should feel like an independent scene while still contributing to the complete Project Aurora journey.

---

End of Feature Registry.
