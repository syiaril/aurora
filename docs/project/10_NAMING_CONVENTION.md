# NAMING CONVENTION

This document defines the official naming conventions used throughout Project Aurora.

Purpose:

* Maintain consistent naming across the codebase.
* Improve readability.
* Help developers and AI agents understand file purposes immediately.
* Prevent naming conflicts as the project grows.

---

# Naming Philosophy

Project Aurora follows:

```text id="x7m2q9"
Clear Meaning

+

Predictable Pattern

+

Consistent Structure
```

Names should explain purpose, not implementation details.

---

# General Naming Rules

## 1. Use Descriptive Names

Good:

```ts id="k4p8m2"
IntroSequenceController

LoadingProgressIndicator
```

Avoid:

```ts id="m8q2x5"
Manager

Helper

Thing
```

---

# 2. Avoid Abbreviations

Preferred:

```text id="p7m3x8"
ExperienceProvider
```

Avoid:

```text id="q2k9m4"
ExpProvider
```

---

# 3. Use Domain-Based Naming

Names should describe their responsibility.

Example:

Good:

```text id="a5m8q2"
AudioManifest

HeroTimeline

IntroVariants
```

Avoid:

```text id="r8x3m1"
Data

Config

Manager
```

---

# File Naming Convention

---

# React Components

Format:

```text id="u8m4q7"
PascalCase.tsx
```

Examples:

```text id="v5x2m9"
HeroScene.tsx

IntroOverlay.tsx

LoadingScreen.tsx
```

---

# Hooks

Format:

```text id="p9m3x6"
use + PascalCase
```

Examples:

```text id="q4x8m1"
useExperience.ts

useLoading.ts

useScrollProgress.ts
```

---

# Providers

Format:

```text id="n6m2x8"
NameProvider.tsx
```

Examples:

```text id="h8q4m1"
ExperienceProvider.tsx

AudioProvider.tsx
```

---

# Context Hooks

Format:

```text id="k3m8x2"
use + ProviderNameWithoutProvider
```

Examples:

```ts id="z7q2m5"
useExperience()

useAudio()

useLoading()
```

---

# Types

Two accepted patterns.

---

## Pattern 1 — Feature Types

File:

```text id="y8m2q4"
types.ts
```

Example:

```ts id="h5x7m9"
export type IntroPhase = 
  | "welcome"
  | "story"
  | "finished";
```

---

## Pattern 2 — Global Types

Format:

```text id="r3m8q1"
domain.ts
```

Examples:

```text id="c7x2m5"
feature.ts

animation.ts

audio.ts
```

---

# Constants

Format:

```text id="m4q8x2"
camelCase.ts
```

Examples:

```text id="s7m2q9"
introTimeline.ts

heroContent.ts

audioManifest.ts
```

---

# Animation Files

Format:

```text id="q8m3x5"
featureNameVariants.ts
```

Examples:

```text id="p5x9m2"
introVariants.ts

heroVariants.ts
```

---

# Configuration Files

Format:

```text id="x2m7q8"
featureNameConfig.ts
```

Examples:

```text id="h4m9p1"
appConfig.ts

experienceConfig.ts
```

---

# Service Files

Format:

```text id="z6m2q4"
servicePurpose.ts
```

Examples:

```text id="n8x4m7"
assetLoader.ts

audioLoader.ts
```

---

# Utility Files

Format:

```text id="b3m7q9"
purpose.ts
```

Examples:

```text id="v9x2m5"
formatDate.ts

calculateProgress.ts
```

---

# Component Naming

---

# Scene Components

Used for major cinematic sections.

Format:

```text id="c8m4x2"
SectionNameScene
```

Examples:

```text id="r5q7m1"
HeroScene

IntroScene

EndingScene
```

---

# Container Components

Used for grouping logic.

Format:

```text id="w8m2q5"
SectionNameContainer
```

Example:

```text id="j4x7m9"
GalleryContainer
```

---

# UI Components

Format:

```text id="t2m8q6"
PurposeName
```

Examples:

```text id="k7x3m5"
Button

Modal

Card
```

---

# State Naming

---

# Boolean Values

Use:

```text id="m5q8x1"
is
has
can
should
```

Examples:

```ts id="u4m7x2"
isLoading

hasCompleted

canScroll
```

Avoid:

```ts id="q9m3x6"
loading

complete
```

---

# Event Handlers

Format:

```text id="p8x2m4"
handle + Action
```

Examples:

```ts id="y5m7q9"
handleClick()

handleComplete()

handleScroll()
```

---

# Callback Props

Format:

```text id="g2m8x5"
on + Action
```

Examples:

```ts id="s4x7m1"
onComplete

onChange

onClose
```

---

# Animation State Naming

Use descriptive state names.

Good:

```ts id="d8m2q5"
introPhase

loadingStatus

experiencePhase
```

Avoid:

```ts id="x5m9q3"
state

mode

value
```

---

# Folder Naming

Use:

```text id="m7q2x8"
lowercase
```

Examples:

```text
features/

components/

animations/
```

---

# Feature IDs

Feature IDs must be:

```text id="q3m8x6"
lowercase-kebab-case
```

Examples:

```text
loading

intro

hero

timeline
```

---

# Export Naming

Use named exports.

Preferred:

```ts id="h2m7x9"
export function HeroScene()
```

Avoid:

```ts id="n5q8m3"
export default anonymous component
```

---

# Naming Review Checklist

Before adding files:

* [ ] Name describes responsibility.
* [ ] Correct casing used.
* [ ] No unnecessary abbreviations.
* [ ] Matches existing patterns.
* [ ] Future developers can understand it.

---

# Final Naming Rule

A good name reduces the need for comments.

If a name requires explanation, rename it.

---

End of Naming Convention.
