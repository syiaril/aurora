# DEPENDENCY RULES

This document defines the dependency management rules for Project Aurora.

Purpose:

* Prevent circular dependencies.
* Maintain clean architecture.
* Ensure features remain independent.
* Help AI agents make safe implementation decisions.

---

# Dependency Philosophy

Project Aurora follows:

```text id="q7k8z1"
Clear Direction

+

Minimal Coupling

+

Feature Independence
```

Every dependency must have a clear reason.

Adding a dependency without architectural purpose is discouraged.

---

# Dependency Direction

The official dependency flow:

```text id="5m9x3p"
Application Layer

        ↓

Providers

        ↓

Features

        ↓

Shared Components

        ↓

Utilities / Libraries
```

Dependencies should generally move downward.

---

# Layer Rules

---

# 1. App Layer

Location:

```text id="1p9m4x"
app/
```

## Allowed Imports

Can import:

```text
providers/

components/

features/
```

---

## Restrictions

App should not:

* Contain business logic.
* Manage feature state.
* Import internal feature files deeply.

Example:

Allowed:

```ts
import { IntroScene } from "@/features/intro";
```

Forbidden:

```ts
import IntroAnimation from "@/features/intro/animations/internalAnimation";
```

---

# 2. Provider Layer

Location:

```text id="m3q8v0"
providers/
```

## Purpose

Manage global state and application systems.

---

## Allowed Imports

Can import:

```text
lib/

utils/

types/
```

---

## Restrictions

Providers must NOT import:

```text
features/
components/
```

Reason:

Prevents global state from becoming coupled to UI implementation.

---

# Example

Bad:

```text
ExperienceProvider

↓

IntroScene
```

Good:

```text
IntroScene

↓

useExperience()

↓

ExperienceProvider
```

---

# 3. Feature Layer

Location:

```text id="x8k1q6"
features/
```

## Purpose

Own independent experience sections.

---

## Allowed Imports

Features may import:

```text
providers/

components/

hooks/

lib/

utils/

types/
```

---

## Restrictions

Features must NOT import other features directly.

---

# Forbidden Example

```text id="n5z9w2"
features/hero

↓

features/intro
```

---

# Correct Pattern

Use:

```text id="h4v8r1"
Hero

↓

ExperienceProvider

↑

Intro
```

---

# 4. Component Layer

Location:

```text id="u9f3m7"
components/
```

## Purpose

Reusable UI.

---

## Allowed Imports

Can import:

```text
hooks/

utils/

types/

lib/
```

---

## Restrictions

Components should not know about:

```text
specific features
```

---

# Example

Bad:

```tsx
components/Button.tsx

↓

features/memories/data
```

Good:

```tsx
components/Button.tsx

↓

props
```

---

# 5. Utility Layer

Locations:

```text id="w3s7k2"
utils/

lib/

hooks/
```

---

## Rules

Utilities must:

* Be reusable.
* Avoid UI dependency.
* Avoid feature-specific logic.

---

# Circular Dependency Prevention

Forbidden:

```text id="d9f2p8"
A

↓

B

↓

A
```

---

Examples:

Bad:

```text id="z8x4c1"
Hero

↓

Gallery

↓

Hero
```

---

Good:

```text id="k2m7v9"
Shared System

↑       ↑

Hero   Gallery
```

---

# Feature Communication Rules

Features communicate using:

## 1. Global Providers

Example:

```text id="m7x2d5"
ExperienceProvider
```

Used for:

* Application phases.
* Global state.
* System events.

---

## 2. Shared Components

Example:

```text id="r6c8x0"
components/ui
```

Used for:

* Common interface elements.

---

## 3. Event Systems

Optional for complex interactions.

Example:

```text id="q4y8s2"
Event Bus

↓

Feature Events
```

Only use when providers are insufficient.

---

# External Dependencies

Before adding a package:

Check:

1. Is native implementation enough?
2. Does the package solve a real problem?
3. Is the package maintained?
4. Does it increase bundle size significantly?

---

# Dependency Installation Rule

New dependencies require:

Document:

```text
docs/development/DECISIONS.md
```

Include:

* Package name.
* Purpose.
* Reason.
* Alternatives considered.

---

# Client / Server Dependency Rules

## Server Components

Should prioritize:

* Data.
* Rendering.
* Performance.

Avoid:

* Browser APIs.
* Animation logic.

---

## Client Components

Used for:

* Interaction.
* Animation.
* State.
* Browser APIs.

---

# Import Style

Preferred:

```ts
import { Component } from "@/features/example";
```

Avoid:

```ts
import Component from "../../../features/example/components/Component";
```

---

# Dependency Review Checklist

Before merging changes:

* [ ] No circular dependencies.
* [ ] Feature boundaries preserved.
* [ ] Providers remain independent.
* [ ] Shared components remain generic.
* [ ] No unnecessary packages added.
* [ ] Import paths remain clean.

---

# Final Rule

Dependencies should make the architecture stronger, not create hidden connections.

A dependency is accepted only when it improves:

* Clarity.
* Maintainability.
* Scalability.

---

End of Dependency Rules.
