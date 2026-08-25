# DESIGN SYSTEM

This document defines the visual design system of Project Aurora.

Purpose:

* Maintain visual consistency across all sections.
* Guide UI implementation.
* Help AI agents create interfaces aligned with the project's identity.
* Prevent inconsistent styling decisions.

---

# Design Philosophy

Project Aurora follows:

```text
Minimal

+

Cinematic

+

Emotional

+

Premium
```

The design should feel like an interactive film experience, not a standard website.

---

# Design Principles

---

# 1. Visual Hierarchy First

Every screen should clearly communicate:

1. Main focus.
2. Supporting information.
3. Interaction point.

Avoid:

* Equal visual weight for everything.
* Crowded interfaces.
* Excessive UI elements.

---

# 2. Controlled Simplicity

Minimal design does not mean empty.

Use:

* Space.
* Typography.
* Lighting.
* Motion.

to create depth.

---

# 3. Consistent Experience Language

All sections must share:

* Similar animation behavior.
* Consistent spacing.
* Matching typography.
* Unified color direction.

---

# Color System

## Primary Theme

Dark cinematic environment.

---

## Base Colors

```text
Background Primary

#09090B
```

Purpose:

* Main application background.
* Cinematic atmosphere.

---

```text
Surface

#18181B
```

Purpose:

* Cards.
* Elevated surfaces.
* UI containers.

---

```text
Text Primary

#FAFAFA
```

Purpose:

* Main titles.
* Important messages.

---

```text
Text Secondary

#A1A1AA
```

Purpose:

* Supporting text.
* Descriptions.

---

# Accent Direction

Accent colors should be used carefully.

Purpose:

* Highlight important moments.
* Guide attention.
* Create emotional focus.

Preferred style:

* Warm glow.
* Soft gradients.
* Subtle highlights.

Avoid:

* Neon overload.
* Multiple competing accents.

---

# Typography System

## Typography Goals

Typography should feel:

* Elegant.
* Emotional.
* Clear.
* Premium.

---

# Font Strategy

Preferred:

* Modern sans-serif.
* High readability.
* Strong display hierarchy.

Example:

```text
Inter
```

or similar modern typefaces.

---

# Type Scale

## Display

Usage:

* Hero title.
* Major emotional statements.

Characteristics:

* Large.
* Strong.
* Spacious.

---

## Heading

Usage:

* Section titles.
* Important messages.

---

## Body

Usage:

* Description.
* Supporting content.

---

## Caption

Usage:

* Metadata.
* Small information.

---

# Spacing System

Spacing should create breathing room.

Base scale:

```text
4px
8px
16px
24px
32px
48px
64px
96px
128px
```

---

# Layout Rules

## Container

Use controlled content width.

Purpose:

* Improve readability.
* Maintain focus.

---

## Full Screen Sections

Cinematic sections may use:

```text
100vh
```

or:

```text
100svh
```

depending on mobile requirements.

---

# Border & Radius

Style:

Soft and modern.

Recommended:

```text
Small:
8px

Medium:
16px

Large:
24px+
```

Avoid:

* Sharp outdated UI.
* Excessive rounded elements.

---

# Shadow System

Shadows should create depth, not decoration.

Preferred:

* Soft shadows.
* Ambient glow.

Avoid:

* Heavy dark shadows.
* Strong borders.

---

# Motion Design System

Animation is part of the visual identity.

---

# Motion Characteristics

All animations should feel:

* Smooth.
* Natural.
* Intentional.

---

# Standard Timing

Recommended:

```text
Fast

150-300ms
```

For:

* Buttons.
* Small interactions.

---

```text
Medium

400-700ms
```

For:

* Component appearance.
* Transitions.

---

```text
Slow

800ms-1500ms
```

For:

* Cinematic scenes.
* Story moments.

---

# Animation Properties

Preferred:

```text
opacity

transform

scale

blur

clip-path
```

Avoid:

```text
width

height

top

left

margin
```

unless necessary.

---

# Interaction Design

## Hover

Should feel:

* Responsive.
* Subtle.

Examples:

* Slight brightness increase.
* Small movement.
* Soft glow.

---

## Scroll

Scroll is treated as:

* A storytelling mechanism.
* A scene transition trigger.

Avoid:

* Normal website scrolling feeling during cinematic moments.

---

## Click

Interactions should provide:

* Feedback.
* Purpose.
* Continuity.

---

# Component Styling Rules

Components should:

* Follow the color system.
* Use consistent spacing.
* Use existing motion patterns.
* Avoid isolated styling decisions.

---

# UI Layer Hierarchy

Recommended:

```text
Background

↓

Atmosphere Effects

↓

Content

↓

Interaction Layer

↓

Navigation
```

---

# Accessibility Rules

Must support:

* Sufficient contrast.
* Keyboard navigation.
* Reduced motion.
* Readable typography.

---

# Responsive Rules

Design for:

## Desktop

Focus:

* Cinematic composition.
* Large visuals.
* Spacious layouts.

---

## Tablet

Focus:

* Balanced scaling.
* Touch support.

---

## Mobile

Focus:

* Readability.
* Performance.
* Simple interaction.

---

# Design Review Checklist

Before completing a section:

* [ ] Matches visual identity.
* [ ] Uses correct typography.
* [ ] Uses consistent spacing.
* [ ] Animation feels intentional.
* [ ] No unnecessary visual effects.
* [ ] Responsive behavior verified.

---

# Final Design Rule

Every design decision should answer:

> "Does this improve the user's experience?"

If not, remove it.

---

End of Design System.
