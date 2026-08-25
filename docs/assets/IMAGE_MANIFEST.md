# Image Manifest

Version: 1.0  
Project: Aurora

---

# Purpose

This document is the single source of truth for all image assets used in Project Aurora.

It manages:

- Image inventory
- Image purpose
- Image location
- Optimization requirements
- Loading strategy
- Usage rules

Every image added to the project must be registered here.

---

# Image Philosophy

Images in Project Aurora are not only visual assets.

They are storytelling elements.

Every image should support:

- Emotional impact
- Narrative progression
- Visual identity
- User experience
- Performance goals

Avoid adding images only for decoration.

---

# Image Categories

```
Images
│
├── Branding
│
├── Hero
│
├── Background
│
├── Journey
│
├── Timeline
│
├── Gallery
│
├── Memories
│
├── Ending
│
└── UI Assets
```

---

# Branding Images

Used for:

- Logo
- Identity elements
- Visual marks

Examples:

```
aurora-logo.svg
brand-symbol.svg
```

Rules:

- Optimized
- Transparent when needed
- Consistent sizing

---

# Hero Images

Used for:

- First visual impression
- Landing experience
- Main storytelling moment

Requirements:

- High quality
- Optimized loading
- Responsive behavior

Examples:

```
hero-main.webp
hero-background.webp
```

---

# Background Images

Used for:

- Atmospheric layers
- Section environments
- Visual depth

Examples:

```
night-sky.webp
gradient-bg.webp
texture.webp
```

Rules:

- Avoid excessive file size
- Consider CSS alternatives first
- Lazy load when possible

---

# Journey Images

Used for:

- Story progression
- Timeline moments
- Personal experiences

Examples:

```
journey-01.webp
journey-02.webp
journey-03.webp
```

---

# Timeline Images

Used for:

- Important dates
- Milestones
- Historical moments

Rules:

- Consistent aspect ratio
- Clear chronological naming

Example:

```
timeline-2024.webp
timeline-2025.webp
```

---

# Gallery Images

Used for:

- Photo collections
- Memories
- Visual archives

Requirements:

- Optimized thumbnails
- Responsive sizes
- Lazy loading

Example:

```
gallery-memory-01.webp
gallery-memory-02.webp
```

---

# Memories Images

Used for:

- Emotional highlights
- Personal moments
- Interactive storytelling

Examples:

```
memory-first-meet.webp
memory-special-day.webp
```

---

# Ending Images

Used for:

- Final scene
- Closing message
- Emotional conclusion

Examples:

```
ending-background.webp
ending-final.webp
```

---

# UI Assets

Small supporting images.

Examples:

- Patterns
- Decorative elements
- Small illustrations

Rules:

- Prefer SVG for simple graphics
- Avoid unnecessary raster assets

---

# Image Registry

## Current Images

| ID | Category | File | Format | Loading | Usage |
|----|----------|------|--------|---------|-------|
| [REGISTER] | Hero | [FILE] | WEBP | Priority | Main hero |
| [REGISTER] | Gallery | [FILE] | WEBP | Lazy | Gallery |

---

# Naming Convention

Use lowercase.

Use kebab-case.

Format:

```
section-purpose-number
```

Examples:

Good:

```
hero-main.webp
gallery-memory-01.webp
timeline-2025.webp
ending-background.webp
```

Bad:

```
IMG_001.jpg
photo final.png
new-image.webp
```

---

# File Format Rules

Preferred:

| Format | Usage |
|---|---|
| WebP | Photos |
| AVIF | High optimization |
| SVG | Icons/vector |
| PNG | Transparency requirement |

Avoid:

- Large JPG files
- Uncompressed PNG
- Duplicate formats without reason

---

# Image Size Guidelines

## Hero Images

Can be larger.

Recommended:

```
< 500KB
```

---

## Gallery Images

Optimized versions required.

Recommended:

```
< 200KB each
```

---

## UI Images

Keep minimal.

Recommended:

```
< 100KB
```

---

# Loading Strategy

## Priority Loading

Use for:

- Hero images
- First viewport assets

---

## Lazy Loading

Use for:

- Gallery
- Timeline
- Memories
- Ending

---

# Implementation Rules

Images should use:

- Next.js Image component
- Centralized asset references
- Manifest IDs

Avoid:

- Hardcoded paths everywhere
- Duplicate imports
- Unoptimized images

---

# Responsive Rules

Every image should consider:

- Desktop
- Tablet
- Mobile

Use:

- Responsive sizing
- Proper aspect ratios
- Appropriate cropping

---

# Accessibility

Every meaningful image requires:

```
alt text
```

Rules:

Informative images:

```
alt="Description"
```

Decorative images:

```
alt=""
aria-hidden="true"
```

---

# Performance Rules

Before adding images:

Check:

- File size
- Format
- Resolution
- Loading priority

Avoid:

- Loading hidden images
- Oversized assets
- Duplicate downloads

---

# License Tracking

Every external image must include:

```
Image:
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

Before adding an image:

1. Check this manifest.
2. Confirm the image purpose.
3. Optimize the asset.
4. Register it.
5. Implement through the project system.

Never add unmanaged images.

---

# Future Expansion

Possible improvements:

- CDN integration
- Automatic image optimization pipeline
- Responsive image generation
- AI-assisted image tagging
- Asset analytics

Images should always improve the story without harming performance.