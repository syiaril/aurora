# SECTION 02
# Global Theme, Layout & Navigation

---

## 1. Context

You are continuing the implementation of Project Aurora.

The project foundation, architecture, providers, Supabase integration, reusable UI components, reusable animations, hooks, constants, and utilities have already been completed in the previous step.

Do NOT recreate existing infrastructure.

Reuse everything that already exists.

This task focuses only on the application's global experience layer.

No story sections should be implemented yet.

---

## 2. Objective

Build the global user experience that every future section will inherit.

The objective is to create a seamless full-page experience with a premium mobile-first interface.

The application should already feel alive even before any content is added.

Focus on:

• Global Layout

• Global Theme

• Navigation

• Background System

• Audio System

• Scroll Experience

• Section Framework

Everything must be reusable.

---

## 3. User Experience Goal

The visitor should immediately feel they entered a carefully crafted digital experience.

The UI should feel calm.

Elegant.

Modern.

Premium.

Every screen should breathe.

Scrolling should already feel satisfying.

Nothing should resemble a dashboard or traditional website.

The application should feel like a single interactive story.

---

## 4. UI Requirements

Create the application's global shell.

Implement:

### Root Experience Layout

- Full-screen experience
- Dark premium background
- Floating ambient gradients
- Glassmorphism overlays
- Smooth page transitions
- Responsive spacing
- Safe-area support for mobile

---

### Navigation

Create a floating navigation.

Requirements:

- Minimal
- Transparent glass style
- Auto-hide while scrolling down
- Reappear when scrolling up
- Smooth transitions
- Blur background
- Rounded appearance

Desktop:

Floating top navigation

Mobile:

Floating bottom navigation

Navigation should support:

Home

Journey

Gallery

Games

Letters

Countdown

More

Icons only on mobile.

Icons + labels on desktop.

Use reusable navigation configuration.

---

### Theme

Implement a complete theme engine.

Support:

Dark Theme

Future Light Theme (prepared but disabled)

Theme variables must come from constants.

Never hardcode colors.

---

### Ambient Background

Build a reusable animated background system.

Include:

Slow moving gradients

Floating blurred lights

Tiny glowing particles

Very subtle movement

No distracting animations

The background should continuously animate.

Movement should be barely noticeable.

---

### Page Layout

Create reusable layout wrappers:

AppLayout

PageLayout

SectionLayout

ContentContainer

MobileContainer

DesktopContainer

Every future section should automatically inherit spacing and responsiveness.

---

### Section Registry

Prepare the application for future sections.

Create a reusable section registration system.

Each section should have:

id

title

navigation label

animation preset

visibility state

future unlock support

This registry will later power:

Navigation

Progress

Scroll

Secret Room

Countdown

Deep linking

---

## 5. Animation Requirements

Implement only global motion.

No feature animations.

Create:

Page fade transition

Section transition wrapper

Navigation animation

Background animation

Floating gradient animation

Smooth scroll integration

Scroll progress observer

Viewport detection

Navigation hide/show animation

Intersection Observer utilities

Animation timing must follow the Creative Direction.

Everything should feel soft.

No aggressive movement.

Respect reduced motion.

---

## 6. Accessibility

Navigation must be keyboard accessible.

Support:

Tab navigation

Focus indicators

Skip to content

ARIA labels

Semantic navigation

Reduced motion

Proper landmark elements

Large touch targets

Minimum touch size:

44x44 px

---

## 7. Responsive Rules

Mobile-first.

Breakpoints:

Mobile

Tablet

Desktop

Navigation automatically adapts.

Spacing adapts.

Typography scales smoothly.

Respect safe areas:

iPhone notch

Android navigation gesture area

Landscape mode

Avoid viewport overflow.

---

## 8. Performance Rules

The layout should remain lightweight.

Requirements:

Background animations use GPU acceleration.

Navigation should never trigger unnecessary re-renders.

Use memoization where appropriate.

Lazy initialize heavy animations.

Avoid layout shifts.

Maintain excellent Lighthouse performance.

---

