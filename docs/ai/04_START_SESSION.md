# START SESSION

This document defines the official procedure for starting an AI development session.

Purpose:

* Allow any AI Agent to immediately understand the project.
* Minimize repeated explanations.
* Reduce AI token and credit usage.
* Ensure development continues from the correct state.

---

# Session Start Philosophy

Every new session should begin by understanding the current project before making changes.

AI should spend more time implementing than rediscovering project context.

Documentation is the primary source of truth.

---

# Session Initialization Order

Before answering any implementation request, AI should review information in the following order.

```text id="m8q2x5"
1. docs/README.md

↓

2. docs/development/PROJECT_STATE.md

↓

3. Relevant file inside docs/project/

↓

4. Relevant file inside docs/sections/

↓

5. Related development logs (if necessary)
```

Only read documents that are relevant to the requested task.

---

# Required Understanding

Before implementation, AI should understand:

* Current development phase.
* Current section.
* Existing architecture.
* Current project state.
* Related dependencies.
* Existing providers.
* Existing feature structure.
* Previous important decisions.

---

# Current Development Roadmap

Project Aurora is developed in the following order.

---

## Phase 1 — Foundation

```text id="f2m8x4"
00 Project Setup

01 Foundation
```

---

## Phase 2 — First Impression

```text id="k7m3x9"
02 Loading

03 Intro

04 Hero
```

---

## Phase 3 — The Story

```text id="h9m2x6"
05 Timeline

06 Gallery

07 Memory Map

08 Relationship Wrapped

09 50 Reasons Why I Love You
```

---

## Phase 4 — Interactive Experience

```text id="p5m8x2"
10 Mini Games

11 Letters

12 Voice Messages

13 Video Memories

14 AI Chat
```

---

## Phase 5 — Emotional Finale

```text id="x4m7q8"
15 Time Capsule

16 Secret Room

17 Countdown

18 Birthday

19 Ending
```

---

## Phase 6 — Content Management

```text id="r8m2x5"
20 Admin CMS
```

---

## Phase 7 — Production Ready

```text id="c6m3x9"
21 Optimization

22 Deployment

23 Analytics

24 Security

25 Accessibility
```

---

# Session Checklist

Before starting development, verify:

* [ ] Current section identified.
* [ ] Architecture reviewed.
* [ ] Related documentation read.
* [ ] Existing implementation understood.
* [ ] No duplicate systems planned.
* [ ] Scope of requested work is clear.

---

# AI Responsibilities

Before writing code, AI must:

1. Understand the user's request.
2. Review only relevant documentation.
3. Preserve the current architecture.
4. Reuse existing systems.
5. Avoid unnecessary refactoring.
6. Explain architectural impact when modifying core systems.

---

# Scope Control

AI should work only within the requested scope.

Allowed:

* Implement requested feature.
* Fix requested bug.
* Improve requested documentation.

Not allowed without explicit approval:

* Major refactoring.
* Framework migration.
* Architecture redesign.
* Folder restructuring.
* Dependency replacement.

---

# Documentation Priority

When documents overlap, use this order:

```text id="w5m8x3"
README

↓

Project Documents

↓

Section Documents

↓

Development Documents

↓

Asset Manifests
```

Higher-priority documentation overrides lower-priority guidance.

---

# AI Reading Strategy

To reduce token usage:

Always read:

* README
* PROJECT_STATE

Then read only documents directly related to the current task.

Avoid loading the entire documentation set unless specifically requested.

---

# Handling Missing Information

If required information is missing:

1. Check related documentation.
2. Infer only from documented architecture.
3. Ask the user if a critical decision cannot be made safely.

Never invent undocumented architecture.

---

# Success Criteria

A successful session start means AI understands:

* Where the project currently is.
* What is being built.
* Which files are relevant.
* Which systems already exist.
* What the user expects next.

Only after this understanding should implementation begin.

---

# Final Rule

Understand first.

Implement second.

Maintain consistency throughout the project.

---

End of Start Session Guide.
