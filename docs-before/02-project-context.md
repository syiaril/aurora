# PROJECT CONTEXT

## Project Name

Project Aurora (working title)

---

# Overview

This project is a premium interactive web application built as a personal anniversary and birthday gift.

It is not a company website, portfolio, landing page, or commercial product.

It is a highly personalized digital experience designed for one special person.

The application should feel like an emotional journey rather than browsing a normal website.

The goal is to make the visitor smile, laugh, remember beautiful moments, become emotional, and finally receive a birthday surprise.

Everything should feel handcrafted.

---

# Background

There are two important dates.

• Anniversary
7 August

• Birthday
22 August

The website should work for both occasions.

Initially, it celebrates the anniversary.

Later, it transforms into a birthday experience.

The birthday section should remain hidden until unlocked.

---

# Vision

Build something that the recipient will never forget.

Instead of giving an ordinary present, create a digital memory that can continue growing every year.

This project should become a living digital scrapbook.

Future memories should be easy to add without redesigning the application.

---

# User Experience Philosophy

The application should never feel like reading information.

Instead, users should feel like exploring a beautiful interactive story.

Every scroll should reveal something new.

Every interaction should create curiosity.

Animations should support storytelling instead of distracting from it.

Every section should have a clear emotional purpose.

---

# Emotional Journey

The visitor should experience emotions in this order:

Curiosity

↓

Comfort

↓

Happiness

↓

Nostalgia

↓

Surprise

↓

Excitement

↓

Love

↓

Birthday Celebration

↓

Warm Ending

Every feature must contribute to this emotional progression.

---

# Design Philosophy

Apple-level simplicity

Pixar-level storytelling

Premium mobile experience

Modern glassmorphism

Soft lighting

Elegant typography

Smooth transitions

Meaningful animations

No unnecessary visual clutter

No overwhelming effects

Quality over quantity

---

# Target Platform

Primary:
Mobile

Secondary:
Desktop

The mobile experience is the highest priority.

All interactions must feel natural using one hand.

---

# Technology Stack

Framework

Next.js 15

Language

TypeScript

Styling

TailwindCSS

Animation

Framer Motion

GSAP

Smooth Scroll

Lenis

Database

Supabase PostgreSQL

Authentication

Supabase Auth

Storage

Supabase Storage

Deployment

Vercel

---

# Architecture

The application is built using Feature-Based Architecture.

Every major section is isolated into its own feature folder.

Each feature should contain:

components

hooks

animations

types

utils

services (if necessary)

The project must remain scalable.

---

# Data Source

All dynamic content comes from Supabase.

Examples include:

Timeline

Gallery

Letters

Reasons

Videos

Music

Locations

Settings

Time Capsules

Future memories

Hardcoded content should be avoided whenever possible.

---

# Admin

Only one administrator exists.

The administrator manages:

Photos

Videos

Letters

Timeline

Countdown

Birthday surprise

Hidden content

Visitors never log in.

---

# Main Experience Flow

Loading

↓

Intro

↓

Hero

↓

Our Story

↓

Timeline

↓

Gallery

↓

Memory Map

↓

Relationship Wrapped

↓

Reasons

↓

Mini Games

↓

Letters

↓

Voice Messages

↓

Videos

↓

AI Chat

↓

Time Capsule

↓

Secret Room

↓

Countdown

↓

Birthday Surprise

↓

Ending

The application should feel like one continuous experience instead of multiple pages.

---

# Animation Rules

Animations should always be smooth.

Avoid sudden movement.

Prefer opacity and transform.

Sections should fade naturally.

Cards should gently rise.

Images should slowly zoom.

Text should reveal progressively.

Scrolling should feel cinematic.

Animations should enhance storytelling.

Never animate for decoration only.

---

# Coding Principles

Clean Architecture

Reusable Components

Reusable Animations

Strong TypeScript

No duplicated code

No inline styling

Consistent naming

Scalable folder structure

Readable code

Maintainability is more important than speed.

---

# Accessibility

Respect reduced motion.

Keyboard navigation.

Semantic HTML.

Proper aria labels.

Responsive typography.

High contrast.

---

# Performance

Lazy loading

Image optimization

Video optimization

Dynamic imports

Minimal bundle size

Maintain Lighthouse score above 90.

---

# Development Strategy

This project is intentionally developed one feature at a time.

The AI assistant should NEVER generate the entire application in one response.

Each prompt will focus on one feature only.

Before implementing any feature, always consider:

How it connects with previous sections

How it connects with future sections

How it affects storytelling

How it can be reused

Consistency is more important than adding new ideas.

---

# Current Progress

Completed:

✓ Product vision

✓ Technical architecture

✓ Folder structure

✓ Technology stack

✓ Database planning

✓ Implementation planning

Next step:

Build the project foundation and global layout before implementing individual sections.

No feature implementation has started yet.