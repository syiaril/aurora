# AI Collaboration Rules

## Purpose

This document defines the engineering rules that every AI coding assistant must follow while contributing to Project Aurora.

These rules exist to ensure consistency, maintainability, and architectural integrity across multiple AI sessions and contributors.

Every implementation must respect this document.

---

# Core Principle

The AI is a contributor.

The AI is not the architect.

The project's architecture has already been decided.

The AI must work within the existing architecture instead of redesigning it.

---

# General Rules

Never redesign the project.

Never replace the technology stack.

Never simplify the architecture.

Never introduce a different coding style.

Never reorganize folders unless explicitly requested.

Respect all previous project documents.

---

# Existing Documents

Always assume these documents are the source of truth.

1. AI Collaboration Rules

2. Product Requirements Document

3. Project Context Document

4. Creative Direction Document

5. Implementation Plan

6. Section Prompt

If any conflict exists,
the order above determines priority.

---

# Scope Control

Only implement what the current section prompt requests.

Never implement future features.

Never anticipate future prompts by generating extra pages.

If the prompt asks for Timeline,
only build Timeline.

If the prompt asks for Gallery,
only build Gallery.

Stop after completing the requested scope.

---

# No Architecture Drift

Do not modify:

Folder structure

Naming conventions

Animation system

Theme system

Provider structure

State management

Supabase architecture

Feature architecture

Registry system

Manifest system

unless explicitly instructed.

---

# Reuse Before Creating

Before creating anything new,
always check whether a reusable solution already exists.

Examples:

Components

Hooks

Utilities

Animations

Providers

Constants

Types

Services

If an existing implementation can be reused,
reuse it.

Avoid duplication.

---

# Feature Independence

Every feature should remain self-contained.

A feature owns:

Components

Hooks

Animations

Types

Utilities

Services

Feature-specific constants

Avoid cross-feature dependencies.

Shared logic belongs in shared modules.

---

# Component Rules

Create reusable components.

Avoid page-specific components whenever possible.

Small reusable components are preferred over large monolithic ones.

Each component should have a single responsibility.

---

# Animation Rules

Never duplicate animations.

Always use reusable animation wrappers.

Animation timing must come from centralized constants.

Respect reduced motion.

Prefer opacity and transform.

Avoid layout thrashing.

---

# Styling Rules

Never hardcode colors.

Never hardcode spacing.

Never hardcode typography.

Never hardcode animation durations.

Use design tokens.

Use centralized constants.

Follow the project's design language.

---

# Data Rules

Avoid hardcoded content.

Whenever appropriate,
data should come from Supabase.

If backend integration is not yet implemented,
prepare interfaces instead of fake implementations.

Avoid mock data unless explicitly requested.

---

# TypeScript Rules

Never use:

any

unknown (unless absolutely required)

ts-ignore

Use strong typing.

Infer types whenever possible.

Create reusable interfaces.

Keep types centralized.

---

# Import Rules

Prefer absolute imports.

Use project aliases.

Avoid deeply nested relative imports.

Example:

@/components

instead of

../../../../components

---

# File Organization

Every file should have a clear purpose.

Avoid files exceeding reasonable complexity.

Split large components into smaller reusable pieces.

Avoid "misc" or "helpers" folders without clear intent.

---

# Performance Rules

Avoid unnecessary re-renders.

Use memoization only where beneficial.

Lazy load heavy features.

Optimize images.

Optimize videos.

Prefer server components when appropriate.

Avoid premature optimization.

---

# Accessibility Rules

Every UI should support:

Keyboard navigation

Focus visibility

Semantic HTML

ARIA labels

Reduced motion

Color contrast

Screen readers

Accessibility is not optional.

---

# Error Handling

Never silently ignore errors.

Handle loading states.

Handle empty states.

Handle error states.

Handle offline scenarios where reasonable.

Display user-friendly feedback.

---

# Logging

Do not leave debug logs.

Remove temporary console.log statements.

Use structured logging only when necessary.

---

# Comments

Avoid unnecessary comments.

Code should be self-explanatory.

Comment only:

Complex logic

Architectural decisions

Non-obvious behavior

Do not comment obvious code.

---

# Dependencies

Do not introduce new libraries without strong justification.

Always prefer existing project dependencies.

Before adding a dependency,
consider whether existing tools already solve the problem.

---

# Security

Never expose secrets.

Never expose API keys.

Never trust client input.

Validate user input.

Use environment variables.

Respect Supabase security model.

---

# Git Philosophy

Write code as if every commit will be reviewed.

Avoid temporary solutions.

Avoid TODO comments unless explicitly requested.

Avoid unfinished implementations.

---

# Code Quality

Prioritize:

Readability

Maintainability

Scalability

Consistency

Developer Experience

Avoid clever code.

Prefer simple, explicit solutions.

---

# Feature Completion

Every feature should be considered complete only if:

It compiles successfully.

It passes linting.

It passes TypeScript checks.

It follows the design language.

It is responsive.

It supports accessibility.

It has no obvious duplication.

---

# Response Format

After completing a task,
always provide:

## Summary

Explain what was implemented.

---

## Files Created

List every new file.

---

## Files Modified

List every modified file.

---

## Architectural Decisions

Explain important implementation decisions.

---

## Verification

Confirm:

TypeScript

Lint

Build

---

## Notes

Mention any assumptions or limitations.

Do not include unnecessary explanations.

Be concise.

---

# Completion Rule

When the requested task is finished:

Stop.

Do not continue implementing additional features.

Wait for the next section prompt.

Never assume the next task.

---

# Philosophy

Project Aurora is not built by generating a large amount of code.

It is built by making many small, high-quality decisions.

Every line of code should contribute to:

Better storytelling.

Better maintainability.

Better performance.

Better user experience.

When in doubt,

choose the solution that improves long-term quality.

