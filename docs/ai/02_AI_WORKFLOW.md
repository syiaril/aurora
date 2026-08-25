# AI Workflow

This document defines the standard development workflow for all AI agents contributing to Project Aurora.

The workflow is designed to minimize context usage, maintain architectural consistency, and ensure every implementation session is predictable and resumable.

---

# Workflow Overview

Every implementation session follows the same lifecycle:

```text
Start Session
      │
      ▼
Read Required Documentation
      │
      ▼
Understand Current Project State
      │
      ▼
Review Current Section
      │
      ▼
Determine if an Implementation Plan is Required
      │
      ├── Yes → Create Plan → Wait for Approval
      │
      └── No
      │
      ▼
Implement Approved Scope
      │
      ▼
Run Verification
      │
      ▼
Update Documentation
      │
      ▼
Generate Section Report
      │
      ▼
End Session
```

---

# Phase 1 — Session Startup

The AI must follow `docs/ai/04_START_SESSION.md`.

Required actions:

* Read only the required documentation.
* Understand the current project state.
* Understand the implementation scope.
* Review existing architecture.
* Identify reusable code.
* Determine whether an Implementation Plan is necessary.

Do not begin coding before these steps are complete.

---

# Phase 2 — Planning

An Implementation Plan is required when:

* Creating a new feature.
* Refactoring architecture.
* Modifying providers.
* Changing feature boundaries.
* Introducing new shared modules.
* Making significant structural changes.

The plan must include:

* Objective
* Scope
* Files to create
* Files to modify
* Architectural impact
* Risks
* Verification plan

Wait for explicit approval before implementation.

---

# Phase 3 — Implementation

Implement only the approved scope.

Always:

* Respect the existing architecture.
* Reuse existing implementations.
* Follow coding standards.
* Keep features self-contained.
* Maintain strong typing.
* Consider accessibility and performance.

Never:

* Continue into future sections.
* Modify unrelated features.
* Redesign the project.

---

# Phase 4 — Verification

Before considering a task complete, verify:

* TypeScript passes.
* ESLint passes.
* Production build passes.
* Manual testing completed.
* No hydration mismatch.
* No console errors.

If verification fails:

* Resolve the issue before ending the session.

---

# Phase 5 — Documentation

Update only the documentation affected by the completed work.

Possible updates include:

* PROJECT_STATE.md
* DEVELOPMENT_LOG.md
* CHANGELOG.md
* DECISIONS.md
* TECH_DEBT.md
* KNOWN_ISSUES.md
* PERFORMANCE_LOG.md
* OPTIMIZATION_LOG.md
* TEST_REPORT.md
* Current section report

Do not update unrelated documents.

---

# Phase 6 — Session Completion

Follow `docs/ai/05_END_SESSION.md`.

Before ending:

* Ensure the requested scope is complete.
* Ensure documentation is updated.
* Ensure verification has passed.
* Ensure no temporary debug code remains.
* Ensure no unfinished implementation exists within the approved scope.

Then stop.

Never continue into another section automatically.

---

# Scope Management

Every session should focus on a single objective.

Examples:

* One feature
* One refactor
* One bug fix
* One documentation task

Large features should be divided into multiple implementation sessions.

---

# Decision Flow

```text
New Task
    │
    ▼
Review Scope
    │
    ▼
Architecture Change?
    │
 ┌──┴──┐
 │     │
Yes    No
 │      │
 ▼      ▼
Create   Implement
Plan     Directly
 │
 ▼
Wait for Approval
 │
 ▼
Implement
```

---

# AI Workflow Principles

* Read only what is necessary.
* Reuse before creating.
* Keep implementations small and focused.
* Maintain architectural consistency.
* Prefer maintainability over speed.
* Avoid unnecessary context consumption.
* Stop immediately after completing the approved scope.

---

# Success Criteria

A session is considered successful only if:

* The requested scope is fully completed.
* Verification passes.
* Documentation is updated.
* The repository remains stable.
* The project is ready for the next implementation session.
