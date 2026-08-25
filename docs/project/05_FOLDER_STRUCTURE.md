# FOLDER STRUCTURE

This document defines the official folder structure for Project Aurora.

Purpose:

* Establish a consistent project organization.
* Improve scalability and maintainability.
* Help developers and AI Agents quickly locate project files.
* Prevent duplicated structures and misplaced code.

---

# Folder Structure Philosophy

Project Aurora follows a **Feature-Based Architecture**.

Each feature owns its:

* Components
* Hooks
* Animations
* Constants
* Types
* Services
* Assets
* Manifest
* Entry Point

Features should be as independent as possible.

---

# Root Structure

```text id="b7t4m2"
project-root/
│
├── app/
├── components/
├── features/
├── providers/
├── lib/
├── hooks/
├── types/
├── constants/
├── styles/
├── public/
├── docs/
├── supabase/
├── scripts/
├── tests/
│
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── eslint.config.js
├── .env.local
└── README.md
```

---

# app/

Contains the Next.js App Router.

Example:

```text id="v9h2m6"
app/

├── layout.tsx
├── page.tsx
├── globals.css
├── loading.tsx
├── error.tsx
├── not-found.tsx
└── api/
```

Responsibilities:

* Routing
* Layout
* Metadata
* Server Components
* API Routes

Should NOT contain feature logic.

---

# components/

Contains reusable UI components shared across multiple features.

Example:

```text id="e4k8p3"
components/

├── ui/
├── layout/
├── common/
├── typography/
└── feedback/
```

Examples:

* Button
* Card
* Modal
* Dialog
* Spinner
* Container

---

# features/

Contains every major application feature.

Structure:

```text id="g3x7n5"
features/

├── loading/
├── intro/
├── hero/
├── timeline/
├── gallery/
├── memory-map/
├── relationship-wrapped/
├── reasons/
├── mini-games/
├── letters/
├── voice-messages/
├── video-memories/
├── ai-chat/
├── time-capsule/
├── secret-room/
├── countdown/
├── birthday/
├── ending/
├── admin/
└── shared/
```

Every feature should own its implementation.

---

# Feature Structure

Recommended layout:

```text id="r8m1c7"
feature-name/

├── components/
├── hooks/
├── services/
├── animations/
├── constants/
├── types/
├── assets/
├── manifest/
├── utils/
├── index.ts
└── README.md
```

---

# providers/

Contains global React Context Providers.

Example:

```text id="m6x2t9"
providers/

├── ExperienceProvider.tsx
├── ThemeProvider.tsx
├── LoadingProvider.tsx
├── AudioProvider.tsx
├── AnimationProvider.tsx
├── SupabaseProvider.tsx
└── index.ts
```

Responsibilities:

* Global state
* Shared services
* Cross-feature communication

---

# hooks/

Contains reusable global hooks.

Example:

```text id="p4k9h2"
hooks/

├── useMediaQuery.ts
├── useDebounce.ts
├── useMounted.ts
└── useWindowSize.ts
```

Feature-specific hooks belong inside the corresponding feature.

---

# lib/

Contains application infrastructure.

Example:

```text id="w7m5n3"
lib/

├── supabase/
├── audio/
├── animation/
├── analytics/
├── registry/
├── utils/
└── config/
```

Responsibilities:

* External services
* Configuration
* Registries
* Shared infrastructure

---

# types/

Contains shared TypeScript types.

Example:

```text id="c5q8l1"
types/

├── animation.ts
├── audio.ts
├── database.ts
├── feature.ts
└── global.ts
```

---

# constants/

Contains shared application constants.

Example:

```text id="h9v2m6"
constants/

├── routes.ts
├── metadata.ts
├── theme.ts
└── breakpoints.ts
```

---

# styles/

Contains global styling resources.

Example:

```text id="u3p7n8"
styles/

├── globals.css
├── typography.css
├── animations.css
└── variables.css
```

---

# public/

Contains static assets.

Structure:

```text id="z6m4q2"
public/

├── audio/
├── fonts/
├── icons/
├── images/
├── videos/
└── favicon.ico
```

---

# supabase/

Contains Supabase configuration.

Example:

```text id="n5w8k1"
supabase/

├── migrations/
├── seed/
├── functions/
└── config.toml
```

---

# scripts/

Contains automation scripts.

Examples:

* Build helpers
* Asset generators
* Migration utilities
* Documentation tools

---

# tests/

Contains automated tests.

Example:

```text id="l8x3m4"
tests/

├── unit/
├── integration/
├── e2e/
└── fixtures/
```

---

# Documentation Folder

The `docs/` directory is organized as:

```text id="y2m8t5"
docs/

├── ai/
├── project/
├── development/
├── sections/
└── assets/
```

Documentation acts as the project's Single Source of Truth.

---

# File Placement Rules

Use the following guidelines:

| Type                  | Location                         |
| --------------------- | -------------------------------- |
| Shared UI             | `components/`                    |
| Feature UI            | `features/<feature>/components/` |
| Global Hook           | `hooks/`                         |
| Feature Hook          | `features/<feature>/hooks/`      |
| Shared Utility        | `lib/utils/`                     |
| Feature Utility       | `features/<feature>/utils/`      |
| Global Provider       | `providers/`                     |
| Static Asset          | `public/`                        |
| Project Documentation | `docs/`                          |

---

# Folder Naming Rules

Use:

```text id="j7k3m9"
lowercase

kebab-case
```

Examples:

```text id="d2v8q4"
memory-map

voice-messages

time-capsule
```

Avoid:

```text id="x5r1m8"
MemoryMap

VoiceMessages

TimeCapsule
```

---

# AI Agent Folder Rules

Before creating a new folder, AI must:

1. Check whether an existing folder already fits.
2. Follow the established structure.
3. Avoid duplicate responsibilities.
4. Keep related files together.

AI must not reorganize folders without explicit approval.

---

# Folder Review Checklist

Before completing work:

* [ ] Files are in the correct location.
* [ ] Feature boundaries are respected.
* [ ] No duplicated folders.
* [ ] Naming conventions followed.
* [ ] Documentation updated if structure changes.

---

# Final Folder Rule

Organize code by **responsibility**, not by convenience.

Every file should have one obvious home, and every folder should have one clear responsibility.

---

End of Folder Structure.
