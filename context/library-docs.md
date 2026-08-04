# Library Documentation

## Purpose

This document defines how third-party libraries are used within this project.

It is **not** a replacement for official documentation.

Instead, it provides project-specific implementation rules, best practices, architectural boundaries, and common pitfalls.

Every AI agent must consult this document before introducing or modifying any dependency.

---

# Approved Libraries

Only the following libraries are approved for this project.

| Category | Library |
|----------|---------|
| Browser Extension | WXT |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| State Management | Zustand |
| Validation | Zod |
| Icons | Lucide React |
| Data Fetching | TanStack Query |
| Formatting | Prettier |
| Linting | ESLint |
| Git Hooks | Husky |
| Runtime Validation | Zod |

Adding a new dependency requires updating this document first.

---

# WXT

## Purpose

Framework for building browser extensions.

WXT manages:

- Manifest generation
- Build process
- HMR
- Development server
- Browser compatibility

---

## Allowed Usage

- Popup
- Background Service Worker
- Content Scripts
- Assets
- Extension configuration

---

## Do

- Follow WXT directory conventions.
- Use auto-generated manifest.
- Keep extension entry points separate.

---

## Don't

- Modify generated files.
- Manually edit manifest output.
- Mix popup and background logic.

---

# React

## Purpose

Build user interfaces.

React is only responsible for presentation.

---

## Allowed Usage

- Popup UI
- Settings
- Dashboard
- Forms
- Reusable Components

---

## React Rules

Components should:

- be small
- be reusable
- receive typed props
- avoid business logic

---

## Don't

- Call GitHub API
- Parse DOM
- Use Chrome APIs directly
- Store business logic

---

# TypeScript

## Purpose

Provide static type safety.

Strict mode is mandatory.

---

## Rules

Always type:

- Props
- Services
- Hooks
- API responses
- Utility functions

Never disable strict mode.

---

## Don't

Use

```
any
```

unless absolutely unavoidable.

---

# Tailwind CSS

## Purpose

Application styling.

---

## Allowed Usage

Only inside UI components.

---

## Rules

Use design tokens defined in

```
ui-tokens.md
```

Never hardcode:

- Colors
- Font sizes
- Radius
- Spacing

---

## Don't

Create large utility chains.

Extract reusable components instead.

---

# Zustand

## Purpose

Global application state.

---

## Allowed Stores

Authentication

Repository

Settings

User

Sync Status

---

## Don't Store

Form state

Modal visibility

Temporary values

Component UI state

---

## Rule

One domain per store.

Never create a mega store.

---

# TanStack Query

## Purpose

Manage asynchronous server state.

---

## Use For

- GitHub API
- Repository list
- User profile
- Branch lookup

---

## Don't Use For

Local storage

Temporary state

Browser APIs

---

## Rules

Always define:

- query keys
- stale time
- retry policy

---

# Zod

## Purpose

Validate runtime data.

---

## Validate

GitHub responses

Chrome storage

Settings

Content Script messages

Extension messages

---

## Rule

Never trust external data.

Always validate.

---

# Lucide React

## Purpose

Icons.

---

## Rules

Only use Lucide icons.

Avoid SVG imports unless necessary.

Maintain consistent icon size.

Recommended:

```
16px

20px

24px
```

---

# Chrome Storage API

## Purpose

Persist user configuration.

---

## Allowed Data

Authentication

Repository

Settings

Sync history

Preferences

---

## Don't Store

Temporary state

Loading state

Session-only UI values

---

## Rule

Wrap all storage operations in

```
storage-service.ts
```

Never access Chrome Storage directly from components.

---

# Chrome Runtime Messaging

## Purpose

Communication between extension contexts.

---

## Message Flow

```
Content Script

↓

Background Worker

↓

Popup
```

Never communicate directly between Popup and Content Script.

---

## Rule

Every message must have:

```
type

payload
```

Example

```
{
    type: "SYNC_PROBLEM",
    payload: {}
}
```

---

# GitHub REST API

## Purpose

Repository interaction.

---

## Allowed Operations

Authenticate

Get repositories

Get branches

Read files

Create files

Update files

Commit changes

---

## Rules

Always:

- validate responses
- handle rate limits
- categorize errors
- retry transient failures

---

## Never

Expose tokens.

---

## Service Location

```
services/github/
```

Only.

---

# MutationObserver

## Purpose

Detect LeetCode page updates.

---

## Rules

Observe only necessary elements.

Disconnect observers when not needed.

Avoid duplicate observers.

---

## Don't

Poll the DOM.

Use MutationObserver instead.

---

# Fetch API

## Purpose

HTTP requests.

---

## Rules

Wrap all requests inside services.

Never call fetch directly inside:

- Components
- Hooks
- Stores

---

# ESLint

## Purpose

Maintain consistent code quality.

---

## Rules

Every commit must pass linting.

No warnings should remain unresolved.

---

# Prettier

## Purpose

Automatic formatting.

---

## Rules

Never manually format files.

Always use Prettier defaults.

---

# Husky

## Purpose

Git hooks.

---

## Before Commit

Run

- ESLint
- TypeScript
- Tests (when available)

Reject commits if checks fail.

---

# Project Utility Rules

Utilities must:

- be pure
- have no side effects
- have no browser dependencies
- have no React dependencies

---

# Approved Project Patterns

## Services

```
UI

↓

Hook

↓

Service

↓

GitHub API
```

---

## Storage

```
Component

↓

Hook

↓

Storage Service

↓

Chrome Storage
```

---

## Content Script

```
DOM

↓

Parser

↓

Message

↓

Background Worker
```

---

# Forbidden Patterns

Never:

- Call GitHub API from React.
- Access Chrome APIs inside components.
- Parse DOM inside hooks.
- Store access tokens in React state.
- Import UI into services.
- Create circular dependencies.
- Hardcode URLs.
- Duplicate API logic.

---

# Dependency Policy

Before adding a new dependency, verify:

- It solves a real problem.
- Existing libraries cannot solve it.
- It is actively maintained.
- It has TypeScript support.
- It has a permissive license.
- It does not significantly increase bundle size.

If approved, update this document before implementation.

---

# AI Agent Instructions

Before using any library:

1. Read this document.
2. Use only approved patterns.
3. Follow architectural boundaries.
4. Do not introduce new libraries without updating this file.
5. Reuse existing project services whenever possible.

---

# Document Ownership

This document defines the project's library usage standards.

Whenever a dependency is added, removed, or its usage changes, this document must be updated before code implementation.