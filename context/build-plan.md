# Build Plan

## Purpose

This document defines the implementation roadmap for the project.

Every AI agent must consult this document before starting any implementation.

The build order is intentional. Features should not be implemented out of sequence unless this document is updated.

---

# Project Status

Current Stage:

> Pre-Development

Current Version:

> v0.1.0

Overall Progress:

> 0%

---

# Development Principles

The project should always follow these principles:

- Build the smallest working feature first.
- Complete one phase before starting the next.
- Every phase must leave the project in a runnable state.
- Never begin a feature that depends on an unfinished phase.
- Refactor continuously instead of accumulating technical debt.

---

# Build Phases

```
Phase 1
Project Foundation

↓

Phase 2
Authentication

↓

Phase 3
Repository Configuration

↓

Phase 4
LeetCode Detection

↓

Phase 5
GitHub Synchronization

↓

Phase 6
Dashboard

↓

Phase 7
Settings

↓

Phase 8
Testing & Polish

↓

MVP Complete
```

---

# Phase 1 — Project Foundation

Status:

> Not Started

Goal:

Create a stable foundation for the entire project.

---

## Tasks

### Project Setup

- Initialize WXT project
- Configure TypeScript
- Configure Tailwind CSS
- Install React
- Configure ESLint
- Configure Prettier
- Configure Husky
- Configure lint-staged

---

### Folder Structure

Create:

```
src/

assets/

background/

content/

popup/

components/

services/

stores/

hooks/

types/

utils/

constants/

styles/

lib/
```

---

### Shared Configuration

Create:

- Environment configuration
- Constants
- Type definitions
- Utility helpers

---

### Base UI

Create:

- Popup shell
- Routing
- Layout
- Theme provider
- Toast provider

---

### Definition of Done

✓ Project builds successfully

✓ Hot reload works

✓ Folder structure completed

✓ Lint passes

✓ TypeScript passes

---
Git Checkpoint

After completing this phase:

- Commit changes

- Push feature branch

- Update progress tracker

- Tag milestone if applicable

# Phase 2 — GitHub Authentication

Status:

> Not Started

Goal:

Allow users to securely authenticate with GitHub.

---

## Tasks

- Configure GitHub OAuth
- Login flow
- Logout flow
- Token validation
- Session restoration
- Error handling
- Authentication state

---

## UI

Create:

- Login page
- Loading state
- Error state
- Success state

---

### Definition of Done

✓ User can log in

✓ User can log out

✓ Session survives browser restart

✓ Invalid sessions handled gracefully

---
Git Checkpoint

After completing this phase:

- Commit changes

- Push feature branch

- Update progress tracker

- Tag milestone if applicable

# Phase 3 — Repository Configuration

Status:

> Not Started

Goal:

Allow users to configure where solutions will be uploaded.

---

## Tasks

- Fetch repositories
- Select repository
- Select branch
- Choose root directory
- Save preferences

---

### Definition of Done

✓ Repository list loads

✓ Configuration persists

✓ Validation works

---
Git Checkpoint

After completing this phase:

- Commit changes

- Push feature branch

- Update progress tracker

- Tag milestone if applicable

# Phase 4 — LeetCode Detection

Status:

> Not Started

Goal:

Automatically detect accepted submissions.

---

## Tasks

Create Content Script

Implement:

- Page detection
- URL detection
- MutationObserver
- Accepted submission detection
- Metadata extraction
- Solution extraction

---

Extract

- Title
- Difficulty
- URL
- Language
- Runtime
- Memory
- Source code

---

### Definition of Done

✓ Accepted submissions detected

✓ Metadata extracted correctly

✓ Background worker notified

---
Git Checkpoint

After completing this phase:

- Commit changes

- Push feature branch

- Update progress tracker

- Tag milestone if applicable

# Phase 5 — GitHub Synchronization

Status:

> Not Started

Goal:

Automatically upload solutions.

---

## Tasks

Create:

