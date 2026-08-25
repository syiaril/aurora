# ARCHITECTURE DOCUMENT

This document defines the architectural structure and technical design principles of Project Aurora.

Purpose:

* Maintain scalable architecture.
* Guide AI agents during implementation.
* Prevent unnecessary coupling between systems.
* Ensure future sections can grow independently.

---

# Architecture Philosophy

Project Aurora follows:

```text
Feature-Based Architecture

+

Provider-Based State Management

+

Documentation-Driven Development
```

The architecture prioritizes:

* Maintainability.
* Scalability.
* Clear responsibility.
* Independent feature development.

---

# High-Level Architecture

```text
Application Layer

        |
        |

Global Providers

        |
        |

Feature Modules

        |
        |

Shared Components

        |
        |

External Services
```

---

# Application Structure

Recommended structure:

```text
src/

├── app/
│
├── components/
│
├── providers/
│
├── features/
│
├── constants/
│
├── hooks/
│
├── lib/
│
├── types/
│
└── utils/
```

---

# Layer Responsibilities

---

# 1. App Layer

Location:

```text
app/
```

Responsibility:

* Next.js routing.
* Layout composition.
* Server-side boundaries.
* Application entry.

Rules:

* Keep layouts lightweight.
* Avoid business logic.
* Avoid large client components.

---

# 2. Provider Layer

Location:

```text
providers/
```

Responsibility:

Manage global application states.

Current providers:

```text
providers/

├── ExperienceProvider
│
├── LoadingProvider
│
├── AnimationProvider
│
├── AudioProvider
│
└── SupabaseProvider
```

---

# Provider Rules

A provider should:

* Own one specific domain.
* Avoid unrelated state.
* Expose clean APIs.
* Avoid importing features directly.

---

# 3. Feature Layer

Location:

```text
features/
```

Responsibility:

Each experience section is an isolated module.

Example:

```text
features/

├── loading/
│
├── intro/
│
├── hero/
│
├── journey/
│
└── gallery/
```

---

# Feature Structure

Recommended:

```text
feature-name/

├── components/
│
├── hooks/
│
├── animations/
│
├── constants/
│
├── types.ts
│
├── manifest.ts
│
└── index.ts
```

---

# Feature Rules

Features should:

* Own their internal logic.
* Export public APIs only.
* Avoid direct dependency on other features.
* Communicate through providers.

---

# 4. Component Layer

Location:

```text
components/
```

Responsibility:

Reusable UI components.

Examples:

```text
components/

├── layout/
├── navigation/
├── ui/
└── effects/
```

---

# Component Rules

Components should be:

* Reusable.
* Small.
* Independent.
* Easy to test.

---

# 5. Constants Layer

Location:

```text
constants/
```

Responsibility:

Store application-wide configuration.

Examples:

```text
constants/

├── sections.ts
├── routes.ts
└── config.ts
```

---

# State Management Architecture

Project Aurora uses React Context.

Flow:

```text
Provider

↓

Hook

↓

Component

↓

UI
```

Example:

```text
ExperienceProvider

↓

useExperience()

↓

IntroScene

↓

Animation
```

---

# Experience Lifecycle Architecture

Global flow:

```text
loading

↓

intro

↓

experience
```

Controlled by:

```text
ExperienceProvider
```

---

# Loading Architecture

Flow:

```text
LoadingProvider

↓

loadingPipeline

↓

LoadingScreen

↓

ExperienceProvider
```

State:

```text
idle

↓

loading

↓

completing

↓

ready
```

---

# Animation Architecture

System:

```text
Framer Motion
```

Rules:

* Variants are centralized.
* Animations belong to features.
* Avoid inline complex animations.

Example:

```text
features/
└── intro/
    └── animations/
        └── introVariants.ts
```

---

# Data Flow Rules

Allowed:

```text
Component

↓

Feature Hook

↓

Provider

↓

Global State
```

Avoid:

```text
Component

↓

Direct manipulation of unrelated feature
```

---

# Dependency Rules

Allowed direction:

```text
app

↓

providers

↓

features

↓

components

↓

utils
```

Avoid circular dependency.

Example:

Bad:

```text
Hero
 ↓
Intro
 ↓
Hero
```

Good:

```text
Hero
 ↓
ExperienceProvider
 ↑
Intro
```

---

# Client / Server Strategy

## Server Components

Used for:

* Static rendering.
* Layout.
* Data fetching.

---

## Client Components

Used only for:

* Animation.
* Interaction.
* Browser APIs.
* State.

---

# Performance Architecture

Priorities:

1. Prevent unnecessary rendering.
2. Lazy load heavy features.
3. Optimize assets.
4. Keep client boundaries small.

---

# Documentation Architecture

Every major implementation should update:

```text
docs/

├── development/
├── sections/
├── assets/
└── ai/
```

---

# Architecture Decision Rule

Before adding a new system:

Ask:

1. Does this belong globally?
2. Does this belong to one feature?
3. Can it be reused?
4. Does it increase complexity unnecessarily?

---

# Final Architecture Goal

Project Aurora should remain:

* Modular.
* Understandable.
* Scalable.
* Performance-focused.
* Easy for humans and AI agents to continue.

---

End of Architecture Document.
