# Implementation Plan - Romantic Experience Web Application (Foundation & Architecture)

Building an unforgettable digital interactive experience designed as a personal gift. The application requires an Apple-grade UI/UX aesthetic, Pixar-level emotion and storytelling, mobile-first responsiveness, solid Supabase integration, reusable animation wrappers, and strict clean architecture.

## 1. Project Setup & Configuration

- **Next.js 15 + React 19 App Router Setup**: Initialize Next.js project with TypeScript, TailwindCSS v4, ESLint, and App Router in the root directory.
- **Dependencies Installation**:
  - `framer-motion`, `gsap`, `@studio-freight/lenis` (or `lenis` for smooth scrolling)
  - `howler` (audio management)
  - `@supabase/supabase-js`, `@supabase/ssr` (database & storage)
  - `lucide-react` (icons)
  - `zod`, `react-hook-form`, `@hookform/resolvers` (form validations)
  - `clsx`, `tailwind-merge` (styling helpers)
  - `canvas-confetti` (interactive celebratory feedback)

## 2. Design System & Theme Engine

- **Tailwind Tokens & Global CSS**:
  - Primary (`#FF4D8D`), Secondary (`#7C3AED`), Accent (`#FFD166`), Dark Background (`#09090B`), Dark Surface (`#18181B`), Muted (`#A1A1AA`), Text (`#FFFFFF`).
  - Glassmorphic utilities (`backdrop-blur-md`, custom sleek borders, soft radiant ambient glows).
  - Typography setup (Google Fonts: Outfit / Inter / Playfair Display for headers).
- **Reusable Core UI Components**:
  - `GlassCard`, `GlowButton`, `AnimatedHeading`, `Modal`, `BackgroundGlow`, `AudioPlayerToggle`, `CustomCursor` (optional/desktop).

## 3. Database Schema & Supabase Setup (`supabase/schema.sql`)

Define PostgreSQL schema with Row Level Security (RLS) for public read & admin write:
- `profiles` (relationship info, partner names, anniversary date)
- `timeline` (milestones with date, title, description, image URL, category)
- `gallery` (photos/videos with caption, tag, date, media_url, thumbnail_url)
- `letters` (secret & open letters, unlock conditions/dates)
- `reasons` (100 reasons why I love you)
- `music` (background soundtrack playlist)
- `videos` (special video messages)
- `locations` (memory map pins with latitude, longitude, story, photo)
- `games_progress` (scores, unlocked achievements)
- `time_capsules` (locked future messages with reveal date)
- `settings` (global app flags, background music enable, passcode protection)

Storage Bucket Configurations:
- `gallery`, `videos`, `music`, `documents`

## 4. Architecture & Folder Structure

```
├── app/
│   ├── (admin)/
│   │   └── admin/          # Passcode protected management dashboard
│   ├── (main)/
│   │   ├── page.tsx        # Seamless scrollable interactive flow page
│   │   └── layout.tsx
│   ├── api/
│   ├── layout.tsx          # Root layout with fonts, providers, audio manager
│   └── globals.css
├── components/
│   ├── ui/                 # Atomic Glass/Button/Input components
│   ├── common/             # Header, AudioToggle, AmbientBackground, SmoothScroll
│   └── animations/         # Reusable Framer Motion wrappers (FadeIn, TextReveal, ZoomIn)
├── features/               # Section-based feature modules (prepared for modular step-by-step implementation)
│   ├── loading/
│   ├── intro/
│   ├── journey/
│   ├── timeline/
│   ├── gallery/
│   ├── memory-map/
│   ├── wrapped/
│   ├── reasons/
│   ├── games/
│   ├── letters/
│   ├── voice/
│   ├── videos/
│   ├── ai-chat/
│   ├── time-capsule/
│   ├── secret-room/
│   ├── countdown/
│   ├── birthday-surprise/
│   └── ending/
├── hooks/                  # Custom hooks (useAudio, useLenis, useSupabase, useReducedMotion)
├── lib/                    # Supabase client, utils, constants
├── types/                  # Database & feature TypeScript types
└── supabase/               # SQL migrations and schema setup scripts
```

## 5. Verification Plan

### Automated Checks
- `npm run lint` & `npx tsc --noEmit` to ensure zero typing or linting errors.
- Build test `npm run build` to verify standard SSR/SSG compatibility.

### Manual Verification
- Test mobile-first responsiveness across viewport widths.
- Ensure animation performance at 60 FPS using GPU accelerated Framer Motion properties (`opacity`, `transform`).
