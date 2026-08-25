# END SESSION

This document defines the official procedure for ending an AI development session.

Purpose:

* Preserve project continuity.
* Minimize context loss between chat sessions.
* Reduce AI token and credit usage.
* Ensure the next session can continue immediately.

---

# Session Closing Philosophy

Every session should end with a complete development handoff.

The next AI Agent should understand:

* What was completed.
* What changed.
* Why it changed.
* What remains.
* What should happen next.

A new session should never require rediscovering previous work.

---

# End Session Checklist

Before ending a session, verify:

* [ ] Current task is complete.
* [ ] Documentation is updated.
* [ ] Important decisions are recorded.
* [ ] Project state reflects current progress.
* [ ] Remaining work is identified.
* [ ] Next priority is defined.

---

# Required Session Summary

Every session should produce a concise summary containing:

## 1. Session Goal

Example:

```text id="e8m2q5"
Complete Hero section.

Create AI documentation.

Optimize intro animation.
```

---

## 2. Completed Work

List all completed items.

Example:

```text id="x4m7q9"
- Hero animation completed.
- Intro transition optimized.
- Audio provider updated.
- Documentation revised.
```

---

## 3. Modified Files

Include every file that was changed.

Example:

```text id="w9m2x4"
docs/project/08_IMPLEMENTATION_PLAN.md

features/hero/HeroScene.tsx

providers/ExperienceProvider.tsx
```

---

## 4. Architectural Changes

If architecture changed, explain:

* What changed.
* Why it changed.
* Expected impact.

If no architectural changes occurred, explicitly state:

```text id="k7m3x8"
No architecture changes.
```

---

## 5. Verification Results

Always report:

```text id="v5m8x2"
TypeScript

ESLint

Build

Manual Testing
```

Example:

```text id="g2m7x9"
✅ npx tsc --noEmit

✅ npm run lint

✅ npm run build
```

If verification was not executed, clearly mention it.

---

## 6. Current Project Progress

Update the roadmap status.

```text id="n8m2x6"
✅ 00 Project Setup

✅ 01 Foundation

✅ 02 Loading

✅ 03 Intro

⏳ 04 Hero

⬜ 05 Timeline

⬜ 06 Gallery

⬜ 07 Memory Map

⬜ 08 Relationship Wrapped

⬜ 09 50 Reasons Why I Love You

⬜ 10 Mini Games

⬜ 11 Letters

⬜ 12 Voice Messages

⬜ 13 Video Memories

⬜ 14 AI Chat

⬜ 15 Time Capsule

⬜ 16 Secret Room

⬜ 17 Countdown

⬜ 18 Birthday

⬜ 19 Ending

⬜ 20 Admin CMS

⬜ 21 Optimization

⬜ 22 Deployment

⬜ 23 Analytics

⬜ 24 Security

⬜ 25 Accessibility
```

Legend:

* ✅ Completed
* ⏳ In Progress
* ⬜ Not Started

---

## 7. Known Issues

Document unresolved problems.

Example:

```text id="q4m8x1"
- Hero animation timing needs refinement.
- Mobile layout requires optimization.
```

If none:

```text id="t7m2x8"
No known issues.
```

---

## 8. Technical Debt

List any postponed improvements.

Example:

```text id="a5m8x3"
- Refactor animation variants.
- Optimize image loading strategy.
```

If none:

```text id="r9m3x5"
No technical debt introduced.
```

---

## 9. Recommended Next Task

Always define the next highest-priority task.

Example:

```text id="h6m2x4"
Start Section 05 — Timeline.
```

Only recommend one next task.

---

# Required Documentation Updates

Before ending a session, update when necessary:

```text id="u8m3x9"
docs/development/

PROJECT_STATE.md

DEVELOPMENT_LOG.md

CHANGELOG.md

DECISIONS.md

TECH_DEBT.md

KNOWN_ISSUES.md
```

Only update files affected by the current work.

---

# Handoff Rules

The session should leave enough information that another AI Agent can continue without asking:

* What were we doing?
* What changed?
* Which files matter?
* What should happen next?

The handoff should answer these automatically.

---

# AI Agent Responsibilities

Before ending a session, AI must:

1. Confirm completed work.
2. Highlight unfinished tasks.
3. Report any risks.
4. Avoid hiding unresolved issues.
5. Recommend the immediate next step.

---

# End Session Principles

A good session ending should provide:

* Clear progress.
* Clear documentation.
* Clear next action.

There should be no ambiguity for the next session.

---

# Final Rule

Every session should end in a state where development can resume immediately with minimal context and minimal AI credits.

---

End of End Session Guide.