GitHub Service

Implement:

- Repository lookup
- File existence check
- Create folders
- Create solution file
- Update existing file
- Commit
- Push

---

### Commit Template

Example

```
Solved: Two Sum (#1)
```

---

### Definition of Done

✓ Repository updated

✓ Commit created

✓ Existing files handled

✓ Errors handled

---
Git Checkpoint

After completing this phase:

- Commit changes

- Push feature branch

- Update progress tracker

- Tag milestone if applicable

# Phase 6 — Dashboard

Status:

> Not Started

Goal:

Display extension status.

---

## Components

Dashboard

Repository Card

Sync Status

Recent Activity

Statistics

---

Display

- User
- Repository
- Last Sync
- Total Synced
- Current Status

---

### Definition of Done

✓ Dashboard displays live information

✓ Refresh works

---
Git Checkpoint

After completing this phase:

- Commit changes

- Push feature branch

- Update progress tracker

- Tag milestone if applicable

# Phase 7 — Settings

Status:

> Not Started

Goal:

Allow customization.

---

## Settings

Auto Sync

Manual Sync

Commit Template

Root Folder

Preferred Language

Reset Settings

---

### Definition of Done

✓ Settings persist

✓ Validation works

---
Git Checkpoint

After completing this phase:

- Commit changes

- Push feature branch

- Update progress tracker

- Tag milestone if applicable

# Phase 8 — Testing & Polish

Status:

> Not Started

Goal:

Prepare MVP for release.

---

## Tasks

Testing

- Unit Tests
- Manual Testing
- Edge Cases

Performance

- Bundle optimization
- Remove dead code
- Optimize rendering

Accessibility

- Keyboard navigation
- Focus management
- Color contrast

Documentation

- README
- Installation Guide
- Screenshots

---

### Definition of Done

✓ No known bugs

✓ Performance acceptable

✓ Documentation complete

---
Git Checkpoint

After completing this phase:

- Commit changes

- Push feature branch

- Update progress tracker

- Tag milestone if applicable

# MVP Completion Checklist

## Foundation

- [ ] WXT configured
- [ ] TypeScript configured
- [ ] Tailwind configured
- [ ] ESLint configured

---

## Authentication

- [ ] Login
- [ ] Logout
- [ ] Token validation

---

## Repository

- [ ] Select repository
- [ ] Select branch
- [ ] Save configuration

---

## Detection

- [ ] Detect accepted submissions
- [ ] Extract metadata

---

## Synchronization

- [ ] Push solutions
- [ ] Update existing files
- [ ] Error handling

---

## UI

- [ ] Dashboard
- [ ] Settings
- [ ] Notifications

---

## Polish

- [ ] Testing
- [ ] Documentation
- [ ] Final cleanup

---

# Future Roadmap

The following features are intentionally postponed until after the MVP.

Version 1.1

- Multiple repositories
- README generation
- Better commit templates

Version 1.2

- AI-generated explanations
- AI-generated README files
- Statistics dashboard

Version 2.0

- Backend service
- Cloud synchronization
- Cross-device settings
- Firefox support
- Edge support

---

# AI Agent Rules

Before starting any task:

1. Read `agents.md`
2. Read `project-overview.md`
3. Read `architecture.md`
4. Read this file (`build-plan.md`)
5. Verify that all prerequisite phases are complete.
6. Implement only the current phase.
7. Mark completed tasks in `progress-tracker.md`.
8. Do not skip phases unless explicitly instructed.

---

# Definition of Success

The MVP is complete when a user can:

1. Install the extension.
2. Sign in with GitHub.
3. Configure a repository.
4. Solve a LeetCode problem.
5. Have the solution automatically committed and pushed to GitHub.
6. View the sync status inside the extension.

At that point, the project will be considered production-ready for its initial release.

---

# Document Ownership

Whenever the implementation roadmap changes, this document must be updated before development continues.

This file is the single source of truth for build sequencing and feature planning.