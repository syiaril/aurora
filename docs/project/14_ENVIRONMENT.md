# ENVIRONMENT

This document defines the official development environment configuration for Project Aurora.

Purpose:

* Standardize the development setup.
* Help AI agents understand the project environment.
* Prevent configuration inconsistencies.
* Ensure reproducible development between machines.

---

# Environment Philosophy

Project Aurora follows:

```text id="x8m2q7"
Consistent Setup

+

Predictable Tools

+

Stable Development
```

Every developer and AI agent should work within the same expected environment.

---

# Core Technology Stack

## Framework

```text id="m7q3x9"
Next.js
```

Purpose:

* Application framework.
* Routing.
* Server-side rendering.
* Static generation.

---

## Language

```text id="p5m8x2"
TypeScript
```

Purpose:

* Strict typing.
* Better maintainability.
* Safer refactoring.

---

## Styling

Primary:

```text id="k8m2x5"
Tailwind CSS
```

Supporting:

```text id="r4x7m1"
CSS Modules / Global CSS
```

---

## Animation

```text id="n6m3x8"
Framer Motion
```

Purpose:

* Cinematic transitions.
* Interactive animations.
* Scene movement.

---

## Backend

```text id="q9m2x7"
Supabase
```

Used for:

* Authentication.
* Database.
* Storage.

---

# Runtime Requirements

Recommended:

```text id="a5m8x3"
Node.js LTS
```

---

Package Manager:

Recommended:

```text id="v7m2q9"
npm
```

Alternative:

```text id="h3x8m5"
pnpm
```

---

# Required Software

Development machine should have:

```text id="u8m2x4"
Node.js

npm

Git

Code Editor

Browser
```

---

# Recommended Editor

Primary:

```text id="m4x8q2"
Visual Studio Code
```

---

Recommended Extensions:

```text id="s7m3x9"
ESLint

Prettier

TypeScript Support

Tailwind CSS IntelliSense

GitLens
```

---

# Project Environment Structure

Expected:

```text id="q5m8x2"
project-root/

├── app/

├── components/

├── features/

├── providers/

├── lib/

├── public/

├── docs/

├── package.json

├── tsconfig.json

└── .env.local
```

---

# Environment Variables

Location:

```text id="p8m2x6"
.env.local
```

---

Rules:

* Never commit environment files.
* Never expose private keys.
* Use example files.

---

Recommended structure:

```text id="g3m7x9"
.env.local

.env.example
```

---

# Example Variables

```env id="n5m8x1"
NEXT_PUBLIC_SUPABASE_URL=

NEXT_PUBLIC_SUPABASE_ANON_KEY=

SUPABASE_SERVICE_KEY=
```

---

# Environment Variable Rules

## Public Variables

Prefix:

```text id="w8m2x5"
NEXT_PUBLIC_
```

Can be exposed to browser.

Examples:

```env
NEXT_PUBLIC_SUPABASE_URL
```

---

## Private Variables

No prefix.

Used only server-side.

Examples:

```env
SUPABASE_SERVICE_KEY
```

---

# Development Commands

---

## Install Dependencies

```bash id="x7m2q8"
npm install
```

---

## Development Server

```bash id="k4m8x2"
npm run dev
```

---

## Production Build

```bash id="r9m3x7"
npm run build
```

---

## Start Production

```bash id="t5m8x1"
npm run start
```

---

## Type Checking

```bash id="h7m2x4"
npx tsc --noEmit
```

---

## Linting

```bash id="v3m8q9"
npm run lint
```

---

# Git Environment Rules

Branch naming:

```text id="c6m2x8"
feature/name

fix/name

refactor/name
```

Examples:

```text id="p7m3x5"
feature/hero-section

fix/loading-transition
```

---

# Commit Convention

Use:

```text id="z8m2x6"
type: description
```

---

Types:

```text id="m4x7q2"
feat

fix

refactor

docs

style

test

chore
```

---

Examples:

```text
feat: add hero section

fix: prevent intro flash

docs: update architecture guide
```

---

# Local Development Rules

Before coding:

Run:

```bash
npm install
```

Verify:

```bash
npm run dev
```

---

Before committing:

Run:

```bash
npx tsc --noEmit

npm run lint

npm run build
```

---

# Build Environment Rules

Production build must verify:

* No TypeScript errors.
* No ESLint warnings.
* No hydration issues.
* No missing assets.

---

# AI Agent Environment Rules

Before making changes:

AI should understand:

* Framework version.
* Package manager.
* Folder structure.
* Available commands.

---

AI must not:

* Change framework without approval.
* Replace major dependencies.
* Modify configuration randomly.

---

# Configuration Change Rules

Changes to:

```text id="y6m2x8"
next.config.ts

tsconfig.json

package.json

tailwind.config

eslint config
```

require:

1. Reason explanation.
2. Impact analysis.
3. Documentation update.

---

# Environment Checklist

Before starting development:

* [ ] Node version compatible.
* [ ] Dependencies installed.
* [ ] Environment variables available.
* [ ] Development server works.
* [ ] TypeScript works.
* [ ] Lint works.

---

# Final Environment Rule

A stable environment creates a stable development process.

Project Aurora should always be reproducible on any supported machine.

---

End of Environment Document.
