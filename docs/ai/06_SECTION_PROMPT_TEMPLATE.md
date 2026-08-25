# Section Prompt Template

Use this template at the beginning of every new implementation section.

The AI must only implement the scope defined in this document.

Never continue into another section unless explicitly instructed.

---

# Section Information

**Section Number:**

**Section Name:**

**Date:**

**Status:**

* Planned
* In Progress
* Completed

---

# Objective

Describe the purpose of this section.

Explain what user experience or functionality should be achieved after implementation.

---

# Scope

List only the work that belongs to this section.

Example:

* Create reusable components
* Implement animations
* Integrate providers
* Add accessibility support
* Connect to shared architecture

Everything outside this list is considered out of scope.

---

# Expected Output

Describe the expected result after implementation.

Examples:

* Hero section
* Timeline
* Gallery
* Contact Form
* Story Sequence

---

# Existing Architecture

Before implementing anything, review:

* docs/ai/00_AI_COLLABORATION_RULES.md
* docs/project/00_PROJECT_CONTEXT.md
* docs/project/03_ARCHITECTURE.md
* docs/project/05_FOLDER_STRUCTURE.md
* docs/project/06_FEATURE_REGISTRY.md
* docs/project/09_CODING_STANDARD.md
* docs/project/10_NAMING_CONVENTION.md
* docs/project/11_ANIMATION_GUIDE.md
* docs/project/12_AUDIO_GUIDE.md
* docs/project/14_ENVIRONMENT.md
* docs/development/PROJECT_STATE.md
* Previous section documentation (if applicable)

These documents are the source of truth.

---

# Constraints

The AI must:

* Respect the existing architecture.
* Reuse existing components whenever possible.
* Avoid duplicate implementations.
* Follow the Design System.
* Follow the Animation Guide.
* Follow the Naming Convention.
* Use existing providers and services.
* Keep the feature self-contained.
* Respect accessibility requirements.
* Avoid introducing unnecessary dependencies.

The AI must not:

* Redesign the architecture.
* Modify unrelated features.
* Implement future sections.
* Add mock features outside the current scope.
* Introduce breaking changes.

---

# Deliverables

The AI should clearly identify:

## Files Created

List every newly created file.

---

## Files Modified

List every modified file.

---

## Architectural Decisions

Explain important implementation decisions made during this section.

Only include meaningful architectural decisions.

---

## Verification

The implementation should successfully pass:

* TypeScript (`npx tsc --noEmit`)
* ESLint (`npm run lint`)
* Production Build (`npm run build`)

Manual verification should confirm:

* Scope completed
* Responsive behavior
* Accessibility
* Animation quality
* No hydration mismatch
* No console errors

---

# Completion Rule

Once the requested scope has been completed:

Stop immediately.

Do not continue implementing the next section.

Wait for the next section prompt.

Never assume future requirements.