## 9. Coding Rules

Create reusable modules.

Suggested structure:

components/navigation/

components/layout/

components/background/

components/theme/

components/audio/

components/providers/

hooks/navigation/

hooks/theme/

hooks/scroll/

lib/navigation/

constants/navigation.ts

constants/theme.ts

types/navigation.ts

No duplicated logic.

No feature-specific code.

No hardcoded navigation items.

Everything should be configuration-driven.

---

---

## 10. Architecture Notes

The application will eventually contain many independent sections.

To avoid duplicated configuration, create a centralized architecture for section management.

### Section Registry

Create a single source of truth.

Example:

src/constants/sections.ts

Each section should be represented by a strongly typed configuration object.

Suggested fields:

- id
- slug
- title
- navigationLabel
- icon
- order
- enabled
- hidden
- requiresUnlock
- animationPreset
- showInNavigation
- showInProgress
- allowDeepLink
- futureFeatureFlag

The exact naming may be adjusted if it improves the architecture.

Every future feature must consume this registry instead of creating its own section list.

Examples include:

• Floating Navigation

• Mobile Navigation

• Progress Indicator

• Scroll Spy

• Deep Linking

• Section Rendering

• Secret Room

• Birthday Unlock

• Time Capsule

• Analytics

• Admin Dashboard

Never duplicate section definitions.

---

### Navigation Configuration

Create a centralized navigation configuration.

Navigation components should render dynamically from configuration instead of hardcoded JSX.

Support:

Desktop Navigation

Mobile Navigation

Hidden Sections

Future Unlockable Sections

Dynamic Ordering

---

### Route Configuration

Prepare route constants.

Even if the experience is mostly a single-page application, future routes may include:

/

admin

preview

debug

404

Never hardcode routes directly inside components.

---

### Theme Configuration

Create centralized theme constants.

Include:

Colors

Spacing

Border Radius

Shadow Presets

Animation Durations

Blur Levels

Typography Scale

Z-index Layers

Never hardcode design tokens.

---

### Motion Configuration

Create reusable animation presets.

Examples:

Fade

Slide

Scale

Zoom

Parallax

Reveal

Stagger

All animation timings should come from centralized constants.

---

### Global Settings

Prepare a centralized settings object.

Future examples:

Enable Music

Enable Confetti

Enable Birthday Mode

Enable Secret Room

Maintenance Mode

Debug Mode

Feature Flags

These values should eventually be fetched from Supabase, but for now they can exist as constants.

---

### Project Constants

Avoid magic numbers throughout the application.

Create reusable constants for:

Breakpoints

Animation Durations

Spacing Scale

Container Widths

Navigation Height

Header Offset

Safe Area Padding

Maximum Content Width

Media Ratios

These constants should be shared across the application.

---

### Future Scalability

Design the architecture so that adding a new section requires minimal changes.

The ideal workflow should be:

1. Create a new feature folder.

2. Register the section inside the Section Registry.

3. Add the component.

4. The navigation, scroll tracking, progress indicator, and layout should work automatically without additional modifications.

This architecture should minimize future maintenance and encourage configuration-driven development instead of hardcoded implementations.

---

## 10.5 Feature Manifest Architecture

To keep the application modular and maintainable, every feature module must be self-contained.

Each feature should expose a single manifest describing itself.

This manifest acts as the public contract between the feature and the application.

The application should never rely on hardcoded section definitions.

Instead, it should compose the application from feature manifests.

---

### Folder Structure

Every feature should follow a consistent architecture.

Example:

features/

    loading/

        manifest.ts

        index.ts

        components/

        hooks/

        animations/

        services/

        types/

        utils/

    intro/

        manifest.ts

        index.ts

        components/

        hooks/

        animations/

        services/

        types/

        utils/

    timeline/

        manifest.ts

        ...

The same structure should be used for every future feature.

---

### Feature Manifest

Every feature must expose a manifest object.

Suggested properties include:

