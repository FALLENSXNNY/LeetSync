# Architecture

## Purpose

This document defines the technical architecture of the project.

Every AI agent must follow this architecture strictly.

If a new feature cannot fit inside this architecture, update this document before implementing the feature.

---

# High Level Architecture

The application consists of five independent layers.

```
                    User
                      │
                      ▼
            React Extension UI
                      │
                      ▼
          Extension Business Layer
                      │
                      ▼
        Browser Extension APIs
                      │
        ┌─────────────┴─────────────┐
        ▼                           ▼
 GitHub REST API             LeetCode Website
```

Each layer has a single responsibility.

---

# Technology Stack

## Language

TypeScript

---

## Extension Framework

WXT

Reason:

- Modern
- Vite powered
- Excellent DX
- Active community
- Easier than Plasmo
- Better scalability

---

## UI

React 19

---

## Styling

Tailwind CSS

---

## State Management

Zustand

Only global application state belongs inside Zustand.

---

## Data Fetching

TanStack Query

Never manually manage API loading states.

---

## Validation

Zod

Every external response must be validated.

---

## Icons

Lucide React

---

## Notifications

React Hot Toast

---

## Local Storage

Chrome Storage API

Never use LocalStorage.

---

## Authentication

GitHub OAuth

---

## API

GitHub REST API

---

## Package Manager

pnpm

---

# System Components

The project consists of the following modules.

## Popup

Responsibilities

- Dashboard
- Login
- Settings
- Sync status

Must never contain business logic.

---

## Background Service Worker

Responsibilities

- Authentication
- GitHub communication
- Storage
- Event handling
- Sync jobs

This is the application's brain.

---

## Content Script

Responsibilities

- Detect LeetCode pages
- Observe submission changes
- Extract problem data
- Notify background script

Must never communicate directly with GitHub.

---

## Shared Library

Contains

- Types
- Constants
- Utilities
- Validation schemas
- API contracts

Should have zero browser-specific code.

---

## GitHub Service

Responsible for

- OAuth
- Repository lookup
- Commit creation
- Blob uploads
- File updates

No UI code allowed.

---

## LeetCode Parser

Responsible for

- Reading page content
- Extracting metadata
- Detecting accepted solutions

No GitHub logic allowed.

---

# Folder Structure

```
src/

    assets/

    components/

        common/

        dashboard/

        settings/

        auth/

    hooks/

    pages/

    services/

        github/

        leetcode/

        storage/

    stores/

    lib/

    types/

    constants/

    utils/

    background/

    content/

    popup/

    styles/
```

---

# Architectural Boundaries

The following dependencies are allowed.

```
UI

↓

Hooks

↓

Services

↓

Utilities

↓

Browser APIs
```

Reverse dependencies are forbidden.

Example

❌ Utility importing React

❌ Service importing UI

❌ API importing components

---

# Communication Flow

```
User

↓

Popup

↓

Background Worker

↓

GitHub API

↓

Success

↓

Storage Update

↓

Popup Refresh
```

---

# LeetCode Sync Flow

```
Accepted Submission

↓

Content Script detects page update

↓

Extract metadata

↓

Send message

↓

Background Worker

↓

Generate folder structure

↓

Prepare commit

↓

GitHub API

↓

Commit successful

↓

Store history

↓

Show notification
```

---

# Storage Design

Chrome Storage

```
settings

authentication

repository

syncHistory

preferences

theme
```

Never store temporary UI state.

---

# GitHub Repository Structure

Example

```
LeetCode/

    Arrays/

        Two Sum/

            solution.java

            README.md

    Graph/

        Number of Islands/

            solution.java

            README.md
```

---

# Data Models

## User

```
id

username

avatar

token
```

---

## Repository

```
owner

name

branch

rootFolder
```

---

## Problem

```
id

title

slug

difficulty

topics

language

runtime

memory

url
```

---

## Solution

```
problem

sourceCode

submittedAt

commitSha
```

---

## Sync Record

```
id

problem

status

timestamp

message
```

---

# Error Handling

Errors must be categorized.

```
Authentication Error

↓

Repository Error

↓

Network Error

↓

GitHub API Error

↓

LeetCode Parsing Error

↓

Storage Error
```

Never throw generic Error.

---

# Logging

Development

Verbose logging.

Production

Minimal logging.

Never log:

- OAuth Tokens
- GitHub Secrets
- Access Tokens

---

# Security

GitHub tokens must

- never be logged
- never be exposed to UI
- never be hardcoded

Always validate incoming messages from content scripts.

---

# Performance Rules

Content script should only execute on

```
leetcode.com/problems/*
```

Avoid unnecessary DOM observers.

Never poll if MutationObserver can be used.

---

# Messaging Rules

Content Script

↓

Background

↓

Popup

Only this direction.

Popup should never communicate directly with the content script.

---

# State Management Rules

Use Zustand only for

- Authentication
- User
- Repository
- Settings

Never store

- Forms
- Temporary inputs
- Component state

Those belong inside React.

---

# Dependency Rules

Services cannot import

- React
- Components
- Tailwind
- Pages

Utilities cannot import

- Browser APIs
- UI

Shared types must never depend on services.

---

# Scalability Principles

The architecture must support future additions without major refactoring.

Examples

- Firefox support
- Edge support
- AI explanations
- Multiple repositories
- Sync queue
- Cloud backup

---

# Forbidden Practices

Never

- Mix UI with business logic
- Hardcode GitHub URLs
- Duplicate API calls
- Access DOM inside React components
- Put API logic inside components
- Store tokens in LocalStorage
- Use any without justification
- Ignore TypeScript errors

---

# Definition of Good Architecture

Every feature should satisfy the following:

✓ Single Responsibility

✓ Reusable

✓ Testable

✓ Modular

✓ Typed

✓ Secure

✓ Easy to extend

✓ Independent of UI

---

# Document Ownership

Whenever the architecture changes, this document must be updated before implementation begins.

This document is the technical source of truth for the project.