# DATA FLOW

This document defines the official data flow architecture for Project Aurora.

Purpose:

* Standardize how data moves through the application.
* Prevent inconsistent state management.
* Define clear responsibilities for every layer.
* Help AI Agents understand where data should originate, transform, and be consumed.

---

# Data Flow Philosophy

Project Aurora follows a **one-way data flow**.

Data should always move through well-defined layers.

Each layer has a single responsibility.

No component should bypass the architecture.

---

# Official Data Flow

```text id="d1k8m4"
Supabase

↓

Services

↓

Providers

↓

Hooks

↓

Features

↓

Components

↓

User Interface
```

Every layer should only communicate with its neighboring layer.

---

# Data Flow Responsibilities

## 1. Supabase

Responsibilities:

* Database
* Authentication
* Storage
* Realtime
* Edge Functions

Supabase is the source of truth for persistent data.

---

## 2. Services

Location:

```text id="x8m2q5"
lib/
or

features/<feature>/services/
```

Responsibilities:

* Database queries
* API requests
* Data transformation
* Error normalization

Services should never render UI.

---

## 3. Providers

Location:

```text id="t4m8x3"
providers/
```

Responsibilities:

* Global state
* Shared application state
* Session management
* Experience state
* Audio state
* Animation state

Providers coordinate data across features.

---

## 4. Hooks

Location:

```text id="f6m2x9"
hooks/

or

features/<feature>/hooks/
```

Responsibilities:

* Consume provider state
* Reusable business logic
* Derived state
* UI interaction logic

Hooks should not perform rendering.

---

## 5. Features

Location:

```text id="w9m3x2"
features/
```

Responsibilities:

* Feature composition
* Internal business logic
* Feature-specific state
* Scene orchestration

Each feature owns its own implementation.

---

## 6. Components

Responsibilities:

* Render UI
* Handle user interaction
* Display data
* Trigger actions

Components should remain as presentational as possible.

---

# Complete Data Flow

```text id="n5m8x1"
Supabase

↓

Feature Service

↓

Provider

↓

Custom Hook

↓

Feature Component

↓

Shared Component

↓

User
```

---

# Read Flow

Example:

```text id="h7m2x8"
User opens Gallery

↓

Gallery Service

↓

Supabase

↓

Gallery Service

↓

Gallery Provider / Hook

↓

Gallery Components

↓

Gallery UI
```

---

# Write Flow

Example:

```text id="p3m8x4"
User submits a Letter

↓

Component

↓

Hook

↓

Letter Service

↓

Supabase

↓

Updated State

↓

UI Refresh
```

---

# Global State

Global state belongs inside providers.

Examples:

```text id="u8m3x7"
Experience

Theme

Audio

Animation

Authentication

Loading
```

Global state should never be duplicated inside features.

---

# Local State

Local state belongs inside the feature.

Examples:

```text id="k5m2x9"
Selected Gallery Image

Current Quiz Score

Expanded Letter

Playing Video
```

Keep local state close to where it is used.

---

# Server Data

Server data should always be retrieved through services.

Incorrect:

```text id="r2m8x5"
Component

↓

Supabase
```

Correct:

```text id="b6m3x1"
Component

↓

Hook

↓

Service

↓

Supabase
```

---

# Feature Isolation

Each feature should own:

* Services
* Hooks
* Components
* Types
* Constants
* Assets

Features should not directly manipulate another feature's internal state.

Communication between features should occur through:

* Providers
* Shared services
* Explicit interfaces

---

# Error Flow

Errors should follow a predictable path.

```text id="g4m8x2"
Supabase

↓

Service

↓

Hook

↓

Component

↓

User Feedback
```

Services normalize errors.

Components display errors.

---

# Loading Flow

Loading state should also follow one direction.

```text id="m9m2x6"
Service

↓

Provider

↓

Hook

↓

Component

↓

Loading UI
```

Avoid multiple independent loading states for the same operation.

---

# AI Agent Data Rules

Before introducing new data flow, AI must verify:

1. Does the data already exist?
2. Is there an existing service?
3. Can an existing provider be reused?
4. Is a new provider actually necessary?
5. Will this duplicate state?

AI must not:

* Query Supabase directly from UI components.
* Duplicate global state.
* Skip service layers.
* Mix rendering with data access.

---

# Data Flow Checklist

Before implementation:

* [ ] Source of data identified.
* [ ] Service layer implemented.
* [ ] Provider reused or created appropriately.
* [ ] Hook encapsulates business logic.
* [ ] Component only renders and interacts.
* [ ] No duplicated state.
* [ ] Data flow documented if architecture changes.

---

# Final Rule

Data should always move in one direction through clearly defined layers.

A predictable data flow makes the application easier to maintain, easier to test, and significantly easier for both developers and AI Agents to understand.

---

End of Data Flow.
