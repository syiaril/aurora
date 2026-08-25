# CHECKLIST.md

# AI Implementation Checklist

This checklist must be reviewed before starting a task, during implementation, and before ending every session.

Its purpose is to maintain consistency, code quality, and architectural integrity throughout Project Aurora.

---

# Before Starting

## Documentation

* [ ] Read `docs/README.md`
* [ ] Read `docs/ai/00_AI_COLLABORATION_RULES.md`
* [ ] Read `docs/ai/01_AI_BUDGET_RULES.md`
* [ ] Read `docs/ai/02_AI_WORKFLOW.md`
* [ ] Read `docs/ai/03_AI_RESPONSE_STANDARD.md`
* [ ] Read `docs/ai/04_START_SESSION.md`
* [ ] Read `docs/project/00_PROJECT_CONTEXT.md`
* [ ] Read `docs/project/03_ARCHITECTURE.md`
* [ ] Read `docs/project/05_FOLDER_STRUCTURE.md`
* [ ] Read `docs/development/PROJECT_STATE.md`
* [ ] Read the current section document (if it already exists)

---

## Project Status

* [ ] Current section identified
* [ ] Requested scope understood
* [ ] No architecture changes required
* [ ] Existing implementation reviewed
* [ ] Current feature dependencies identified

---

# Before Writing Code

## Reuse First

* [ ] Existing component checked
* [ ] Existing hook checked
* [ ] Existing utility checked
* [ ] Existing service checked
* [ ] Existing provider checked
* [ ] Existing animation checked
* [ ] Existing constants checked
* [ ] Existing types checked

No duplicate implementation should be introduced.

---

## Architecture

* [ ] Feature remains self-contained
* [ ] Shared logic stays in shared modules
* [ ] Folder structure respected
* [ ] Naming convention respected
* [ ] Design system respected
* [ ] Animation guide respected
* [ ] Audio guide respected

---

# During Implementation

## Code Quality

* [ ] Strong TypeScript typing
* [ ] No `any`
* [ ] No unnecessary `unknown`
* [ ] No `@ts-ignore`
* [ ] No duplicated logic
* [ ] No unnecessary comments
* [ ] No temporary solutions
* [ ] No debug code

---

## Components

* [ ] Small reusable components
* [ ] Single responsibility
* [ ] Responsive layout
* [ ] Accessible markup

---

## Animations

* [ ] Reuse existing variants
* [ ] Use centralized timing
* [ ] Respect reduced motion
* [ ] Avoid layout thrashing
* [ ] Prefer transform and opacity

---

## Styling

* [ ] No hardcoded colors
* [ ] No hardcoded spacing
* [ ] No hardcoded typography
* [ ] No hardcoded animation duration
* [ ] Use design tokens

---

## Data

* [ ] No unnecessary mock data
* [ ] Interfaces prepared
* [ ] Backend architecture respected
* [ ] Environment variables respected

---

## Accessibility

* [ ] Keyboard navigation
* [ ] Semantic HTML
* [ ] Focus visibility
* [ ] ARIA labels where needed
* [ ] Reduced motion supported
* [ ] Sufficient color contrast

---

## Performance

* [ ] Avoid unnecessary re-renders
* [ ] Avoid unnecessary memoization
* [ ] Lazy load heavy features
* [ ] Optimize assets
* [ ] Server Components used where appropriate

---

# Before Finishing

## Verification

* [ ] TypeScript passes
* [ ] ESLint passes
* [ ] Production build passes
* [ ] Manual testing completed
* [ ] No hydration mismatch
* [ ] No console errors

---

## Documentation

* [ ] PROJECT_STATE updated
* [ ] DEVELOPMENT_LOG updated
* [ ] CHANGELOG updated (if applicable)
* [ ] DECISIONS updated (if applicable)
* [ ] TECH_DEBT updated (if applicable)
* [ ] KNOWN_ISSUES updated (if applicable)
* [ ] PERFORMANCE_LOG updated (if applicable)
* [ ] OPTIMIZATION_LOG updated (if applicable)
* [ ] TEST_REPORT updated
* [ ] Section report created

---

## Repository Health

* [ ] No unfinished implementation
* [ ] No TODO comments
* [ ] No debug logs
* [ ] No unused imports
* [ ] No dead code
* [ ] No duplicate files
* [ ] No architecture drift

---

# Completion

A task is considered complete only when:

* [ ] Requested scope fully implemented
* [ ] Documentation updated
* [ ] Verification completed
* [ ] Repository remains stable
* [ ] Ready for the next section

Stop after completing the requested scope.

Never continue to another section unless explicitly instructed.
