# SECTION 01
# Project Initialization & Architecture

---

## 1. Context

You are continuing an existing project.

Before this prompt, you have already received and understood the following project documents:

- Product Requirements Document (PRD)
- Project Context Document
- Creative Direction Document
- Implementation Plan

Those documents define the project's vision, architecture, storytelling philosophy, technology stack, folder structure, animation language, and coding standards.

Do not redesign the architecture.

Do not simplify the project.

Do not change the technology stack.

This prompt is ONLY for building the project foundation.

No feature implementation should begin yet.

---

## 2. Objective

Initialize the project and build a scalable, production-ready architecture that will support all future features.

The goal is to create a clean and maintainable codebase where every future section can be added without major refactoring.

Focus on software architecture instead of UI.

When this task is finished, the project should already have:

- global layout
- providers
- theme
- folder structure
- Supabase integration
- reusable animation system
- reusable utilities
- reusable UI foundation

No business features should exist yet.

---

## 3. User Experience Goal

Although no actual content is implemented yet, the application should already feel premium from its foundation.

The user should immediately notice:

- smooth scrolling
- elegant typography
- beautiful spacing
- immersive dark theme
- subtle ambient background

There should be no empty white pages.

Instead, provide a minimal premium shell that future sections will use.

---

## 4. UI Requirements

Create the project's global design system.

Implement:

• Root Layout

- Metadata
- Fonts
- Providers
- Theme
- Smooth Scroll
- Audio Provider
- Animation Provider

Create reusable UI components:

- GlassCard
- GlowButton
- SectionContainer
- SectionTitle
- AnimatedHeading
- AmbientBackground
- Divider
- FloatingGradient
- LoadingSpinner

Create reusable layout components:

- PageContainer
- MaxWidthContainer
- SectionWrapper

The UI should follow the Creative Direction document.

Do NOT implement feature-specific components.

---

## 5. Animation Requirements

Build a reusable animation library.

Create reusable Framer Motion wrappers including:

FadeIn

FadeUp

FadeDown

SlideLeft

SlideRight

ScaleIn

ZoomIn

TextReveal

StaggerContainer

ParallaxWrapper

HoverScale

MagneticButton (optional)

Animation rules:

- GPU accelerated
- Use opacity + transform
- Respect prefers-reduced-motion
- Configurable duration
- Reusable variants
- Consistent easing
- No duplicated animation logic

Integrate Lenis for smooth scrolling.

Prepare GSAP integration but do not use it yet.

---

## 6. Accessibility

Implement accessibility from the beginning.

Requirements:

Semantic HTML

ARIA labels where necessary

Keyboard navigation

Visible focus states

Reduced motion support

Proper heading hierarchy

Color contrast compliance

Screen reader friendly structure

---

## 7. Responsive Rules

Use a mobile-first approach.

Support:

Mobile

Tablet

Desktop

Create responsive spacing utilities.

Avoid hardcoded widths.

Use responsive typography.

Ensure every reusable component is responsive by default.

---

## 8. Performance Rules

Optimize the foundation.

Requirements:

Dynamic imports where appropriate

Tree-shake unused modules

Use Next.js Image

Optimize font loading

Prepare lazy loading utilities

Avoid unnecessary re-renders

Keep bundle size minimal

Target Lighthouse score above 90

---

## 9. Coding Rules

Architecture must follow Feature-Based Design.

Use TypeScript everywhere.

No any types.

No duplicated logic.

No inline styles.

No hardcoded colors.

No magic numbers.

Use constants.

Use utility functions.

Create reusable hooks when appropriate.

Organize folders exactly according to the architecture.

Create:

app/

components/

features/

hooks/

lib/

types/

constants/

services/

providers/

animations/

supabase/

utils/

public/

Inside lib:

supabase client

helpers

config

Inside hooks:

useAudio

useLenis

useReducedMotion

Inside providers:

AudioProvider

AnimationProvider

SupabaseProvider

Inside constants:

colors

animations

routes

settings

Create barrel exports whenever appropriate.

Use clean import paths.

Configure path aliases.

Use ESLint and Prettier conventions.

Document reusable utilities with concise comments.

---

## 10. Supabase Requirements

Configure Supabase completely.

Prepare:

Public Client

Server Client

Browser Client

Middleware support (if needed)

Environment variables

Storage helpers

Database helpers

Typed database interface

Repository/service pattern for future features

Do not create feature queries yet.

Only build the infrastructure.

---

## 11. Deliverables

At the end of this task, the project should contain:

✅ Complete folder structure

✅ Global layout

✅ Theme system

✅ Design system

✅ Reusable UI components

✅ Reusable animation library

✅ Providers

✅ Hooks

✅ Utilities

✅ Constants

✅ Supabase integration

✅ Path aliases

✅ Environment configuration

✅ Type-safe project setup

No feature sections should be implemented.

No Timeline.

No Gallery.

No Games.

No Letters.

No AI Chat.

No Countdown.

Only the project foundation.

---

## 12. Acceptance Criteria

The implementation is considered complete only if:

- The application compiles without errors.
- There are no TypeScript errors.
- There are no ESLint errors.
- Folder structure follows the project architecture.
- Every reusable component is documented.
- Every reusable animation is reusable through props.
- Supabase is fully configured.
- Providers are connected correctly.
- The project is ready for feature-by-feature development.
- No unnecessary placeholder code exists.
- The codebase looks like a professional production project.

Before finishing, verify:

- npm run lint
- npx tsc --noEmit
- npm run build

Fix every issue before considering the task complete.

Do not proceed to implementing any feature after completing this task.

Wait for the next prompt.