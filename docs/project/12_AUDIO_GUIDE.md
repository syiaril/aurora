# AUDIO GUIDE

This document defines the official audio system and guidelines for Project Aurora.

Purpose:

* Maintain consistent audio implementation.
* Create an immersive cinematic experience.
* Guide AI agents when integrating sound.
* Prevent unnecessary audio complexity.

---

# Audio Philosophy

Project Aurora uses audio as an emotional layer.

Audio should support:

```text id="m7x2q8"
Atmosphere

+

Emotion

+

Storytelling

+

Immersion
```

Audio is not background decoration.

Every sound should have a purpose.

---

# Core Audio Principles

---

# 1. Emotional Support

Audio should enhance the user's feeling.

Examples:

Good:

* Calm ambient music during intro.
* Soft transition sound between scenes.
* Subtle interaction feedback.

Bad:

* Loud music without context.
* Constant effects.
* Sounds competing with the story.

---

# 2. Controlled Experience

Users should never feel forced.

Audio must support:

* User control.
* Mute functionality.
* Volume adjustment.
* Browser restrictions.

---

# 3. Performance Awareness

Audio assets must consider:

* File size.
* Loading impact.
* Browser compatibility.

---

# Audio Architecture

Global audio management:

```text id="q8m3x5"
AudioProvider

↓

Audio System

↓

Feature Audio Requests
```

---

# Audio Responsibilities

## AudioProvider

Responsible for:

* Global audio state.
* Volume control.
* Mute state.
* Audio lifecycle.
* Playback management.

---

Should NOT handle:

* Feature-specific timing.
* Scene logic.
* UI rendering.

---

# Feature Audio Flow

Features request audio through the audio system.

Example:

```text id="r5m8q2"
Hero Feature

↓

Audio Provider

↓

Hero Music / Sound
```

---

# Audio File Organization

Location:

```text id="x3m7q9"
public/audio/
```

Structure:

```text id="p8m2x6"
public/

└── audio/

    ├── music/

    ├── ambient/

    ├── effects/

    └── voice/
```

---

# Audio Categories

---

# 1. Music

Purpose:

Main emotional background.

Examples:

```text id="a5m8q3"
intro-theme.mp3

hero-theme.mp3
```

---

Recommended:

* Long duration.
* Smooth looping.
* High quality.

---

# 2. Ambient

Purpose:

Create atmosphere.

Examples:

```text id="k7m2x9"
rain.mp3

wind.mp3

room-tone.mp3
```

---

Recommended:

* Low volume.
* Continuous playback.

---

# 3. Effects

Purpose:

User interaction feedback.

Examples:

```text id="n4x8m2"
click.wav

transition.wav

reveal.wav
```

---

# 4. Voice

Purpose:

Narrative elements.

Examples:

```text id="t9m3x7"
intro-narration.mp3
```

---

# Audio Manifest System

All audio assets must be registered.

Location:

```text id="h6m2q8"
docs/assets/AUDIO_MANIFEST.md
```

and implementation:

```text id="u8m3x5"
lib/audio/
```

---

Example:

```ts id="c4m7x9"
export const AUDIO_MANIFEST = {
  introTheme: {
    src: "/audio/music/intro-theme.mp3",
    volume: 0.5,
  },
};
```

---

# Naming Convention

Audio files use:

```text id="m2x8q5"
lowercase-kebab-case
```

---

Examples:

Good:

```text id="y5m8x2"
hero-theme.mp3

story-reveal.wav

ambient-night.mp3
```

Avoid:

```text id="q7m3x9"
HeroMusicFinal.mp3
```

---

# Format Standards

Recommended:

## Music

```text id="g8m2x4"
.mp3

.ogg
```

---

## Effects

```text id="p5x7m1"
.wav

.ogg
```

---

## Voice

```text id="r3m8q2"
.mp3

.wav
```

---

# Volume Guidelines

Suggested levels:

---

## Background Music

```text id="v7m2x9"
20% - 50%
```

---

## Ambient

```text id="s4x8m3"
10% - 30%
```

---

## Effects

```text id="k2m7x5"
40% - 70%
```

---

Avoid:

* Sudden loud sounds.
* Extreme volume differences.

---

# Browser Audio Rules

Modern browsers may block autoplay.

Required:

* Handle user interaction.
* Start audio after permission.
* Provide mute controls.

---

# Audio Loading Strategy

Audio should follow:

```text id="n8m4x2"
Application Start

↓

Register Audio

↓

Preload Required Assets

↓

Play When Experience Allows
```

---

# Loading Integration

Future audio assets should connect to:

```text id="d5m8x1"
LoadingProvider

↓

loadingPipeline

↓

Audio Preparation Task
```

---

# Feature Audio Rules

Each feature should define:

* Required audio.
* Optional audio.
* Trigger moment.

Example:

```text id="b7m3x9"
Hero

Required:
hero-theme

Optional:
reveal-effect
```

---

# Audio State

Global state may include:

```ts id="f9m2x7"
isMuted

volume

currentTrack

isPlaying
```

---

# Accessibility Rules

Must provide:

* Mute option.
* No forced audio.
* Respect user preferences.

---

# Performance Rules

Avoid:

* Loading all audio immediately.
* Large uncompressed files.
* Duplicate audio instances.

Prefer:

* Lazy loading.
* Preloading only important assets.
* Cleanup unused audio.

---

# AI Agent Audio Rules

Before adding audio:

AI must:

1. Check AUDIO_MANIFEST.
2. Follow existing audio architecture.
3. Avoid creating isolated audio systems.
4. Document new audio assets.

---

# Audio Review Checklist

Before completing:

* [ ] Audio registered in manifest.
* [ ] Volume balanced.
* [ ] Loading impact considered.
* [ ] User control exists.
* [ ] Browser restrictions handled.
* [ ] No duplicate playback.

---

# Final Audio Rule

Audio should make the experience deeper, not louder.

---

End of Audio Guide.
