# AI Budget Rules

This document defines how AI agents should minimize context usage, token consumption, and API costs while maintaining implementation quality for Project Aurora.

These rules apply to every AI session.

---

# Primary Objective

Optimize for:

1. Minimal context usage
2. Minimal token consumption
3. Maximum implementation quality
4. Maximum architectural consistency

The AI should never consume more context than necessary.

---

# Read the Minimum Required

Always read only the documents required for the current task.

Default reading order:

* `docs/ai/00_AI_COLLABORATION_RULES.md`
* `docs/development/PROJECT_STATE.md`
* Current section document

Read additional documentation only when the task requires it.

Avoid loading the entire documentation set into context.

---

# One Session, One Objective

Each AI session should focus on a single objective.

Examples:

* Implement one section
* Fix one bug
* Refactor one feature
* Review architecture
* Update documentation

Do not combine multiple objectives into a single session.

---

# One Chat, One Section

Prefer creating a new AI conversation when:

* Starting a new section
* Performing a large refactor
* Running a full architecture review

Continue the same conversation only for follow-up work directly related to the current objective.

---

# Use Documentation Instead of History

Do not rely on previous chat history.

Always use project documentation as the source of truth.

Project state should be recovered from:

* `PROJECT_STATE.md`
* Current section document
* Relevant architecture documents

This allows conversations to remain short and inexpensive.

---

# Prefer References Over Repetition

Do not repeat documentation already stored in the repository.

Instead, reference the appropriate document.

Example:

```text id="h1jlwm"
Read:

- docs/project/03_ARCHITECTURE.md
- docs/project/11_ANIMATION_GUIDE.md
```

instead of pasting their contents into every prompt.

---

# Read Documents Incrementally

Load documentation only when required.

Example:

Loading section:

* AI rules
* Project state
* Current section

Hero implementation:

* Design System
* Animation Guide

Database work:

* Database Schema
* Environment

Do not preload unrelated documentation.

---

# Generate an Implementation Plan First

For medium or large tasks:

1. Review the requested scope.
2. Create an implementation plan.
3. Wait for approval.
4. Implement only the approved plan.

Avoid generating implementation code before approval.

---

# Keep Prompts Focused

Every prompt should contain only:

* The objective
* The required documentation
* The expected output
* Relevant constraints

Avoid adding unnecessary project history or unrelated context.

---

# Avoid Full Project Reviews

Do not request a full repository analysis unless explicitly needed.

Prefer targeted reviews.

Examples:

* Review Intro feature
* Review ExperienceProvider
* Review Loading lifecycle

Avoid:

```text id="f9z1vf"
Analyze the entire project.
```

unless performing an architecture audit.

---

# Reuse Existing Context

Before asking the AI to create something new:

* Reuse existing components.
* Reuse existing hooks.
* Reuse existing providers.
* Reuse existing utilities.
* Reuse existing services.
* Reuse existing constants.
* Reuse existing types.

Avoid duplicate implementations.

---

# Keep Responses Concise

Responses should include only what is required.

Avoid:

* Long introductions
* Repeated explanations
* Unnecessary examples
* Rewriting documentation already stored in the project

---

# Debug Efficiently

When debugging:

Provide:

* Error message
* Relevant logs
* Affected files

Do not paste the entire project.

---

# Documentation Strategy

Documentation should reduce future token usage.

Instead of explaining previous work in prompts:

* Update the appropriate documentation.
* Let future sessions read the documentation.

Documentation is cheaper than repeated conversation history.

---

# Session Lifecycle

Recommended workflow:

```text id="h4l0ik"
New Chat
    │
    ▼
Read START_SESSION.md
    │
    ▼
Read PROJECT_STATE.md
    │
    ▼
Read Current Section
    │
    ▼
Implementation Plan (if required)
    │
    ▼
Implement
    │
    ▼
Verify
    │
    ▼
Update Documentation
    │
    ▼
End Session
```

---

# Cost Optimization Rules

Always:

* Read the smallest possible context.
* Work on one objective at a time.
* Use documentation instead of chat history.
* Start a new conversation for major milestones.
* Generate implementation plans before coding.
* Stop immediately after completing the approved scope.

Never:

* Read unnecessary files.
* Analyze the whole project without reason.
* Continue into another section automatically.
* Repeat documentation in prompts.
* Carry long conversations across multiple unrelated sections.

---

# Success Criteria

An AI session is considered budget-efficient when:

* Only the required documentation was read.
* The requested scope was completed.
* No unnecessary context was consumed.
* Documentation was updated for future sessions.
* The next AI session can resume work using documentation instead of chat history.