- id
- slug
- version
- title
- description
- order
- icon
- enabled
- hidden
- preload
- lazyLoad
- requiresUnlock
- unlockCondition
- showInNavigation
- showInProgress
- allowDeepLink
- animationPreset
- themeVariant
- component
- metadata

Property names may be adjusted if necessary, but the overall concept must remain the same.

---

### Central Registry

The application should build its section registry by importing each feature manifest.

Example:

SECTION_REGISTRY

↓

loadingManifest

introManifest

timelineManifest

galleryManifest

...

Avoid duplicating section metadata elsewhere.

The registry should become the single source of truth.

---

### Automatic Registration

The architecture should allow future features to integrate with minimal work.

The desired workflow is:

1. Create a new feature folder.

2. Create manifest.ts.

3. Export the feature.

4. Register the manifest.

5. The application automatically supports:

- Navigation
- Scroll Tracking
- Progress Indicator
- Deep Links
- Feature Flags
- Unlock System
- Analytics
- Admin Visibility
- Future Search
- Future Sitemap

No additional configuration should be required.

---

### Feature Independence

Each feature should own:

Components

Animations

Hooks

Utilities

Types

Services

Constants (if feature-specific)

Avoid dependencies between unrelated features.

Shared logic belongs inside shared libraries.

---

### Lazy Loading Strategy

Each feature should be designed with lazy loading in mind.

Large sections such as:

Gallery

Videos

Memory Map

Games

AI Chat

should be dynamically imported.

The manifest should contain enough metadata to support future lazy loading without modifying the feature implementation.

---

### Future Feature Flags

Each feature should support feature flags.

Examples:

enabled

comingSoon

experimental

hidden

birthdayOnly

anniversaryOnly

adminOnly

This allows future seasonal content without modifying application logic.

---

### Theme Variants

Features may expose preferred visual themes.

Example:

Default

Dark

Celebration

Birthday

Secret

Dream

The layout engine should be able to react to these variants in the future.

---

### Analytics Ready

Although analytics are not implemented yet, the architecture should support them.

Each manifest should expose identifiers suitable for future analytics events.

Examples:

Section Viewed

Section Completed

Game Finished

Letter Opened

Secret Found

Birthday Unlocked

Do not implement analytics now.

Only prepare the architecture.

---

### Versioning

Each feature should include its own version metadata.

This prepares the application for future upgrades without breaking compatibility.

---

### Design Philosophy

Every feature should behave like a plugin.

The application should orchestrate features.

Features should never control the application.

This separation makes the project easier to maintain, extend, and continue across different AI coding sessions.

## 11. Global Audio Requirements

Prepare the global audio system.

Do NOT autoplay music.

Implement:

Audio Provider

Audio Controller

Play/Pause Button

Volume Control

Mute Toggle

Persistent playback state

LocalStorage persistence

Support future playlists from Supabase.

Prepare:

Background Music

Sound Effects

Celebration Audio

Future Voice Messages

No actual music files yet.

Only the infrastructure.

---

## 12. Deliverables

At the end of this task the project should include:

✅ Global Layout

✅ Floating Navigation

✅ Theme Engine

✅ Ambient Background

✅ Global Audio Infrastructure

✅ Section Registry

✅ Scroll Observer

✅ Layout Wrappers

✅ Navigation Configuration

✅ Responsive Navigation

✅ Background Animation

✅ Page Transition System

No Loading Screen.

No Intro.

No Timeline.

No Gallery.

No Memory Map.

No Games.

No Countdown.

No Storytelling sections.

Only the global experience framework.

---

## 13. Acceptance Criteria

The task is complete only if:

- Navigation works correctly on mobile and desktop.
- Navigation animations are smooth.
- Background animation performs well.
- Audio infrastructure is reusable.
- Theme system is centralized.
- Section registry is ready for future features.
- Layout wrappers are reusable.
- No duplicated code exists.
- No story content has been implemented.
- The application feels like a premium interactive shell ready for future sections.

Before finishing:

Run:

npm run lint

npx tsc --noEmit

npm run build

Fix all issues before considering this task complete.

After completion, stop implementation and wait for the next section prompt.