# TECH DEBT

This document tracks technical debt, temporary solutions, architectural compromises, and future improvements required in Project Aurora.

Purpose:

* Prevent temporary solutions from being forgotten.
* Prioritize future improvements.
* Inform AI agents about intentional shortcuts.
* Maintain long-term code quality.

---

# Technical Debt Rules

Each technical debt entry should contain:

* ID
* Status
* Priority
* Category
* Description
* Impact
* Planned Solution

---

# Active Technical Debt

---

# TD-001 — Dummy Loading Pipeline Tasks

## Status

Open

## Priority

Low

## Category

Loading System

---

## Description

The loading system currently uses simulated tasks instead of real application preparation tasks.

Current examples:

```ts id="5mq6c8"
dummy_app_init
dummy_audio_prep
dummy_asset_prep
```

---

## Reason

The loading architecture was created before all real assets and systems existed.

---

## Impact

The loading progress does not represent:

* Actual image loading.
* Font preparation.
* Audio loading.
* API initialization.

---

## Planned Solution

Replace dummy tasks with real pipeline registrations:

```text
Loading Pipeline

├── Font preload
├── Image preload
├── Audio preload
├── Database initialization
└── Application preparation
```

---

# TD-002 — Audio System Uses Placeholder Manifest

## Status

Open

## Priority

Low

## Category

Audio Architecture

---

## Description

AudioProvider exists, but final audio asset mapping has not been completed.

---

## Current State

Supported:

* Global audio state.
* Audio playback handling.
* Missing asset fallback.

---

## Missing

* Final audio manifest.
* Sound effect mapping.
* Background music strategy.

---

## Impact

Console may display missing audio asset warnings during development.

---

## Planned Solution

Create:

```text
docs/assets/AUDIO_MANIFEST.md
```

and implement:

* Audio categories.
* Loading strategy.
* Asset ownership.

---

# TD-003 — Hero Section Architecture Not Finalized

## Status

Open

## Priority

Medium

## Category

Feature Architecture

---

## Description

Hero section has not been implemented.

Current architecture only prepares:

```text
features/

├── loading
├── intro
└── hero (planned)
```

---

## Impact

Some future decisions remain open:

* Hero animation strategy.
* Media handling.
* Interaction model.

---

## Planned Solution

During Section 05:

Finalize:

* Hero component structure.
* Animation flow.
* Asset requirements.
* Interaction system.

---

# TD-004 — Asset Management Strategy Pending

## Status

Open

## Priority

Medium

## Category

Performance

---

## Description

Final asset optimization workflow has not been established.

---

## Current State

Documentation exists:

```text
docs/assets/
```

but actual asset pipeline is pending.

---

## Future Improvements

Define:

* Image optimization.
* Compression rules.
* Naming conventions.
* Lazy loading strategy.
* CDN strategy.

---

# TD-005 — Automated Testing Not Implemented

## Status

Open

## Priority

Low

## Category

Quality Assurance

---

## Description

The project currently relies on:

* TypeScript checking.
* ESLint.
* Manual testing.

---

## Missing

* Unit tests.
* Component tests.
* Integration tests.

---

## Planned Solution

Introduce testing gradually after core sections stabilize.

---

# Resolved Technical Debt

---

# TD-R001 — Duplicate Loading State

## Status

Resolved

## Previous Problem

LoadingProvider and useLoading maintained separate states.

---

## Resolution

Moved all loading lifecycle ownership into LoadingProvider.

---

# TD-R002 — Premature Content Rendering

## Status

Resolved

## Previous Problem

Hero content rendered behind cinematic overlays.

---

## Resolution

Implemented:

```text
ExperienceGate
```

to control mounting.

---

# TD-R003 — Intro Transition Coupling

## Status

Resolved

## Previous Problem

Intro directly controlled experience transition.

---

## Resolution

Implemented:

```text
Intro
 ↓
ExperienceProvider
 ↓
Experience
```

with controlled exit animation.

---

# Priority Guidelines

## Critical

Issues blocking application execution.

## High

Issues affecting architecture or stability.

## Medium

Issues affecting scalability or maintainability.

## Low

Improvements that can wait.

---

End of Technical Debt.
