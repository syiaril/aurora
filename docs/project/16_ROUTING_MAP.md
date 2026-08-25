# ROUTING MAP

This document defines the official routing architecture and rendering hierarchy for Project Aurora.

Purpose:

* Document how the application is rendered.
* Define routing responsibilities.
* Clarify component hierarchy.
* Help AI Agents understand where features belong.
* Prevent routing and layout inconsistencies.

---

# Routing Philosophy

Project Aurora uses the **Next.js App Router**.

Routing should remain:

* Predictable
* Minimal
* Scalable
* Easy to maintain

The user should experience one seamless journey rather than navigating between many independent pages.

---

# Routing Architecture

```text id="m8x2q5"
Browser

↓

Next.js App Router

↓

Root Layout

↓

Global Providers

↓

Page

↓

Feature Registry

↓

Experience Sections

↓

Shared Components
```

---

# Application Hierarchy

```text id="v5m8x3"
app/

↓

layout.tsx

↓

Providers

↓

page.tsx

↓

Experience Container

↓

Feature Registry

↓

Sections

↓

Components
```

Each level has a single responsibility.

---

# Root Layout

File:

```text id="k7m3x8"
app/layout.tsx
```

Responsibilities:

* HTML structure
* Metadata
* Fonts
* Global styles
* Root Providers

Should NOT contain business logic.

---

# Global Providers

Location:

```text id="p4m8x1"
providers/
```

Typical order:

```text id="r8m2x6"
ThemeProvider

↓

SupabaseProvider

↓

ExperienceProvider

↓

LoadingProvider

↓

AnimationProvider

↓

AudioProvider
```

Providers should remain independent.

---

# Main Page

File:

```text id="a6m2x9"
app/page.tsx
```

Responsibilities:

* Render the main experience.
* Load feature registry.
* Coordinate the experience flow.

Avoid implementing feature logic directly in this file.

---

# Experience Container

Responsibilities:

* Assemble all experience sections.
* Respect the official state machine.
* Render sections in the correct order.

Example flow:

```text id="f3m7x5"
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

50 Reasons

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
```

---

# Feature Registry

Location:

```text id="x9m2q4"
features/
```

Responsibilities:

* Register available features.
* Expose feature entry points.
* Isolate feature implementation.

Each feature should expose a clean public API.

---

# Feature Rendering

Typical hierarchy:

```text id="n4m8x7"
Feature

↓

Scene

↓

Components

↓

Shared UI
```

Feature internals should never be accessed directly by unrelated features.

---

# Shared Components

Location:

```text id="b7m3x2"
components/
```

Responsibilities:

* Buttons
* Cards
* Modals
* Typography
* Layout helpers
* Shared UI

Shared components should remain generic.

---

# API Routes

Location:

```text id="h5m8x6"
app/api/
```

Responsibilities:

* Server-side endpoints
* AI integrations
* Webhooks
* External services

Client-side rendering should not contain server logic.

---

# Route Types

Project Aurora primarily uses:

```text id="q2m8x5"
/

Main Experience
```

Additional routes may include:

```text id="z8m3x1"
/admin

/api

/auth
```

Each additional route should have a clear purpose.

---

# Navigation Rules

The main experience should feel continuous.

Avoid unnecessary page navigation between experience sections.

Preferred navigation:

* Scroll progression
* Animated transitions
* State-based progression

Use separate routes only when functionality requires it.

---

# Rendering Flow

Typical rendering sequence:

```text id="g6m2x8"
Request

↓

Layout

↓

Providers

↓

Page

↓

Experience Container

↓

Feature

↓

Component

↓

Animation

↓

User Interaction
```

---

# AI Agent Routing Rules

Before modifying routing, AI must:

1. Identify the affected layer.
2. Preserve the rendering hierarchy.
3. Avoid moving feature logic into routing files.
4. Update documentation if routing changes.

AI must not:

* Bypass providers.
* Duplicate layouts.
* Introduce unnecessary routes.
* Mix routing logic with feature implementation.

---

# Routing Checklist

Before completion:

* [ ] Route responsibility is clear.
* [ ] Correct rendering hierarchy maintained.
* [ ] Providers remain independent.
* [ ] Feature boundaries respected.
* [ ] Routing documentation updated if necessary.

---

# Final Rule

Routing should organize the experience—not contain the experience.

Business logic belongs inside features, while routing is responsible only for delivering the correct experience to the user.

---

End of Routing Map.
