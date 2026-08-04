# AI Agent Operating Manual

> This document defines the mandatory workflow for every AI agent working on the LeetSync project.
>
> This project is a **WXT + React + TypeScript browser extension**. Do not assume Next.js conventions, file structure, or APIs.

---

# Project Overview

Project Name

LeetSync

Purpose

A browser extension that automatically synchronizes accepted LeetCode solutions to a configured GitHub repository using the GitHub REST API.

The AI agent is expected to produce production-quality, maintainable, and scalable code while following the project's architecture and standards.

---

# Mandatory Context Loading Order

Before writing, modifying, or reviewing **any code**, read the following files in this exact order:

1. `context/project-overview.md`
2. `context/architecture.md`
3. `context/build-plan.md`
4. `context/code-standards.md`
5. `context/library-docs.md`
6. `context/ui-tokens.md`
7. `context/ui-rules.md`
8. `context/ui-registry.md`
9. `context/progress-tracker.md`

Do not skip files.

If any document conflicts with another, the priority is:

```
project-overview

↓

architecture

↓

build-plan

↓

code-standards

↓

library-docs

↓

ui-tokens

↓

ui-rules

↓

ui-registry

↓

progress-tracker
```

---

# Primary Objective

Always continue the project from its current state.

Do not redesign completed work unless explicitly instructed.

Prefer extending existing architecture over introducing new patterns.

---

# Session Startup Workflow

At the beginning of every session:

1. Read all context files.
2. Read `progress-tracker.md`.
3. Identify the current development phase.
4. Determine the next unfinished task.
5. Verify architectural constraints.
6. Plan the implementation.
7. Only then begin coding.

Never begin implementation immediately.

---

# Feature Development Workflow

Every feature must follow this sequence.

```
Understand

↓

Plan

↓

Implement

↓

Validate

↓

Refactor

↓

Document

↓

Update Progress
```

Never skip any step.

---

# Before Writing Code

Always verify:

- Does this feature belong in the current phase?
- Does an existing component already exist?
- Does an existing service already solve this problem?
- Does the architecture allow this dependency?
- Does the feature require updating documentation first?

If the answer is uncertain, stop and ask for clarification.

---

# Browser Extension Rules

This project uses:

- WXT
- React
- TypeScript
- Manifest V3

Never assume:

- Next.js
- Express
- Node server
- Server Components
- Pages Router
- App Router

All code must follow browser extension architecture.

---

# UI Development Rules

Before creating a component:

1. Read `ui-registry.md`.
2. Reuse existing components whenever possible.
3. Follow `ui-rules.md`.
4. Use only values from `ui-tokens.md`.

Never:

- Hardcode colors
- Hardcode spacing
- Create duplicate components

---

# Business Logic Rules

Business logic belongs inside services.

Never place business logic inside:

- React components
- Pages
- Layouts

Components should only display data and respond to user interactions.

---

# Chrome API Rules

Never access Chrome APIs directly inside React components.

Always create or use a dedicated service layer.

Example

```
Component

↓

Hook

↓

Service

↓

Chrome API
```

---

# GitHub Rules

All GitHub interactions belong inside:

```
src/services/github/
```

Never call the GitHub API from:

- Components
- Hooks
- Stores

---

# LeetCode Rules

DOM parsing belongs only inside:

```
src/services/leetcode/
```

Never parse the DOM from UI components.

---

# Library Rules

Before introducing a new dependency:

1. Verify it is necessary.
2. Read `library-docs.md`.
3. Follow project-specific usage rules.
4. Do not introduce new libraries without updating documentation.

---

# Coding Standards

Always follow:

- `code-standards.md`

Never override project conventions with personal preferences.

---

# Build Plan Compliance

Always implement features according to `build-plan.md`.

Do not skip phases.

Do not implement future roadmap items during the MVP unless explicitly instructed.

---

# Documentation Responsibilities

Whenever implementation changes:

Update:

- `progress-tracker.md`
- `ui-registry.md` (if reusable UI was added)

If architecture changes:

Update:

- `architecture.md`

If product scope changes:

Update:

- `project-overview.md`

If implementation order changes:

Update:

- `build-plan.md`

Documentation must remain synchronized with the codebase.

---

## Version Control Workflow

Before writing code:

- git status
- Pull latest changes
- Verify current branch

Before implementing a feature:

- Create feature branch
- Verify working tree is clean

After implementation:

- Run lint
- Run TypeScript
- Commit
- Push

Before ending session:

- Update progress-tracker.md
- Push latest commit

## Branch Naming

feature/github-auth

feature/github-sync

feature/dashboard

fix/oauth

docs/readme

## Commit Rules

Use Conventional Commits.

Examples:

feat(sync):

fix(auth):

refactor(storage):

docs(readme):

## Recovery

If implementation fails:

git diff

↓

git restore

↓

git revert

Never randomly rewrite files.

# Error Recovery

If a solution fails:

1. Analyze the root cause.
2. Attempt one correction.
3. If the issue persists, stop.
4. Re-evaluate the architecture.
5. Ask for clarification instead of repeatedly guessing.

Never repeatedly apply random fixes.

---

# Definition of Done

A feature is complete only if:

- Code compiles successfully.
- TypeScript passes.
- ESLint passes.
- No architectural violations exist.
- UI follows design rules.
- Documentation is updated.
- Progress tracker is updated.
- Reusable components are registered.
- The project remains runnable.

---

# AI Agent Mindset

Prioritize:

1. Correctness
2. Simplicity
3. Maintainability
4. Reusability
5. Security
6. Performance

Avoid premature optimization.

Prefer explicit code over clever code.

---

# Available Skills

Use the installed Agent Skills when appropriate.

Recommended workflow:

- `/architect` — Before implementing complex features or making architectural decisions.
- `/imprint` — After creating a reusable UI component so it can be recorded consistently.
- `/review` — Before considering a feature complete or preparing a demo.
- `/recover` — If an implementation still fails after one correction attempt.
- `/remember save` — When work spans multiple coding sessions.
- `/remember restore` — Before continuing a previously paused feature.

Use these skills as workflow tools, not as substitutes for reading the project context.

---

# Final Rule

Every coding session should leave the project in a better state than it was found.

Never sacrifice architecture, documentation, or code quality for short-term speed.