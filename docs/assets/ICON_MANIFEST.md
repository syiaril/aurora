# Icon Manifest

Version: 1.0  
Project: Aurora

---

# Purpose

This document is the single source of truth for all icons used in Project Aurora.

It defines:

- Icon sources
- Icon naming
- Usage categories
- Implementation rules
- Accessibility requirements
- Asset management standards

Every icon added to the project must be registered here.

---

# Icon Philosophy

Icons in Project Aurora should support:

- Clear interaction
- Visual storytelling
- Minimal design language
- Consistent user experience
- Accessibility

Icons should enhance understanding, not create unnecessary decoration.

---

# Icon Categories

```
Icons
│
├── Navigation
│
├── Interaction
│
├── Audio
│
├── Social
│
├── Status
│
├── Decorative
│
└── Custom Artwork
```

---

# Navigation Icons

Used for:

- Floating navigation
- Section movement
- Menu controls
- Direction indicators

Examples:

```
home
arrow-up
arrow-down
chevron-left
chevron-right
menu
close
```

Rules:

- Simple shape
- Clear meaning
- Consistent stroke weight

---

# Interaction Icons

Used for:

- Buttons
- Actions
- Controls

Examples:

```
play
pause
expand
share
download
external-link
```

---

# Audio Icons

Used for:

- Audio controls
- Volume settings
- Music states

Examples:

```
volume-on
volume-off
music
mute
```

---

# Social Icons

Used for:

- External links
- Social profiles
- Contact sections

Examples:

```
instagram
github
linkedin
email
```

---

# Status Icons

Used for:

- Loading
- Success
- Warning
- Error
- Information

Examples:

```
check
alert
info
loader
```

---

# Decorative Icons

Used for:

- Visual enhancement
- Storytelling elements

Rules:

- Must not replace meaningful content
- Must respect design system
- Avoid excessive decoration

Examples:

```
sparkle
star
heart
leaf
```

---

# Custom Artwork Icons

Custom illustrations or SVG artwork.

Examples:

- Aurora logo
- Special symbols
- Section markers

Requirements:

- Registered here
- Optimized
- Licensed properly
- Responsive

---

# Icon Registry

## Current Icons

| ID | Category | Source | Format | Usage |
|----|----------|--------|--------|-------|
| [REGISTER] | Navigation | [SOURCE] | SVG | Navigation |
| [REGISTER] | Interaction | [SOURCE] | SVG | Buttons |

---

# Naming Convention

Use semantic lowercase names.

Format:

```
category-name
```

Examples:

Good:

```
audio-volume
nav-home
action-share
status-success
```

Bad:

```
icon1
new-icon
test-svg
final-icon
```

---

# Source Rules

Preferred order:

1. Existing project icons
2. Existing dependency icons
3. Custom SVG
4. New icon library

Do not add a new icon dependency without justification.

---

# Implementation Rules

Icons should be imported through:

```
shared icon system
```

or

```
centralized icon registry
```

depending on project architecture.

Never:

- Duplicate SVG code
- Hardcode SVG repeatedly
- Import random icons inside components

---

# Size Guidelines

Default sizes:

| Usage | Size |
|---|---|
| Navigation | 20-24px |
| Buttons | 16-20px |
| Small indicators | 12-16px |
| Decorative | Flexible |

Adjust based on design requirements.

---

# Styling Rules

Icons should inherit:

- Current color
- Theme tokens
- Animation settings

Avoid:

- Hardcoded colors
- Inline random styles
- Inconsistent stroke widths

---

# Animation Rules

Allowed:

- Opacity
- Scale
- Transform
- Rotation (when meaningful)

Avoid:

- Complex SVG animations
- Heavy effects
- Continuous unnecessary motion

Respect reduced motion settings.

---

# Accessibility Rules

Every meaningful icon requires:

- Accessible label
- Keyboard support if interactive
- Proper button semantics

Example:

Icon-only button:

```
aria-label="Open navigation"
```

Decorative icons:

```
aria-hidden="true"
```

---

# Performance Rules

Prefer:

- SVG
- Optimized assets
- Tree-shakable imports

Avoid:

- Large raster icons
- Unnecessary animations
- Duplicate assets

---

# License Tracking

External icons must include:

```
Icon:
[NAME]

Source:
[URL]

License:
[LICENSE]

Date Added:
[DATE]
```

---

# AI Rules

Before adding an icon:

1. Check this manifest.
2. Search existing icon system.
3. Reuse if possible.
4. Register new icons.
5. Update documentation.

Never introduce unmanaged icons.

---

# Future Expansion

Possible additions:

- Animated icon system
- Custom Aurora icon library
- Theme-aware icons
- Dynamic icon loading

Icons should remain consistent with the overall Aurora design language.