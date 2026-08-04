# UI Registry

## Purpose

This document serves as the project's reusable component registry.

Before creating any new UI component, every AI agent must consult this file.

If an appropriate component already exists, it must be reused or extended instead of creating a duplicate.

This document evolves throughout the project's lifecycle.

---

# Current Status

No reusable UI components have been implemented yet.

Project Stage:

Pre-Development

---

# Registry Rules

Every reusable component must be registered here immediately after implementation.

Each entry must include:

- Component Name
- Purpose
- Location
- Props
- Variants
- Dependencies
- Reusability Notes
- Last Updated

---

# Component Template

## Component Name

Status

Implemented / Planned / Deprecated

---

Location

```
src/components/
```

---

Purpose

Describe the responsibility of this component.

---

Used By

List every screen using this component.

---

Props

| Name | Type | Required | Description |
|------|------|----------|-------------|

---

Variants

Example

- Primary
- Secondary
- Danger

---

Dependencies

Internal

External

---

Accessibility

Keyboard support

ARIA labels

Focus management

---

Notes

Additional implementation notes.

---

# Registered Components

Currently none.

---

# Planned Components

These components are expected during MVP development.

---

## Layout

- AppLayout
- PageContainer
- Card
- Section
- Divider

---

## Buttons

- PrimaryButton
- SecondaryButton
- GhostButton
- IconButton

---

## Forms

- TextInput
- Select
- Checkbox
- Switch
- FormField

---

## Feedback

- LoadingSpinner
- Skeleton
- EmptyState
- ErrorState
- SuccessToast

---

## Dashboard

- WelcomeCard
- RepositoryCard
- SyncStatusCard
- StatisticsCard
- RecentActivityCard

---

## Authentication

- LoginButton
- GitHubLoginCard

---

## Settings

- RepositorySelector
- BranchSelector
- FolderSelector
- CommitTemplateInput
- SettingsSection

---

## Navigation

- Header
- Footer
- Tabs

---

# Reuse Rules

Before building a new component, verify:

✓ Does an existing component already solve this problem?

✓ Can the existing component be extended?

✓ Would composition solve the problem?

Only create a new component if the answer to all three is **No**.

---

# Naming Rules

Component Names

PascalCase

Example

```
RepositoryCard
```

File Names

kebab-case

Example

```
repository-card.tsx
```

---

# Component Lifecycle

```
Planned

↓

Implemented

↓

Reused

↓

Refactored

↓

Deprecated (if necessary)
```

---

# Deprecation Rules

Deprecated components should never be deleted immediately.

Instead:

- Mark as Deprecated.
- Replace usages.
- Remove after migration.

---

# AI Agent Instructions

Whenever a reusable component is created:

1. Register it here.
2. Record its props.
3. Record where it is used.
4. Record supported variants.
5. Record dependencies.
6. Update "Last Updated".

Whenever a component changes significantly, update its registry entry.

---

# Definition of Good Reusability

A reusable component should:

- Have one responsibility.
- Be configurable through props.
- Avoid duplicated logic.
- Be independent of page-specific state.
- Be easy to test.
- Be documented in this registry.

---

# Document Ownership

This document is the single source of truth for reusable UI components.

Every reusable UI component in the project must appear here.