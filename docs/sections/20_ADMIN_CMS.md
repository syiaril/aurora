# ADMIN CMS

---

## Metadata

- Document: `docs/sections/20_ADMIN_CMS.md`
- Section ID: `20`
- Phase: `Phase 6 — Content Management`
- Status: `Draft`

---

## Overview

Admin CMS provides a centralized interface for managing the content used throughout Aurora V2.

The system enables authorized administrators to create, update, organize, and publish content without modifying the application code.

---

## Objectives

- Centralize content management.
- Support efficient content updates.
- Maintain data consistency.
- Separate content from presentation.
- Prepare the project for production deployment.

---

## Scope

- Authentication
- Authorization
- Dashboard
- Content management
- Media management
- Section management
- Draft and publish workflow
- Content validation
- Responsive layout
- Administrative settings

---

## Out Of Scope

- Public storytelling experience
- AI model management
- Infrastructure management
- Analytics dashboard
- User account management beyond administrators

---

## Dependencies

### Required Before

- `19_ENDING.md`

### Required After

- `21_OPTIMIZATION.md`

---

## Inputs

- `docs/project/03_ARCHITECTURE.md`
- `docs/project/04_DESIGN_SYSTEM.md`
- `docs/project/05_FOLDER_STRUCTURE.md`
- `docs/project/06_FEATURE_REGISTRY.md`
- `docs/project/09_CODING_STANDARD.md`
- `docs/project/13_DATABASE_SCHEMA.md`
- `docs/project/15_STATE_MACHINE.md`
- `docs/project/17_DATA_FLOW.md`

---

## Deliverables

- Admin authentication
- CMS dashboard
- Content management interface
- Media management interface
- Publishing workflow
- Validation system
- Administrative state management

---

## Functional Requirements

### FR-001

Authorized administrators can sign in securely.

### FR-002

Administrators can create, edit, publish, and archive content.

### FR-003

Media assets can be uploaded, organized, and managed.

### FR-004

Content changes are reflected throughout the application after publication.

### FR-005

Input validation prevents invalid content from being published.

### FR-006

Administrative actions respect defined authorization rules.

### FR-007

The CMS integrates with the shared application architecture.

---

## Non-Functional Requirements

### Performance

- Fast dashboard loading.
- Efficient content retrieval.
- Responsive administrative interface.

### Maintainability

- Separate CMS logic from public application logic.
- Reuse shared components where appropriate.
- Keep administrative modules modular.

### Scalability

- Support additional content types.
- Support future administrative modules.
- Support localization.
- Support future workflow extensions.

### Accessibility

- Support keyboard navigation.
- Use semantic administrative layouts.
- Ensure readable typography.
- Maintain sufficient color contrast.

---

## Outputs

This section provides:

- Administrative dashboard
- Content management workflow
- Media management
- Publishing system
- Administrative state management

---

## Acceptance Criteria

- [ ] Administrator authentication functions correctly.
- [ ] Dashboard renders successfully.
- [ ] Content management functions correctly.
- [ ] Media management functions correctly.
- [ ] Publishing workflow functions correctly.
- [ ] Validation prevents invalid content.
- [ ] Authorization rules are enforced.
- [ ] Responsive layout verified.
- [ ] Accessibility requirements satisfied.
- [ ] No blocking runtime errors.

---

## Risks

### Unauthorized Access

Improper authorization may expose administrative functionality.

Mitigation:

- Enforce role-based authorization.
- Validate permissions on every protected operation.

### Data Integrity

Invalid updates may affect published content.

Mitigation:

- Validate all inputs.
- Apply transactional updates where appropriate.
- Preserve content consistency.

### Media Management

Large media assets may impact storage and performance.

Mitigation:

- Validate uploaded files.
- Optimize media before publication.
- Define storage policies.

---

## Completion Checklist

- [ ] Authentication completed.
- [ ] Dashboard completed.
- [ ] Content management completed.
- [ ] Media management completed.
- [ ] Publishing workflow completed.
- [ ] Validation completed.
- [ ] Authorization completed.
- [ ] Responsive behavior validated.
- [ ] Accessibility validated.
- [ ] Documentation validated.
- [ ] Ready for `21_OPTIMIZATION.md`.

---

## Notes

Admin CMS provides the operational foundation for managing Aurora V2 after development.

The system should remain secure, maintainable, and fully decoupled from the public storytelling experience.

## Promoting Administrator Accounts

The `is_admin` flag is stored on the `profiles` table in the database. This project uses migrations for schema changes. After applying the migration that adds the `is_admin` column (default `false`), administrators can be promoted using a secure database operation in the Supabase dashboard or via a parameterized SQL migration.

Example SQL (run in Supabase SQL editor or via migration tooling):

```sql
-- Promote a user to admin by their profile UUID
UPDATE public.profiles
SET is_admin = true
WHERE id = 'REPLACE_WITH_PROFILE_UUID';
```

Important: Do not hardcode emails or credentials in source code. Use the Supabase dashboard or a controlled migration to set `is_admin = true` for authorized accounts. Only existing administrators should perform promotions; consider enforcing that with separate audit procedures outside this codebase.