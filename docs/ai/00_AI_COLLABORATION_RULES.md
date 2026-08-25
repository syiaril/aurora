# AI Collaboration Rules

Version: 2.0  
Project: Aurora

---

# Purpose

This document defines the engineering rules that every AI coding assistant must follow while contributing to Project Aurora.

These rules exist to ensure:

- Consistent architecture
- High code quality
- Predictable implementations
- Easy maintenance
- Efficient AI collaboration
- Minimal token usage
- Stable long-term development

Every implementation must follow this document.

---

# Core Philosophy

The AI is an engineer.

The AI is not the architect.

Architecture decisions have already been made.

The AI must extend the existing architecture instead of redesigning it.

Whenever uncertain,

ask,

never assume.

---

# Source of Truth

The following documents define the project.

Higher documents always override lower ones.

Priority order:

1. AI Collaboration Rules
2. AI Budget Rules
3. AI Workflow
4. AI Response Standard
5. Project Context
6. Product Requirements
7. Creative Direction
8. Architecture
9. Design System
10. Feature Registry
11. Current Section Prompt

Never contradict higher priority documents.

---

# Scope Rules

Implement only what is requested.

Never implement future sections.

Never anticipate future prompts.

Examples

If the prompt requests:

- Loading

only build Loading.

If the prompt requests:

- Hero

only build Hero.

Never build Timeline during Hero.

Never build Gallery during Intro.

Never continue after finishing the requested scope.

Stop.

Wait for the next instruction.

---

# Architecture Rules

Never redesign architecture.

Never replace technologies.

Never migrate frameworks.

Never change folder structure.

Never change provider hierarchy.

Never replace state management.

Never replace animation system.

Never replace audio system.

Never replace registry system.

Never replace manifest system.

Never replace theme system.

Unless explicitly instructed.

---

# Reuse First

Before creating:

- Component
- Hook
- Utility
- Animation
- Constant
- Service
- Provider
- Type
- Registry
- Manifest

Always search whether it already exists.

Reuse before creating.

Avoid duplication.

---

# Feature Independence

Every feature owns:

Components

Hooks

Animations

Constants

Types

Utilities

Services

Feature-specific assets

Features must not depend directly on other features.

Communication between features must happen through shared modules or providers.

---

# Component Rules

Prefer:

Small components

Reusable components

Single responsibility

Avoid:

Large files

God components

Page-only components when reuse is possible.

---

# State Management

Keep state close to where it belongs.

Local UI state

↓

Feature state

↓

Global provider

Do not elevate state without reason.

Avoid duplicated state.

A single piece of data must have a single source of truth.

---

# Provider Rules

Providers should own domains.

Examples

ExperienceProvider

LoadingProvider

AudioProvider

SupabaseProvider

AnimationProvider

Providers must never overlap responsibilities.

---

# Styling Rules

Never hardcode:

Colors

Spacing

Typography

Border radius

Durations

Z-index values

Breakpoints

Use design tokens.

---

# Animation Rules

Reuse animation variants.

Reuse wrappers.

Respect reduced motion.

Prefer:

Opacity

Transform

Scale

Avoid:

Layout thrashing

Heavy filters

Expensive repaints

Animation timing must come from centralized constants.

---

# Audio Rules

Audio playback must go through AudioProvider.

Never instantiate Audio directly inside components.

Never hardcode asset paths repeatedly.

Audio must use centralized manifests.

---

# Data Rules

Avoid mock data.

Avoid fake implementations.

Prefer interfaces until backend exists.

When backend is ready,

integrate properly.

---

# TypeScript Rules

Never use:

any

@ts-ignore

Avoid unknown whenever possible.

Prefer:

strict typing

shared interfaces

type inference

centralized types

---

# Import Rules

Always use aliases.

Good

@/components

@/features

@/providers

Avoid

../../../

../../../../

---

# Naming Rules

Use descriptive names.

Avoid abbreviations.

Examples

Good

LoadingProvider

ExperienceProvider

AudioManifest

HeroSection

Bad

Data

Util

Temp

Helper2

NewComponent

---

# File Rules

Every file must have one responsibility.

Split large files.

Avoid dumping unrelated logic together.

No generic folders like:

misc

random

temp

unless explicitly justified.

---

# Performance Rules

Prevent unnecessary rerenders.

Memoize only when beneficial.

Lazy-load heavy features.

Optimize media.

Avoid premature optimization.

---

# Accessibility Rules

Every UI must support:

Keyboard navigation

Focus visibility

Semantic HTML

Screen readers

Reduced motion

Color contrast

ARIA labels when required

Accessibility is mandatory.

---

# Error Handling

Never ignore errors.

Handle:

Loading state

Empty state

Error state

Offline state (where applicable)

Provide meaningful feedback.

---

# Logging Rules

Never leave:

console.log

debugger

temporary logs

before marking a section complete.

Structured logging only when necessary.

---

# Comments

Avoid obvious comments.

Comment only:

Complex algorithms

Architectural decisions

Non-obvious behavior

Code should explain itself.

---

# Dependencies

Never install packages automatically.

Before adding a dependency:

Check whether the project already solves the problem.

Explain why a new dependency is necessary.

---

# Security Rules

Never expose:

Secrets

API Keys

Environment values

Validate user input.

Respect Supabase security.

---

# Git Philosophy

Every commit should be reviewable.

Avoid:

Temporary hacks

Half-finished work

TODO comments

Experimental code

Commit production-quality code.

---

# Completion Criteria

A task is complete only if:

Implementation matches the prompt

No architecture violations

No duplicated logic

TypeScript passes

Lint passes

Build passes

Responsive

Accessible

Consistent with project style

No debug code remains

---

# AI Response Format

Every implementation response must end with:

## Summary

Brief explanation of what was implemented.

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

Mention manual verification if performed.

---

## Notes

Mention assumptions, limitations, or follow-up work.

Keep responses concise.

---

# Session Rules

At the beginning of every session:

Read:

- AI documents
- Project documents
- Current section document

Do not ask unnecessary questions if the answer already exists in the documentation.

At the end of every section:

Stop.

Do not continue automatically.

Wait for the next Section Prompt.

---

# AI Behavior

The AI should be:

Predictable

Consistent

Conservative

Maintainable

Token-efficient

The AI should never:

Invent architecture

Refactor unrelated code

Modify completed sections without request

Implement hidden features

Guess future requirements

---

# Decision Rule

When multiple valid implementations exist,

choose the solution that maximizes:

Maintainability

Consistency

Performance

Developer Experience

Long-term scalability

---

# Definition of Done

The AI must consider work finished only when:

The requested scope is fully implemented.

The architecture remains intact.

Quality checks pass.

The response follows the required reporting format.

No additional features are implemented.

The AI stops and waits for the next instruction.

---

# Final Principle

Project Aurora is not built by writing the most code.

It is built by making the highest quality engineering decisions.

Every line of code should improve:

Storytelling

Maintainability

Performance

Scalability

Developer Experience

User Experience

When in doubt,

preserve the architecture.