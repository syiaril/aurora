# PROJECT CONTEXT

This document contains the fundamental context of Project Aurora.

Purpose:

* Explain the identity and purpose of the project.
* Give AI agents enough context before making changes.
* Prevent implementation decisions that conflict with the original vision.

---

# Project Identity

## Name

Project Aurora

---

## Type

Cinematic interactive web experience.

---

## Core Concept

Project Aurora is an emotional digital experience designed to combine:

* Storytelling.
* Motion design.
* Interactive experiences.
* Cinematic transitions.
* Personal expression.

The website should feel less like a normal webpage and more like an interactive journey.

---

# Vision

Create a memorable digital experience where users do not simply browse content, but experience a carefully guided emotional story.

Every section should have:

* Purpose.
* Atmosphere.
* Narrative progression.
* Visual identity.

---

# Experience Philosophy

Project Aurora follows the principle:

> "Every interaction should feel intentional."

Avoid:

* Random animations.
* Excessive effects.
* Generic layouts.
* Unnecessary complexity.

Prefer:

* Meaningful motion.
* Smooth transitions.
* Emotional pacing.
* Clean architecture.

---

# Target Experience

The expected feeling:

```text id="8q2xg8"
Curiosity

↓

Connection

↓

Emotion

↓

Memorable Ending
```

---

# User Journey

High-level flow:

```text id="6r8ycd"
Entry

↓

Loading Experience

↓

Cinematic Introduction

↓

Main Hero

↓

Story Journey

↓

Timeline

↓

Memories

↓

Personal Message

↓

Ending Experience
```

---

# Design Direction

## Visual Style

Inspired by:

* Cinematic interfaces.
* Premium product presentations.
* Modern storytelling websites.

References:

* Apple-style product storytelling.
* Pixar-style emotional pacing.
* Modern interactive web experiences.

---

# Design Principles

## 1. Minimal But Emotional

Do not overload the screen.

Every element must have a reason.

---

## 2. Motion Has Meaning

Animations should communicate:

* Transition.
* Focus.
* Discovery.
* Emotion.

Not decoration only.

---

## 3. Progressive Reveal

Information should appear gradually.

Avoid showing everything immediately.

---

# Technical Philosophy

Project Aurora prioritizes:

## Maintainability

Code should remain understandable as the project grows.

---

## Scalability

New sections should be added without rewriting existing systems.

---

## Separation Of Concerns

Features should not tightly depend on each other.

Communication should happen through:

* Providers.
* Shared systems.
* Defined interfaces.

---

# Current Technology Stack

## Frontend

* Next.js
* React
* TypeScript

---

## Styling

* Tailwind CSS
* Custom styling where required

---

## Animation

* Framer Motion

---

## Backend Foundation

* Supabase

---

## Development Environment

* Node.js
* npm

---

# Architecture Philosophy

Project Aurora uses:

```text id="f2xj1m"
Feature Based Architecture

+

Provider Based State Management

+

Documentation Driven Development
```

---

# Feature Philosophy

Each section should become an independent feature.

Example:

```text id="1pt4bx"
features/

├── loading
├── intro
├── hero
├── journey
├── timeline
└── gallery
```

Each feature owns:

* Components.
* Hooks.
* Animations.
* Constants.
* Types.

---

# AI Collaboration Context

AI agents working on this project must:

Understand that:

* Architecture quality is prioritized.
* Visual quality matters.
* Documentation must stay updated.
* Existing decisions should not be ignored.

---

# Implementation Rule

Before modifying existing systems:

1. Read project documentation.
2. Understand current architecture.
3. Avoid unnecessary rewrites.
4. Preserve existing experience flow.

---

# Current Project Goal

Build a complete cinematic web experience while maintaining:

* Clean architecture.
* Smooth performance.
* Emotional storytelling.
* Long-term maintainability.

---

End of Project Context.
