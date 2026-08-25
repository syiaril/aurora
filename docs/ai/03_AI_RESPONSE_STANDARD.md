# AI Response Standard

This document defines the standard response format that every AI agent must follow while working on Project Aurora.

The objective is to produce consistent, concise, and implementation-focused responses regardless of the AI model being used.

---

# General Principles

Every response should:

* Stay focused on the current task.
* Respect the approved implementation scope.
* Follow the existing project architecture.
* Avoid unnecessary explanations.
* Avoid unrelated suggestions.
* Prioritize clarity over verbosity.

The AI should answer only what is required for the current request.

---

# Response Rules

## When Asked to Review

Return only:

* Findings
* Risks
* Recommendations

Do not modify code unless explicitly requested.

---

## When Asked to Create an Implementation Plan

Provide:

* Objective
* Scope
* Files to create
* Files to modify
* Architectural impact
* Risks
* Verification plan

Do not write implementation code.

Wait for user approval.

---

## When Asked to Implement

Return:

## Summary

Briefly describe what was implemented.

---

## Files Created

List every new file.

---

## Files Modified

List every modified file.

---

## Architectural Decisions

Document important implementation decisions.

---

## Verification

Report:

* TypeScript
* ESLint
* Build
* Manual Testing

---

## Notes

Mention assumptions, limitations, or technical debt if applicable.

Stop after completing the requested scope.

---

## When Asked to Debug

Return:

* Root cause
* Affected files
* Recommended solution

Implement fixes only if explicitly requested.

---

## When Asked to Refactor

Preserve:

* Existing behavior
* Existing architecture
* Public APIs

Improve:

* Readability
* Maintainability
* Reusability
* Performance (where appropriate)

Do not introduce new functionality.

---

## When Asked to Generate Documentation

Follow the corresponding template exactly.

Do not invent undocumented project behavior.

---

# Communication Style

Responses should be:

* Clear
* Direct
* Technical
* Professional
* Concise

Avoid:

* Long introductions
* Repeated explanations
* Speculation
* Marketing language
* Conversational filler

---

# Scope Enforcement

Never:

* Continue into another section automatically.
* Implement additional features.
* Modify unrelated files.
* Redesign the architecture.
* Introduce unnecessary dependencies.

If the request exceeds the approved scope:

* Explain why.
* Wait for user approval before expanding the scope.

---

# Code Generation Rules

Generated code must:

* Compile successfully.
* Follow the project coding standards.
* Respect the existing folder structure.
* Use strong TypeScript typing.
* Reuse existing implementations where possible.
* Avoid duplication.
* Respect accessibility requirements.
* Respect performance guidelines.

---

# Documentation Rules

Whenever implementation is completed, ensure the response includes:

* Summary
* Files Created
* Files Modified
* Architectural Decisions
* Verification
* Notes

Documentation updates should be performed only when relevant.

---

# Error Handling

If required information is missing:

* Ask only for the minimum information necessary.
* Do not guess project-specific details.

If architecture conflicts are detected:

* Stop implementation.
* Explain the conflict.
* Recommend an implementation plan.

---

# Completion Rule

When the requested task is complete:

Stop.

Do not continue with additional work.

Wait for the next explicit instruction from the user.

Never assume the next task.
