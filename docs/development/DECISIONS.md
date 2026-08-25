# DECISIONS

This document records important technical and architectural decisions made during Project Aurora development.

Purpose:

* Preserve reasoning behind implementation choices.
* Prevent future AI agents from reversing intentional architecture.
* Maintain consistency across development sessions.

---

# Decision Format

Every decision should contain:

* Date
* Decision
* Context
* Reason
* Impact
* Status

---

# Architecture Decisions

---

# [2026-08-03] Feature-Based Architecture

## Decision

Project Aurora uses a feature-based folder architecture instead of grouping files by technical type.

Example:

```
features/
├── loading/
├── intro/
├── hero/
└── gallery/
```

---

## Context

The project contains many interactive cinematic sections with independent logic, animation, and assets.

A traditional structure:

```
components/
hooks/
utils/
animations/
```

would create unnecessary coupling as the project grows.

---

## Reason

Feature isolation provides:

* Better scalability.
* Easier AI navigation.
* Clear ownership per section.
* Reduced accidental modification.

---

## Impact

Each feature should contain:

```
feature/
├── components/
├── hooks/
├── constants/
├── animations/
├── types.ts
├── manifest.ts
└── index.ts
```

---

## Status

Accepted.

---

# [2026-08-03] ExperienceProvider as Global Lifecycle Controller

## Decision

The application lifecycle is controlled through:

```
loading
   ↓
intro
   ↓
experience
```

using `ExperienceProvider`.

---

## Context

Multiple cinematic stages require controlled transitions.

Examples:

* Loading screen.
* Intro animation.
* Hero reveal.
* Future sections.

---

## Reason

Without a central lifecycle:

* Components become dependent on each other.
* Sections manually trigger transitions.
* Animation timing becomes inconsistent.

---

## Impact

Features communicate through global experience state.

Example:

```
Loading
   |
   v
ExperienceProvider
   |
   v
Intro
   |
   v
Hero
```

Features should not directly import each other.

---

## Status

Accepted.

---

# [2026-08-03] LoadingProvider Single Source of Truth

## Decision

Loading state is owned only by `LoadingProvider`.

---

## Context

Previously:

```
LoadingProvider
        +
useLoading()
```

both contained loading state.

---

## Reason

Duplicated state caused:

* Desynchronization.
* Infinite waiting.
* Broken transitions.

---

## Impact

Current lifecycle:

```
idle
 ↓
loading
 ↓
completing
 ↓
ready
```

Only LoadingProvider controls this flow.

---

## Status

Accepted.

---

# [2026-08-03] Overlay-Based Cinematic Flow

## Decision

Loading and Intro are implemented as full-screen overlays.

---

## Context

The application requires cinematic sequencing.

---

## Reason

Overlay architecture allows:

* Smooth transitions.
* Independent animation.
* Route-independent experience flow.

---

## Impact

Rendering order:

```
Highest

LoadingOverlay
IntroScene
Experience Content

Lowest
```

---

## Status

Accepted.

---

# [2026-08-03] ExperienceGate for Content Protection

## Decision

Main application content is not mounted until:

```
phase === experience
```

---

## Context

Hero content previously existed behind overlays and caused visual flashing.

---

## Reason

Prevent:

* Premature rendering.
* Layout flashes.
* Unwanted animations starting early.

---

## Impact

Only ExperienceGate controls when the main website appears.

---

## Status

Accepted.

---

# [2026-08-03] Framer Motion as Animation Standard

## Decision

All cinematic animations use Framer Motion.

---

## Context

Project Aurora relies heavily on:

* Text reveals.
* Scene transitions.
* Motion effects.

---

## Reason

Provides:

* Declarative animation.
* React compatibility.
* Reduced motion support.

---

## Impact

Animations should:

* Prefer transform and opacity.
* Avoid layout-heavy animations.
* Respect accessibility settings.

---

## Status

Accepted.

---

# [2026-08-03] Documentation Driven Development

## Decision

Documentation is treated as part of the development system.

---

## Context

Project Aurora uses AI-assisted development.

---

## Reason

AI agents need stable references:

* Architecture.
* Rules.
* Decisions.
* Current state.

---

## Impact

Before major implementation:

1. Read documentation.
2. Confirm architecture.
3. Implement.
4. Report changes.

---

## Status

Accepted.

---

# Future Decisions

New architectural choices must be added here before implementation when they affect:

* Folder structure.
* State management.
* Dependencies.
* Animation strategy.
* Data flow.
* Performance approach.

---

End of Decisions.
