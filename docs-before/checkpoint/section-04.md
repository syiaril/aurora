# Section 04

## Status

Completed

## Features

- Loading
- Intro
- Scroll Lock

## Architecture

- ExperienceProvider
- LoadingProvider

## Files

- `providers/ExperienceProvider.tsx`
- `providers/LoadingProvider.tsx`
- `features/intro/types.ts`
- `features/intro/constants/introContent.ts`
- `features/intro/constants/introDurations.ts`
- `features/intro/animations/introVariants.ts`
- `features/intro/hooks/useIntroSequence.ts`
- `features/intro/components/IntroBackground.tsx`
- `features/intro/components/WelcomeText.tsx`
- `features/intro/components/StorySequence.tsx`
- `features/intro/components/ScrollUnlock.tsx`
- `features/intro/components/IntroScene.tsx`
- `features/intro/manifest.ts`
- `features/intro/index.ts`
- `features/loading/hooks/useLoading.ts`
- `features/loading/components/LoadingScreen.tsx`
- `components/layout/ExperienceGate.tsx`
- `app/layout.tsx`
- `constants/sections.ts`

## Verification

Lint ✅

Typecheck ✅

Build ✅

## Technical Debt

- Loading Pipeline Dummy Tasks (`dummy_app_init`, `dummy_audio_prep` perlu diganti dengan loading asset/data asli)
- Audio Manifest Mock (`AudioProvider` saat ini masih mengabaikan file audio yang hilang; perlu dibuatkan strict `AUDIO_MANIFEST`)

## Next

Hero