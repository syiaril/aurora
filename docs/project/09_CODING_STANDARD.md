# CODING STANDARD

This document defines the official coding standards for Project Aurora.

Purpose:

* Maintain consistent code quality.
* Make the codebase easier to understand.
* Help AI agents generate code that matches project conventions.
* Reduce technical debt.

---

# Coding Philosophy

Project Aurora follows:

```text id="7m3x8p"
Readable Code

+

Explicit Architecture

+

Maintainable Implementation
```

Code should prioritize clarity over cleverness.

---

# General Rules

## 1. Write Self-Documenting Code

Prefer:

```ts id="3q8v1n"
const isIntroCompleted = true;
```

Avoid:

```ts id="m7k2p4"
const x = true;
```

Names should explain intent.

---

# 2. Keep Functions Small

A function should have one responsibility.

Good:

```ts id="w9r2m5"
loadAssets()

updateProgress()

completeLoading()
```

Avoid:

```ts id="k4p8z1"
loadEverythingAndHandleAllStates()
```

---

# 3. Avoid Premature Abstraction

Do not create systems before they are needed.

Create abstractions when:

* Logic repeats.
* Responsibility is clear.
* Reuse is expected.

---

# TypeScript Standards

---

# Strict Typing

Always prefer explicit types.

Good:

```ts id="t8q3m6"
interface HeroConfig {
  title: string;
  duration: number;
}
```

Avoid:

```ts id="a2f9x7"
const config: any = {};
```

---

# Avoid Any

Forbidden:

```ts id="m3k8v1"
any
```

Use:

* unknown.
* Generic types.
* Proper interfaces.

---

# Type Naming

Interfaces:

```ts id="g7m2p8"
FeatureConfig
AnimationState
```

Types:

```ts id="x9q4n6"
type ExperiencePhase = ...
```

---

# Component Standards

---

# Component Naming

Use PascalCase.

Example:

```text id="p5x8m2"
HeroScene.tsx

IntroText.tsx
```

---

# Component Structure

Recommended:

```tsx id="n4v8q2"
'use client';

import ...

interface Props {
}

export function ComponentName({
}: Props) {

  return (
    <>
    </>
  );
}
```

---

# Props Rules

Always define props.

Good:

```tsx id="c7m3x9"
interface ButtonProps {
  label: string;
  onClick(): void;
}
```

Avoid:

```tsx id="q8p1m5"
function Button(props:any)
```

---

# Hooks Standards

---

# Hook Naming

Always:

```text id="m1x7q9"
useSomething()
```

Examples:

```ts id="v3k8p2"
useExperience()

useScrollProgress()
```

---

# Hook Responsibility

Hooks should handle:

* Logic.
* State.
* Browser interaction.

Avoid putting:

* Large UI.
* Complex markup.

---

# Provider Standards

---

# Provider Responsibility

A provider manages one domain.

Good:

```text id="6m8q2p"
AudioProvider

ExperienceProvider

LoadingProvider
```

---

Avoid:

```text id="9x3k7m"
EverythingProvider
```

---

# Provider Rules

Providers should:

* Expose hooks.
* Own related state.
* Remain independent.

Providers should not:

* Render UI.
* Import features.
* Contain animation code.

---

# Feature Standards

Each feature follows:

```text id="f2m8q1"
feature/

├── components/
├── hooks/
├── animations/
├── constants/
├── services/
├── types.ts
├── manifest.ts
└── index.ts
```

---

# Feature Export Rules

Use public exports.

Example:

```ts id="v8n2m4"
features/hero/index.ts
```

```ts
export * from "./components";
export * from "./manifest";
```

---

Avoid:

```ts
import Hero from "@/features/hero/components/internal/Hero";
```

---

# Import Standards

Preferred:

```ts id="d8m4q7"
import { HeroScene } from "@/features/hero";
```

Avoid:

```ts id="k2p9x5"
import { HeroScene } from "../../../features/hero/components/HeroScene";
```

---

# File Organization

One file should have one main responsibility.

Good:

```text id="u7m3x9"
HeroScene.tsx

heroVariants.ts

heroConfig.ts
```

Avoid:

```text id="p8q2m6"
HeroEverything.tsx
```

---

# Naming Convention

---

# Files

Components:

```text id="r5m8x2"
PascalCase.tsx
```

Hooks:

```text id="t2q7m9"
camelCase.ts
```

Utilities:

```text id="h6p3x8"
camelCase.ts
```

Constants:

```text id="z8m4q1"
camelCase.ts
```

---

# CSS / Styling Rules

Prefer:

* Component scoped styling.
* Design system values.
* Reusable classes.

Avoid:

* Random values.
* Duplicate styles.
* Inline styles for large systems.

---

# Animation Coding Rules

Use:

```text id="j4m8q2"
Framer Motion
```

Preferred:

```ts
variants
transition
motion components
```

---

Avoid:

```ts
setTimeout()
```

for animation synchronization when Framer Motion callbacks exist.

---

# Animation Naming

Example:

```ts
heroVariants.ts

introVariants.ts
```

---

# State Management Rules

Before creating state:

Ask:

1. Is this global?
2. Is this feature-specific?
3. Can derived state solve it?

---

Use:

Global:

```text id="g6m2x9"
Provider
```

Feature:

```text id="n8q4p1"
useState
useReducer
```

---

# Error Handling

Errors should:

* Be meaningful.
* Provide context.
* Avoid silent failures.

Example:

```ts
throw new Error(
  "AudioProvider: manifest is missing"
);
```

---

# Performance Rules

Avoid:

* Unnecessary rerenders.
* Heavy calculations inside render.
* Large client components.

Prefer:

* Memoization when needed.
* Lazy loading.
* Asset optimization.

---

# AI Agent Coding Rules

Before modifying code:

AI must:

1. Read related documentation.
2. Understand existing patterns.
3. Modify only necessary files.

---

AI must avoid:

* Rewriting unrelated systems.
* Creating duplicate solutions.
* Changing architecture without approval.

---

# Code Review Checklist

Before completing work:

* [ ] TypeScript passes.
* [ ] No unused imports.
* [ ] No unnecessary dependencies.
* [ ] Naming follows convention.
* [ ] Architecture rules respected.
* [ ] Performance considered.

---

# Final Coding Rule

The best code is not the shortest code.

The best code is code that remains understandable months later.

---

End of Coding Standard.
