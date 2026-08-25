# AI Prompt Library

This document contains reusable prompts for working on Project Aurora. Every prompt is designed to minimize AI context usage while maintaining implementation quality.

---

# 1. Start New Session

```text
Read the required project documentation listed in START_SESSION.md.

Follow AI Collaboration Rules.

Do not redesign the architecture.

Do not implement future sections.

Wait for the current section prompt.
```

---

# 2. Implement a Section

```text
Read:

- docs/ai/00_AI_COLLABORATION_RULES.md
- docs/project/00_PROJECT_CONTEXT.md
- docs/project/03_ARCHITECTURE.md
- docs/project/05_FOLDER_STRUCTURE.md
- docs/development/PROJECT_STATE.md
- docs/sections/<CURRENT_SECTION>.md

Implement only the requested scope.

Reuse existing components before creating new ones.

Follow the Design System, Animation Guide, and Coding Standards.

Do not modify unrelated features.

When finished, stop immediately.
```

---

# 3. Architecture Review

```text
Review the current implementation.

Check for:

- Architecture drift
- Duplicate logic
- Poor separation of concerns
- Unnecessary dependencies
- Provider misuse
- Feature coupling
- Folder structure violations
- Naming inconsistencies

Do not modify code.

Return only findings and recommendations.
```

---

# 4. Code Review

```text
Review the implementation for:

- Readability
- Maintainability
- Scalability
- Type safety
- Accessibility
- Performance
- Reusability
- Error handling

Do not rewrite code unless requested.

Return actionable improvements only.
```

---

# 5. Bug Investigation

```text
Investigate the reported issue.

Identify:

- Root cause
- Affected files
- Impact
- Recommended fix

Do not implement the fix unless explicitly requested.
```

---

# 6. Performance Audit

```text
Analyze the implementation for:

- Unnecessary re-renders
- Bundle size
- Animation performance
- Image optimization
- Lazy loading opportunities
- Memory usage

Return prioritized recommendations only.
```

---

# 7. Accessibility Audit

```text
Review the current implementation for:

- Keyboard navigation
- Semantic HTML
- Focus management
- ARIA attributes
- Reduced motion
- Color contrast
- Screen reader compatibility

Return issues and recommendations only.
```

---

# 8. Refactor Request

```text
Refactor the requested implementation.

Requirements:

- Preserve behavior.
- Preserve architecture.
- Improve readability.
- Reduce duplication.
- Improve maintainability.

Do not introduce new features.

Return a summary of the changes.
```

---

# 9. Documentation Update

```text
Update the relevant documentation after implementation.

Review whether the following documents require changes:

- PROJECT_STATE
- DEVELOPMENT_LOG
- CHANGELOG
- DECISIONS
- TECH_DEBT
- KNOWN_ISSUES
- PERFORMANCE_LOG
- OPTIMIZATION_LOG
- TEST_REPORT
- Current Section Report

Update only the documents affected by the completed work.
```

---

# 10. End Session

```text
Finish the current implementation.

Run the completion checklist.

Update all required documentation.

Generate the section report.

Verify:

- TypeScript
- ESLint
- Production Build
- Manual Testing

Do not continue to another section.

End the session after reporting the results.
```

---

# 11. Architecture Health Check

```text
Perform a complete architecture audit.

Evaluate:

- Providers
- Feature boundaries
- Shared modules
- Folder structure
- Registry usage
- State management
- Performance
- Accessibility
- Code consistency
- Technical debt

Do not modify code.

Provide an architecture health score and recommendations.
```

---

# 12. Generate Implementation Plan

```text
Before writing any code:

Analyze the requested feature.

Create an implementation plan including:

- Objective
- Scope
- Proposed files
- Files to modify
- Architecture impact
- Risks
- Verification plan

Do not write implementation code.

Wait for approval before proceeding.
```

---

# 13. Generate Development Report

```text
Summarize the completed implementation.

Include:

- Overview
- Objectives achieved
- Files created
- Files modified
- Architectural decisions
- Verification results
- Technical debt
- Known issues
- Performance notes
- Accessibility notes
- Summary
- Next section

Use the Section Report Template.
```

---

# 14. Resume Existing Project

```text
Resume Project Aurora.

Read only the required documentation:

- START_SESSION.md
- PROJECT_STATE.md
- Current Section document
- Relevant Architecture documents

Do not read the entire repository unless necessary.

Continue from the current project state.

Do not repeat completed work.

Do not redesign the architecture.
```

---

# Prompt Usage Rules

* Use the smallest prompt that fits the task.
* Read only the documentation required for the current objective.
* Never ask the AI to analyze the entire project unless performing an architecture review.
* Complete one task at a time.
* End every implementation session with documentation updates and verification.
* Never continue into another section unless explicitly instructed.
