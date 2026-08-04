# UI Registry

## Purpose

This document serves as the project's reusable component registry.

Before creating any new UI component, every AI agent must consult this file.

If an appropriate component already exists, it must be reused or extended instead of creating a duplicate.

This document evolves throughout the project's lifecycle.

---

# Current Status

Base layout and authentication components have been implemented.

Project Stage:

Phase 2 — GitHub Authentication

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
| ---- | ---- | -------- | ----------- |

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

## PopupShell

Status

Implemented

---

Location

```
src/components/layout/popup-shell.tsx
```

---

Purpose

Provides the 380×600 popup layout with a fixed header, scrollable content area, and sticky footer.

---

Used By

- Popup entrypoint (via PopupApp)

---

Props

| Name   | Type | Required | Description                                                    |
| ------ | ---- | -------- | -------------------------------------------------------------- |
| (none) | —    | —        | Renders PopupHeader, DashboardPage, and PopupFooter by default |

---

Variants

- Default

---

Dependencies

Internal

- PopupHeader
- PopupFooter
- DashboardPage

External

- None

---

Accessibility

- Semantic header/footer/main elements
- Scrollable content region

---

Notes

The content area (`main`) is the only scrollable region. Header and footer remain fixed.

---

## PopupHeader

Status

Implemented

---

Location

```
src/components/layout/popup-header.tsx
```

---

Purpose

Displays the LeetSync brand, logo icon, and subtitle.

---

Used By

- PopupShell

---

Props

| Name   | Type | Required | Description       |
| ------ | ---- | -------- | ----------------- |
| (none) | —    | —        | No props required |

---

Variants

- Default

---

Dependencies

Internal

- None

External

- lucide-react (Braces icon)

---

Accessibility

- Icon rendered with `aria-hidden="true"`
- Heading hierarchy: single `h1`

---

Notes

Uses design tokens via Tailwind theme (bg-bg-secondary, border-border, text-text-primary).

---

## PopupFooter

Status

Implemented

---

Location

```
src/components/layout/popup-footer.tsx
```

---

Purpose

Displays the version number and a GitHub link in the sticky footer.

---

Used By

- PopupShell

---

Props

| Name   | Type | Required | Description       |
| ------ | ---- | -------- | ----------------- |
| (none) | —    | —        | No props required |

---

Variants

- Default

---

Dependencies

Internal

- None

External

- lucide-react (Github icon)

---

Accessibility

- Link has `aria-label`
- Opens in new tab with `rel="noreferrer"`

---

Notes

Version number is hardcoded to the current MVP version and should be sourced from constants in future iterations.

---

## LoginButton

Status

Implemented

---

Location

```
src/components/auth/login-button.tsx
```

---

Purpose

Displays the GitHub OAuth sign-in button with loading state.

---

Used By

- GitHubLoginCard

---

Props

| Name      | Type       | Required | Description                                         |
| --------- | ---------- | -------- | --------------------------------------------------- |
| onClick   | () => void | Yes      | Callback invoked on click                           |
| isLoading | boolean    | No       | Shows "Signing in..." label and disables the button |
| disabled  | boolean    | No       | Disables the button                                 |

---

Variants

- Primary (default)

---

Dependencies

Internal

- None

External

- lucide-react (Github icon)

---

Accessibility

- `aria-label="Sign in with GitHub"`
- Visible focus ring via `focus-visible:ring-2`
- Disabled state prevents interaction

---

Notes

Uses the fixed button height token (`42px`) and primary color tokens.

---

## GitHubLoginCard

Status

Implemented

---

Location

```
src/components/auth/github-login-card.tsx
```

---

Purpose

Presents the GitHub sign-in card, including the device-flow user code, verification link, and error state.

---

Used By

- AuthPage

---

Props

| Name       | Type                    | Required | Description                 |
| ---------- | ----------------------- | -------- | --------------------------- |
| onLogin    | () => void              | Yes      | Callback to start login     |
| isLoading  | boolean                 | No       | Passed to LoginButton       |
| deviceFlow | DeviceFlowState \| null | No       | Device-flow data to display |
| error      | string \| null          | No       | Error message to display    |

---

Variants

- Default

---

Dependencies

Internal

- LoginButton

External

- lucide-react (ExternalLink, KeyRound)

---

Accessibility

- Error message uses `role="alert"`
- Verification link opens in a new tab

---

Notes

When `deviceFlow` is present, displays the user code and verification URI instead of the login button.

---

## AuthPage

Status

Implemented

---

Location

```
src/pages/auth-page.tsx
```

---

Purpose

Routes between the loading state, GitHub login card, and authenticated dashboard.

---

Used By

- PopupShell

---

Props

| Name   | Type | Required | Description       |
| ------ | ---- | -------- | ----------------- |
| (none) | —    | —        | No props required |

---

Variants

- Loading
- Unauthenticated
- Authenticated

---

Dependencies

Internal

- GitHubLoginCard
- DashboardPage
- useAuth hook

External

- lucide-react (LogOut icon)

---

Accessibility

- Avatar image has `alt` text
- Sign-out button has `aria-label`
- Visible focus rings

---

Notes

When authenticated, renders the user profile card with sign-out plus the DashboardPage.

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
