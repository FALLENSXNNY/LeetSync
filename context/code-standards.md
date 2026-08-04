# Code Standards

## Purpose

This document defines the coding standards for the entire project.

Every AI agent must follow these rules when generating, modifying, or refactoring code.

These rules take precedence over personal coding preferences.

Whenever a rule conflicts with an AI's default behavior, this document wins.

---

# Core Principles

Every piece of code should be:

- Readable
- Predictable
- Reusable
- Strongly Typed
- Testable
- Maintainable
- Modular
- Simple

Prioritize clarity over cleverness.

---

# General Rules

Always:

- Write production-quality code.
- Favor composition over inheritance.
- Keep functions small.
- Keep components focused.
- Prefer explicitness over magic.
- Remove dead code immediately.
- Refactor continuously.

Never:

- Leave commented-out code.
- Introduce unnecessary abstractions.
- Duplicate logic.
- Ignore TypeScript errors.
- Use "any" without justification.

---

# TypeScript Standards

Strict Mode is mandatory.

Never disable:

```
strict
```

or

```
noImplicitAny
```

---

Always define explicit types for:

- Function parameters
- Return values
- API responses
- Props
- State
- Configuration objects

---

Prefer:

```
interface
```

for object contracts.

Use:

```
type
```

for

- unions
- mapped types
- utility types
- function signatures

---

Never use

```
any
```

Instead prefer

```
unknown
```

or proper interfaces.

---

Example

GOOD

```ts
interface User {
  id: string;
  username: string;
}
```

BAD

```ts
const user: any = ...
```

---

# File Naming

Use

kebab-case

Examples

```
github-service.ts

sync-history.ts

repository-card.tsx

login-button.tsx
```

Never

```
GitHubService.ts

RepositoryCard.tsx
```

---

# Folder Naming

Always

kebab-case

```
github

storage

components

hooks

services
```

---

# React Components

One component per file.

Default export is forbidden.

Always use

Named Exports.

GOOD

```tsx
export function LoginButton() {}
```

BAD

```tsx
export default LoginButton
```

---

Component order

1. Imports

2. Types

3. Constants

4. Hooks

5. Helper Functions

6. Component

---

# Props

Always create interfaces.

GOOD

```ts
interface ButtonProps {
    label: string;
}
```

Never

```tsx
function Button(props: any)
```

---

# Hooks

Custom hooks must begin with

```
use
```

Examples

```
use-auth.ts

use-sync.ts

use-storage.ts
```

Never place business logic inside components.

Move reusable logic into hooks.

---

# State Management

Use Zustand only for

- Authentication
- Repository
- User
- Settings

Never store

- Form inputs
- Modal state
- Hover state

Those belong inside React.

---

# Services

Services contain business logic.

Services must never import

React

Tailwind

Components

Pages

Example

```
github-service.ts

storage-service.ts

leetcode-service.ts
```

---

# Utilities

Utilities should be

Pure Functions.

Never access

DOM

Chrome APIs

React

inside utilities.

---

# Constants

Never hardcode

URLs

Storage Keys

Route Names

Magic Numbers

Instead

Create constants.

GOOD

```ts
export const STORAGE_KEY = "settings";
```

---

# Imports

Import order

1.

React

2.

Third Party Libraries

3.

Internal Modules

4.

Types

5.

Styles

Example

```ts
import { useState } from "react";

import { z } from "zod";

import { useAuth } from "@/hooks/use-auth";

import type { User } from "@/types/user";
```

---

Never use relative imports like

```
../../../
```

Always use aliases.

Example

```
@/services/github
```

---

# Error Handling

Never

```
throw new Error("Something went wrong")
```

Instead

Create typed errors.

Example

```
AuthenticationError

RepositoryError

StorageError

SyncError
```

Every caught error should

- be logged
- be categorized
- display a user-friendly message

---

# Async Code

Prefer

async/await

Never chain

```
.then()

.catch()
```

unless necessary.

---

# Naming Conventions

Variables

camelCase

```
repositoryName
```

Functions

camelCase

```
syncRepository()
```

Interfaces

PascalCase

```
Repository
```

Enums

PascalCase

```
SyncStatus
```

Constants

UPPER_SNAKE_CASE

```
MAX_RETRY_COUNT
```

React Components

PascalCase

```
DashboardCard
```

Files

kebab-case

```
dashboard-card.tsx
```

---

# Comments

Code should explain itself.

Avoid comments.

Only comment

- complex algorithms
- browser limitations
- security concerns
- unusual workarounds

Never comment obvious code.

---

# API Calls

Never fetch directly inside components.

Instead

```
Component

↓

Hook

↓

Service

↓

API
```

---

# Validation

Every external input must be validated.

Use

Zod

Examples

GitHub Response

Chrome Storage

User Settings

Message Payloads

---

# Chrome APIs

Never call Chrome APIs directly inside UI components.

Create wrappers inside

```
services/storage

services/runtime

services/tabs
```

---

# GitHub API

All GitHub logic belongs inside

```
services/github
```

No GitHub logic anywhere else.

---

# LeetCode Parsing

All DOM parsing belongs inside

```
services/leetcode
```

Never inside

Components

Hooks

Stores

---

# CSS Rules

Never hardcode

colors

spacing

font sizes

border radius

Use design tokens from

```
ui-tokens.md
```

---

# Accessibility

Every button

Needs

- aria-label
- focus state
- keyboard support

Every form

Needs

- labels
- validation
- error messages

---

# Performance

Avoid unnecessary renders.

Use

```
useMemo
```

only when needed.

Use

```
useCallback
```

only when necessary.

Never optimize prematurely.

---

# Testing

Every service should be testable.

Avoid hidden dependencies.

Use dependency injection where appropriate.

---

# Logging

Development

Verbose logging.

Production

Minimal logging.

Never log

GitHub Token

OAuth Token

Secrets

Personal Data

---

# Security

Never expose

Access Tokens

Never trust

Message Payloads

Always validate

Incoming data

Never execute

Dynamic code

---
## Git Standards

Commit frequently.

Each commit should contain one logical change.

Never mix unrelated features.

Never commit broken code.

Always run:

- ESLint

- TypeScript

before committing.

# Git Commit Convention

Use Conventional Commits.

Examples

```
feat(auth): implement GitHub OAuth

fix(sync): handle duplicate commits

refactor(storage): simplify token management

docs(build): update roadmap

test(github): add repository service tests
```

---

# Pull Request Checklist

Before completing any feature verify:

✓ TypeScript passes

✓ ESLint passes

✓ No console logs

✓ No commented code

✓ Proper typing

✓ Responsive UI

✓ Error handling

✓ Validation added

✓ Documentation updated

---

# AI Agent Rules

Before writing code:

1. Read `project-overview.md`
2. Read `architecture.md`
3. Read `build-plan.md`
4. Read this document.

Before creating a new component:

- Check `ui-registry.md`.
- Reuse existing components if available.
- Do not duplicate UI patterns.

After completing a feature:

- Update `progress-tracker.md`.
- Update `ui-registry.md` if reusable UI was added.

---

# Definition of Good Code

Good code should:

- Be easy to read.
- Be easy to test.
- Have predictable behavior.
- Minimize coupling.
- Maximize cohesion.
- Follow the project architecture.
- Require minimal explanation.

Future contributors should understand any file within five minutes.

---

# Document Ownership

This document is the coding standard for the project.

Any change to coding conventions must be reflected here before implementation begins.