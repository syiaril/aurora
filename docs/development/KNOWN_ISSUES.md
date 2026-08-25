# KNOWN ISSUES

This document contains known issues, limitations, temporary implementations, and technical items that have not been fully resolved or require future improvements.

Purpose:

* Prevent repeated debugging.
* Inform future AI agents about existing limitations.
* Separate intentional temporary solutions from actual bugs.

---

# Active Issues

---

# KI-001 — Loading Pipeline Uses Dummy Tasks

## Status

Open

## Priority

Low

## Category

Architecture / Development

---

## Description

The current loading system uses placeholder tasks to simulate asset preparation.

Example:

```ts
dummy_app_init
dummy_audio_prep
dummy_asset_prep
```

---

## Impact

The loading screen works correctly, but it does not yet represent real asset loading progress.

---

## Planned Solution

Replace dummy tasks with real loading tasks:

* Image preloading.
* Font loading.
* Audio asset preparation.
* External API initialization.
* Supabase session checking.

---

## Notes

Current behavior is intentional during development.

---

# KI-002 — Audio Assets Not Finalized

## Status

Open

## Priority

Low

## Category

Asset System

---

## Description

AudioProvider currently supports audio loading, but final audio files are not integrated.

Expected assets:

```
public/audio/
├── sfx/
│   ├── click.mp3
│   ├── hover.mp3
│   ├── success.mp3
│   └── unlock.mp3
│
└── bg/
    └── background.mp3
```

---

## Impact

Console may show:

```
Missing audio asset
```

during development.

---

## Planned Solution

Create finalized:

* Audio manifest.
* Audio asset folder.
* Sound effect mapping.

---

## Notes

Missing assets are handled gracefully.

---

# KI-003 — Hero Section Not Implemented

## Status

Pending

## Priority

Normal

## Category

Feature Development

---

## Description

The Hero section has not been created yet.

Current experience flow ends at:

```
Loading
 ↓
Intro
 ↓
ExperienceGate
```

---

## Impact

After completing intro, there is currently no final Hero experience.

---

## Planned Solution

Implement:

* Hero visual scene.
* Main introduction.
* Primary interaction.
* Cinematic entry animation.

---

# KI-004 — Reduced Motion Warning During Development

## Status

Informational

## Priority

Low

## Category

Accessibility

---

## Description

Browser reports:

```
Reduced Motion enabled on your device.
Animations may not appear as expected.
```

---

## Impact

Animations may appear simplified.

---

## Cause

Operating system or browser accessibility preference.

---

## Solution

No code fix required.

To test full animations:

* Disable OS reduced motion setting.
* Restart browser.

---

# KI-005 — Loading and Intro Timing Requires UX Testing

## Status

Monitoring

## Priority

Low

## Category

User Experience

---

## Description

Cinematic timing depends on human perception.

Current intro sequence includes:

* Welcome message.
* Story sequence.
* Scroll unlock.

---

## Potential Improvement

Adjust:

* Text display duration.
* Story pacing.
* Transition delay.
* Exit animation duration.

---

## Notes

Timing should be evaluated after Hero implementation because the complete emotional flow depends on the next section.

---

# Resolved Issues

---

# KI-R001 — Loading Stuck at 100%

## Status

Resolved

## Resolution

Merged LoadingProvider and useLoading state ownership.

---

# KI-R002 — Hero Flash Before Intro

## Status

Resolved

## Resolution

Implemented ExperienceGate to prevent premature mounting.

---

# KI-R003 — Instant Intro Exit

## Status

Resolved

## Resolution

Added intro exiting phase and synchronized AnimatePresence transition.

---

# Issue Reporting Template

Future issues should use:

```md
# KI-XXX — Issue Name

## Status

Open / Resolved

## Priority

Low / Medium / High / Critical

## Category

## Description

## Impact

## Root Cause

## Solution

## Verification

## Notes
```

---

End of Known Issues.
