# Git Workflow

## Purpose

This document defines the Git and GitHub workflow for the LeetSync project.

Git is a mandatory part of the development process, not an optional tool.

Every AI agent must follow this workflow to ensure:

- Safe development
- Recoverable project states
- Professional Git history
- Meaningful GitHub portfolio
- Reliable collaboration
- Easy debugging

This document is the single source of truth for all version control practices.

---

# Repository Information

Repository Type

GitHub

Visibility

Private during development

Public for MVP release (recommended)

Default Branch

```
main
```

---

# Primary Goals

Git should provide:

- Complete version history
- Safe experimentation
- Reliable recovery
- Small logical commits
- Clean project timeline
- Professional GitHub profile

---

# Branch Strategy

Never develop directly on

```
main
```

Always create feature branches.

Structure

```
main

↓

feature/*

↓

review

↓

merge

↓

release
```

---

# Branch Naming

Use lowercase.

Use kebab-case.

Allowed prefixes

```
feature/

fix/

docs/

refactor/

test/

chore/

release/
```

Examples

```
feature/github-auth

feature/github-sync

feature/dashboard

feature/settings

feature/leetcode-parser

fix/oauth-refresh

docs/readme

refactor/storage-service

test/github-service

release/v1.0.0
```

---

# Feature Development Workflow

Every feature follows the same lifecycle.

```
Read Context Files

↓

Read Progress Tracker

↓

git status

↓

git pull origin main

↓

Create Feature Branch

↓

Implement Feature

↓

Run Tests

↓

Review

↓

Commit

↓

Push

↓

Update Documentation

↓

Merge
```

Never skip steps.

---

# Session Start Checklist

Every coding session begins with:

```
git status
```

Verify working tree.

Then

```
git branch
```

Verify correct branch.

Then

```
git pull
```

Synchronize latest changes.

Then

Read

```
progress-tracker.md
```

Only then begin implementation.

---

# Session End Checklist

Before ending every coding session:

Run

- TypeScript
- ESLint
- Tests (when available)

Update

- progress-tracker.md
- ui-registry.md (if reusable UI added)

Commit

Push

Summarize completed work.

Never end a session with undocumented completed work.

---

# Commit Strategy

Commit frequently.

Each commit should represent exactly one logical change.

Good commit size

- Small
- Focused
- Reversible

Bad commit size

- Entire project
- Multiple unrelated features
- Mixed bug fixes and new features

---

# Commit Frequency

Recommended

Every

30–60 minutes

or

After completing one logical task.

Never wait until the end of the day.

---

# Commit Messages

Use Conventional Commits.

Format

```
type(scope): description
```

Examples

```
feat(auth): implement GitHub OAuth

feat(sync): upload accepted solution

feat(parser): detect accepted submissions

fix(storage): prevent duplicate saves

fix(sync): retry failed uploads

docs(readme): improve installation guide

refactor(parser): simplify metadata extraction

test(auth): add OAuth service tests

chore(deps): update dependencies
```

Never use

```
update

changes

working

final

done

misc
```

---

# GitHub Push Strategy

Push after every completed feature.

Example

```
git push origin feature/github-auth
```

Never allow local work to remain unpushed for extended periods.

---

# Merge Strategy

Preferred workflow

```
Feature Branch

↓

Review

↓

Merge into main

↓

Delete feature branch
```

Never force push to

```
main
```

Never rewrite

```
main
```

history.

---

# Git Tags

Create tags at important milestones.

Examples

```
foundation-complete

github-auth-complete

repository-config-complete

leetcode-parser-complete

github-sync-complete

dashboard-complete

settings-complete

v1.0.0
```

---

# Release Strategy

Use Semantic Versioning.

```
v0.1.0

Project Foundation

↓

v0.2.0

Authentication

↓

v0.3.0

Repository Configuration

↓

v0.4.0

LeetCode Detection

↓

v0.5.0

GitHub Sync

↓

v0.6.0

Dashboard

↓

v0.7.0

Settings

↓

v1.0.0

MVP Release
```

---

# Recovery Strategy

If implementation fails

First

```
git status
```

Then

```
git diff
```

Understand changes before modifying code.

If a file should be restored

```
git restore <file>
```

If a commit should be undone

```
git revert <commit>
```

If work should be temporarily saved

```
git stash
```

If previous work should be restored

```
git stash pop
```

Never delete files manually without checking Git history.

Never rewrite commit history without explicit approval.

---

# AI Recovery Rules

If a feature still fails after one corrective attempt

Stop implementation.

Analyze:

- Architecture
- Dependencies
- Existing code
- Recent commits

If uncertainty remains

Ask for clarification instead of repeatedly guessing.

Never make multiple random fixes.

---

# GitHub Portfolio Standards

The repository should always be presentation-ready.

Maintain

- README
- LICENSE
- Screenshots
- Changelog
- Release Notes

The commit history should clearly demonstrate project evolution.

---

# Documentation Workflow

Whenever implementation changes

Update

```
progress-tracker.md
```

Whenever reusable UI changes

Update

```
ui-registry.md
```

Whenever architecture changes

Update

```
architecture.md
```

Whenever project scope changes

Update

```
project-overview.md
```

Documentation and code must always remain synchronized.

---

# Protected Rules

Never

- Commit broken code.
- Commit failing TypeScript.
- Commit failing ESLint.
- Force push to main.
- Rewrite published history.
- Store secrets inside Git.
- Commit `.env` files.
- Commit GitHub OAuth credentials.
- Commit generated build artifacts unless intentionally versioned.

---

# AI Agent Responsibilities

Before implementation

✓ Read all context files

✓ Read this document

✓ Verify Git status

✓ Continue from current progress

During implementation

✓ Create logical commits

✓ Follow branch strategy

✓ Keep history clean

After implementation

✓ Run validation

✓ Update documentation

✓ Commit

✓ Push

✓ Summarize completed work

---

# Definition of Done

A feature is considered complete only when:

✓ Implementation finished

✓ TypeScript passes

✓ ESLint passes

✓ Tests pass (if applicable)

✓ Documentation updated

✓ Progress tracker updated

✓ UI registry updated (if applicable)

✓ Commit created

✓ Feature branch pushed

---

# Final Rule

Git is not just a backup tool.

It is an integral part of the project's architecture, development workflow, and engineering discipline.

Every meaningful change should leave behind a clean, documented, and recoverable Git history.