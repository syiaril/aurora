# DATABASE SCHEMA

This document defines the official database architecture and data structure guidelines for Project Aurora.

Purpose:

* Define how application data is organized.
* Maintain consistency between frontend and backend.
* Help AI agents understand database responsibilities.
* Prevent unnecessary database complexity.

---

# Database Philosophy

Project Aurora follows:

```text id="q8m3x7"
Simple Structure

+

Clear Ownership

+

Scalable Design
```

The database should support the experience without becoming the center of the application.

---

# Database Technology

Primary database:

```text id="m7x2p9"
Supabase PostgreSQL
```

Used for:

* Data storage.
* Authentication.
* File references.
* User-generated content.

---

# Database Responsibilities

The database handles:

* Persistent data.
* User information.
* Dynamic content.
* Experience data.

The database should NOT handle:

* Animation state.
* Temporary UI state.
* Client-only preferences.

---

# Data Architecture

High-level structure:

```text id="p5m8x2"
Supabase

├── Authentication
│
├── Database
│
├── Storage
│
└── Realtime
```

---

# Database Layers

## 1. Authentication Layer

Managed by:

```text id="r4m8x1"
Supabase Auth
```

Purpose:

Handle:

* User accounts.
* Login sessions.
* Identity management.

---

# 2. Application Data Layer

Contains project-related data.

Location:

```text id="k9m3x7"
PostgreSQL Tables
```

---

# 3. Storage Layer

Used for:

* Images.
* Audio files.
* User uploads.
* Media assets.

---

# Table Naming Convention

Rules:

* Use lowercase.
* Use snake_case.
* Use plural nouns.

Correct:

```text id="x7m2q9"
users

memories

messages
```

Avoid:

```text id="a4m8x3"
User

UserData

tbl_memory
```

---

# Primary Key Rules

All tables must use:

```sql id="z8m2x5"
id uuid primary key
```

Example:

```sql id="n5m8x2"
CREATE TABLE memories (
  id uuid PRIMARY KEY
);
```

---

# Timestamp Standards

All major tables should include:

```sql id="m3x8q1"
created_at

updated_at
```

Example:

```sql id="c7m2x9"
created_at timestamptz default now()
```

---

# Core Tables

---

# TABLE: users

Purpose:

Store user profile information.

Structure:

```text id="p8m2x6"
users

├── id
├── email
├── name
├── avatar_url
├── created_at
└── updated_at
```

---

# TABLE: profiles

Purpose:

Extended user information.

Structure:

```text id="h4m7x9"
profiles

├── id
├── user_id
├── display_name
├── bio
├── created_at
└── updated_at
```

Relationship:

```text id="s5m8x2"
users

1

↓

1

profiles
```

---

# TABLE: memories

Purpose:

Store important experience moments.

Structure:

```text id="u7m3x8"
memories

├── id
├── title
├── description
├── image_url
├── date
├── order_index
├── created_at
└── updated_at
```

---

# TABLE: messages

Purpose:

Store written messages.

Structure:

```text id="q2m8x5"
messages

├── id
├── title
├── content
├── author
├── order_index
├── created_at
└── updated_at
```

---

# TABLE: timeline_events

Purpose:

Store chronological story events.

Structure:

```text id="w8m2x4"
timeline_events

├── id
├── title
├── description
├── event_date
├── image_url
├── order_index
├── created_at
└── updated_at
```

---

# TABLE: media_assets

Purpose:

Central media reference system.

Structure:

```text id="r3m7x9"
media_assets

├── id
├── type
├── filename
├── url
├── metadata
├── created_at
└── updated_at
```

---

# Relationships

Example:

```text id="n6m2x8"
timeline_events

↓

media_assets
```

---

# Database Access Rules

Use:

```text id="m8x3q5"
Row Level Security (RLS)
```

---

Required:

* Authentication checks.
* User ownership validation.
* Safe queries.

---

# Frontend Data Flow

Recommended:

```text id="f5m8x2"
Component

↓

Feature Hook

↓

Service Layer

↓

Supabase Client

↓

Database
```

---

# Service Layer Rules

Database access should not happen directly inside components.

Bad:

```tsx id="k7m3x9"
HeroComponent.tsx

↓

supabase.from()
```

Good:

```text id="p4m8x1"
HeroComponent

↓

useHeroData

↓

heroService

↓

Supabase
```

---

# Data Fetching Rules

Prefer:

* Server-side fetching when possible.
* Cached requests.
* Typed responses.

Avoid:

* Duplicate queries.
* Fetching unnecessary data.

---

# Type Generation

Database types should be generated.

Example:

```text id="x9m2q5"
database.types.ts
```

Source:

```text id="g4m8x7"
Supabase schema
```

---

# Migration Rules

All schema changes must use migrations.

Never:

* Modify production manually.
* Change tables without documentation.

---

# Migration Documentation

Required update:

```text id="h7m2x8"
docs/development/CHANGELOG.md
```

Include:

* Change.
* Reason.
* Date.

---

# Security Rules

Never expose:

* Service keys.
* Admin credentials.
* Private data.

Use:

```text id="v5m8x3"
Environment Variables
```

---

# AI Agent Database Rules

Before changing database:

AI must:

1. Review current schema.
2. Check relationships.
3. Explain impact.
4. Update documentation.

AI must not:

* Create unnecessary tables.
* Duplicate existing data.
* Change schema without approval.

---

# Database Checklist

Before completion:

* [ ] Schema documented.
* [ ] Relations defined.
* [ ] RLS considered.
* [ ] Types updated.
* [ ] Migration created.
* [ ] Security reviewed.

---

# Final Database Rule

The database exists to support the experience.

The experience should never become limited by poor data architecture.

---

End of Database Schema.
