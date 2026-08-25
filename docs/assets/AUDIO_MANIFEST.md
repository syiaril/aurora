# Audio Manifest

Version: 1.0  
Project: Aurora

---

# Purpose

This document is the single source of truth for every audio asset used throughout Project Aurora.

It exists to ensure:

- Consistent audio usage
- Easy asset management
- Predictable loading
- Maintainable file organization
- AI-friendly implementation
- Centralized preloading
- No duplicated asset paths

Every audio file should be registered here before being used.

---

# Folder Structure

```
public/
└── audio/
    │
    ├── bg/
    │
    ├── music/
    │
    ├── ambience/
    │
    ├── ui/
    │
    ├── sfx/
    │
    ├── transition/
    │
    ├── memories/
    │
    └── voice/
```

---

# Asset Categories

## Background Music

Long looping music.

Examples:

- Landing
- Hero
- Journey
- Ending

Rules

- Loop enabled
- Fade in/out
- Never autoplay without user permission
- Controlled by AudioProvider

---

## Ambient Audio

Environmental sounds.

Examples

- Wind
- Rain
- Forest
- River
- Night ambience

Rules

- Loop
- Low volume
- Optional
- Can be layered

---

## UI Sound Effects

Short interaction sounds.

Examples

- Hover
- Click
- Success
- Error
- Notification
- Unlock

Rules

- Very short
- Low latency
- Cached
- Preloaded

---

## Transition Sounds

Used between cinematic scenes.

Examples

- Intro transition
- Story transition
- Section transition

Rules

- One-shot
- Never loop

---

## Memory Audio

Used for Memories section.

Examples

- Tape click
- Camera shutter
- VHS noise
- Film projector

---

## Voice Assets

Narration or voice-over.

Optional.

Should support localization.

---

# Naming Convention

Use lowercase.

Use kebab-case.

Good

```
click.mp3
hero-theme.mp3
forest-night.mp3
scroll-unlock.mp3
```

Bad

```
Click Final.mp3
HeroMusicNew.mp3
Audio1.mp3
```

---

# Audio Manifest Structure

Every asset should define:

| Field | Description |
|---------|-------------|
| id | Unique identifier |
| category | Audio category |
| filename | Physical filename |
| preload | Preload on startup |
| loop | Loop playback |
| volume | Default volume |
| optional | Whether the asset is required |
| description | Purpose of the sound |

---

# Example Manifest

| ID | Category | File | Loop | Preload |
|----|----------|------|-------|----------|
| click | ui | click.mp3 | No | Yes |
| hover | ui | hover.mp3 | No | Yes |
| unlock | ui | unlock.mp3 | No | Yes |
| success | ui | success.mp3 | No | Yes |
| intro-theme | music | intro-theme.mp3 | Yes | No |
| hero-theme | music | hero-theme.mp3 | Yes | No |
| forest | ambience | forest.mp3 | Yes | No |

---

# Loading Rules

Preload only assets needed immediately.

Always preload:

- UI sounds
- Intro sounds
- Loading sounds

Lazy load:

- Background music
- Memories
- Ending music

Never preload unnecessary assets.

---

# Playback Rules

All playback must go through:

```
AudioProvider
```

Never use:

```
new Audio(...)
```

inside components.

---

# Volume Guidelines

| Category | Default |
|----------|----------|
| UI | 0.4 |
| SFX | 0.6 |
| Ambience | 0.25 |
| Music | 0.5 |
| Voice | 1.0 |

Actual values may be adjusted during polishing.

---

# Fade Rules

Background music

- Fade in
- Fade out
- Crossfade between tracks

UI sounds

- Instant

Ambience

- Soft fade

Transitions

- Short fade

---

# Performance Rules

Prefer:

- mp3
- ogg

Avoid:

- wav unless required

Compress large files.

Keep looping tracks optimized.

---

# Accessibility

Users must be able to:

- Mute all audio
- Adjust volume
- Disable background music
- Disable sound effects independently (future enhancement)

Audio should never block interaction.

---

# Missing Assets

During development:

Missing files should log a warning.

Production builds should ensure all required assets exist before release.

---

# Asset Registration

Before using any new audio:

1. Add the file.
2. Register it in the manifest.
3. Expose it through AudioProvider.
4. Use its manifest ID instead of hardcoded paths.

---

# Future Expansion

Potential additions:

- Multiple music themes
- Localization voice packs
- Dynamic ambience
- Adaptive soundtrack
- Positional audio
- Accessibility presets

The manifest should remain backward compatible whenever possible.