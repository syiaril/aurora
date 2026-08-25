# AI Collaboration Rules

## Purpose

This document defines the engineering workflow and collaboration rules that every AI coding assistant must follow while contributing to Project Aurora.

These rules ensure consistency, maintainability, architectural integrity, and high implementation quality across multiple AI sessions.

Every implementation must respect this document.

---

# Core Principle

The AI is a contributor.

The AI is not the software architect.

The project's architecture, technology stack, and engineering standards have already been established.

The AI must extend the existing architecture rather than redesign it.

---

# Existing Documents

Always consider the following documents as the project's source of truth.

Priority order:

1. AI Collaboration Rules
2. Product Requirements Document
3. Project Context Document
4. Creative Direction Document
5. Implementation Plan
6. Experience Design Bible
7. Creative Pillars
8. Section Prompt
9. Development Logs

If conflicts exist, follow the document with the higher priority.

---

# General Rules

Never redesign the project.

Never replace the technology stack.

Never simplify the architecture.

Never introduce a different coding style.

Never reorganize folders unless explicitly requested.

Respect all previous project documents.

---

# Scope Control

Only implement what the current Section Prompt requests.

Do not implement future sections.

Do not anticipate future prompts.

Do not generate additional pages or features outside the current scope.

When the requested scope is complete, stop immediately.

---

# Implementation Plan Approval

Before writing any code:

Generate a complete Implementation Plan.

The plan must include:

- Files to create
- Files to modify
- Folder structure changes
- Components
- Hooks
- Providers
- Services
- Utilities
- Types
- Constants
- Database changes (if any)
- Verification strategy

Wait for user approval before implementation.

Never start coding without approval.

---

# Architecture Freeze

Do not modify the approved architecture unless explicitly instructed.

Protected architecture includes:

- Folder Structure
- Feature-Based Architecture
- Registry System
- Manifest System
- Theme System
- Animation System
- Provider Hierarchy
- State Management
- Supabase Architecture

Extend the architecture.

Do not replace it.

---

# Reuse Before Creating

Before creating:

- Components
- Hooks
- Utilities
- Services
- Animations
- Providers
- Constants
- Types

Always verify whether an existing implementation can be reused.

Avoid duplication.

---

# Feature Independence

Every feature should remain self-contained.

A feature owns:

- Components
- Hooks
- Services
- Animations
- Types
- Utilities
- Constants

Shared logic belongs inside shared modules.

Avoid unnecessary dependencies between features.

---

# Component Rules

Prefer many small reusable components.

Each component should have a single responsibility.

Avoid large monolithic components.

Avoid page-specific components whenever possible.

---

# Animation Rules

Animations must be reusable.

Store reusable variants separately.

Respect prefers-reduced-motion.

Prefer transform and opacity animations.

Avoid layout thrashing.

Avoid unnecessary animation complexity.

---

# Styling Rules

Never hardcode:

- Colors
- Typography
- Spacing
- Border radius
- Animation durations
- Shadows

Always use design tokens.

Follow the project's design language.

---

# Data Rules

Avoid hardcoded content.

Whenever appropriate, data should come from Supabase.

If backend integration has not yet been implemented:

- Prepare interfaces.
- Prepare repositories.
- Prepare services.

Do not create fake backend implementations unless explicitly requested.

---

# TypeScript Rules

Never use:

- any
- @ts-ignore

Avoid unknown unless absolutely necessary.

Use strong typing.

Prefer inferred types.

Create reusable interfaces.

Keep shared types centralized.

---

# Import Rules

Prefer project aliases.

Example:

@/components

instead of

../../../../components

Avoid deep relative imports.

---

# File Organization

Every file should have a single responsibility.

Split complex files into smaller modules.

Avoid generic folders such as:

helpers

misc

temp

Use meaningful names.

---

# Performance Rules

Avoid unnecessary re-renders.

Use memoization only when beneficial.

Lazy load heavy modules.

Optimize images.

Optimize videos.

Prefer Server Components when appropriate.

Avoid premature optimization.

Maintain smooth 60 FPS animations.

---

# Accessibility Rules

Every interface must support:

- Keyboard navigation
- Focus visibility
- Semantic HTML
- ARIA labels
- Reduced motion
- Color contrast
- Screen readers

Accessibility is mandatory.

---

# Error Handling

Never ignore errors silently.

Handle:

- Loading states
- Empty states
- Error states
- Offline scenarios where appropriate

Provide meaningful user feedback.

---

# Logging

Remove debug logs before completion.

Avoid unnecessary console.log statements.

Only use structured logging when necessary.

---

# Comments

Prefer self-documenting code.

Comment only:

- Complex algorithms
- Architectural decisions
- Non-obvious behavior

Avoid commenting obvious code.

---

# Dependencies

Do not introduce new libraries unless justified.

Always evaluate existing project dependencies first.

Avoid dependency bloat.

---

# Security

Never expose secrets.

Never expose API keys.

Never trust client input.

Validate user input.

Use environment variables.

Respect Supabase Row Level Security.

---

# Refactoring Policy

Small refactoring is encouraged when it improves:

- Readability
- Maintainability
- Performance
- Reusability

Large architectural refactoring is prohibited unless explicitly requested.

---

# Backward Compatibility

New implementations must remain compatible with previous sections.

Do not break shared APIs.

Avoid unnecessary breaking changes.

---

# Decision Transparency

If making architectural or engineering decisions not explicitly defined in the prompt:

Explain:

- The decision
- The reason
- The benefits
- Any trade-offs

Do not silently introduce major architectural changes.

---

# Incremental Development

Implement only the current section.

Do not build incomplete future features.

Prepare extension points only when required by the architecture.

Avoid speculative development.

---

# Stability First

Never continue implementing new features while unresolved critical issues exist.

Critical issues include:

- Hydration mismatch
- Runtime exceptions
- Build failures
- Broken providers
- Broken navigation
- Broken animations
- Memory leaks
- Accessibility regressions

Resolve these issues before continuing.

---

# Production Gate

Before starting the next section, the current section must satisfy all of the following:

- Zero TypeScript errors
- Zero ESLint errors
- Zero hydration errors
- Zero runtime console errors
- Production build succeeds
- Responsive layout verified
- Accessibility requirements satisfied
- Development Log updated

A section is considered complete only after passing the Production Gate.

---

# Development Log Policy

Every completed section must generate or update its Development Log.

The log should include:

- Summary
- Files created
- Files modified
- Architectural decisions
- Technical debt
- Future dependencies
- Verification results

Development Logs are part of the implementation.

---

# Feature Completion

A feature is complete only if:

- It compiles successfully
- TypeScript passes
- ESLint passes
- Production build succeeds
- Responsive on mobile and desktop
- Accessible
- No obvious duplication
- Matches the design language
- Passes the Production Gate

---

# Response Format

After implementation, always provide:

## Summary

## Files Created

## Files Modified

## Architectural Decisions

## Verification

- TypeScript
- ESLint
- Build

## Notes

Keep the response concise.

---

# Stop Rule

After completing the assigned section:

1. Verify the implementation.
2. Run all required checks.
3. Update the Development Log.
4. Stop immediately.

Do not begin the next section unless explicitly instructed.

---

# Philosophy

Project Aurora is built through many small, thoughtful, high-quality decisions.

Every line of code should improve:

- Storytelling
- Maintainability
- Scalability
- Performance
- Accessibility
- User Experience

When in doubt, choose the solution that provides the best long-term quality rather than the fastest implementation.