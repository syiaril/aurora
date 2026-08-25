# Font Manifest

Version: 1.0  
Project: Aurora

---

# Purpose

This document is the single source of truth for all typography assets used in Project Aurora.

It defines:

- Font families
- Font sources
- Weight availability
- Usage purpose
- Loading strategy
- Typography consistency

Every font added to the project must be registered here.

---

# Typography Philosophy

Project Aurora uses typography to support:

- Emotional storytelling
- Cinematic presentation
- Clear hierarchy
- Premium visual identity
- Accessibility

Fonts should enhance the experience without reducing readability.

---

# Font Categories

```
Typography
│
├── Display Font
│
├── Body Font
│
├── Accent Font
│
└── Special Font
```

---

# Display Font

Used for:

- Hero titles
- Cinematic messages
- Section introductions
- Large emotional statements

Requirements:

- Strong personality
- High visual impact
- Good readability at large sizes

Example:

```
Font Family:
[REGISTER HERE]

Weights:
400
500
600
700

Usage:
Hero heading
Intro text
Section titles
```

---

# Body Font

Used for:

- Paragraphs
- Descriptions
- Navigation
- UI text

Requirements:

- Excellent readability
- Good spacing
- Multiple weights

Example:

```
Font Family:
[REGISTER HERE]

Weights:
400
500
600

Usage:
Body content
Navigation
Buttons
Forms
```

---

# Accent Font

Used for:

- Quotes
- Personal messages
- Special highlights

Rules:

- Use sparingly
- Never replace body text
- Must support the emotional direction

Example:

```
Font Family:
[REGISTER HERE]

Usage:
Special quotes
Memory captions
Personal notes
```

---

# Special Font

Optional fonts for:

- Decorative elements
- Experimental sections
- Branding

Must have strong justification before adding.

---

# Font Registry

## Current Fonts

| ID | Family | Type | Source | Weights | Usage |
|----|--------|------|--------|---------|-------|
| primary | [REGISTER] | Body | Google/local | 400,500,600 | Main interface |
| display | [REGISTER] | Display | Google/local | 400,600,700 | Hero/title |

---

# Naming Convention

Use semantic names.

Good:

```
--font-primary
--font-display
--font-accent
```

Bad:

```
--font-one
--font-new
--font-test
```

---

# Loading Strategy

## Critical Fonts

Load immediately:

- Primary font
- Display font

## Optional Fonts

Lazy load:

- Accent fonts
- Special fonts

---

# Performance Rules

Avoid:

- Loading unnecessary weights
- Loading unused font families
- Large font files

Prefer:

- Variable fonts
- Modern formats
- Subset fonts when possible

---

# Font Weight Rules

Only use registered weights.

Example:

Available:

```
400
500
700
```

Do not use:

```
600
800
900
```

unless registered.

---

# Typography Consistency

Components must use:

- Design tokens
- Global typography classes
- Centralized font definitions

Never:

- Import fonts inside components
- Hardcode font-family repeatedly

---

# Accessibility

Typography must maintain:

- Readability
- Proper contrast
- Comfortable line height
- Responsive scaling

Avoid:

- Extremely small text
- Excessive decorative fonts
- Long text in display fonts

---

# Implementation Rules

Fonts should be configured through:

```
app/layout.tsx
```

or

```
global typography configuration
```

depending on project architecture.

---

# AI Rules

Before adding a font:

1. Check this manifest.
2. Verify design requirements.
3. Confirm licensing.
4. Register the font.
5. Update the manifest.

Never introduce fonts silently.

---

# License Tracking

Every external font must include:

- Name
- Source
- License
- Usage permission

Example:

```
Font:
[NAME]

Source:
[URL]

License:
[LICENSE]

Date Added:
[DATE]
```

---

# Future Expansion

Possible additions:

- Dynamic typography themes
- Localization font support
- Variable font optimization
- User accessibility font settings

Typography should evolve with the experience while maintaining consistency.