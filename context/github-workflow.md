# GitHub Workflow

## Purpose

This document defines how the LeetSync project should be managed and presented on GitHub.

Its goal is to ensure the repository remains professional, well-documented, and portfolio-ready throughout development.

This document focuses on **repository management**, while `git-workflow.md` focuses on **version control**.

Every AI agent must follow this workflow when interacting with GitHub.

---

# Repository Goals

The GitHub repository should:

* Demonstrate professional software engineering practices.
* Tell a clear development story.
* Be easy for recruiters and developers to understand.
* Contain complete documentation.
* Be maintained consistently.

Every commit, release, and document should improve the repository's quality.

---

# Repository Structure

The repository should maintain a clean top-level structure.

```text
.
├── src/
├── public/
├── docs/
├── screenshots/
├── .github/
├── context/
├── README.md
├── LICENSE
├── CHANGELOG.md
├── CONTRIBUTING.md
├── package.json
└── ...
```

Avoid unnecessary files in the repository root.

---

# Branch Workflow

Protected Branch

```
main
```

Development Branches

```
feature/*
fix/*
docs/*
refactor/*
release/*
test/*
```

Never commit unfinished work directly to `main`.

---

# Pull Request Workflow

Every completed feature should follow this flow.

```
Feature Branch

↓

Push

↓

Review

↓

Address Feedback

↓

Merge

↓

Delete Branch
```

Never merge code that has not been reviewed or validated.

---

# Pull Request Template

Every Pull Request should include:

## Summary

Describe the feature or fix.

---

## Motivation

Explain why the change was needed.

---

## Changes

List the major implementation changes.

---

## Testing

Describe how the feature was verified.

---

## Screenshots

Include UI screenshots when applicable.

---

## Documentation

List updated documentation files.

---

## Checklist

* [ ] TypeScript passes
* [ ] ESLint passes
* [ ] Documentation updated
* [ ] Progress tracker updated
* [ ] UI Registry updated (if applicable)

---

# GitHub Issues

Use Issues to track work.

Issue Types

* Feature
* Bug
* Enhancement
* Documentation
* Refactor
* Chore

Every issue should include:

* Description
* Expected outcome
* Acceptance criteria
* Labels

---

# Labels

Recommended labels

```
feature

bug

enhancement

documentation

refactor

performance

security

ui

backend

extension

github

leetcode

good first issue

help wanted

high priority

medium priority

low priority
```

---

# Milestones

Use milestones to group features.

Recommended milestones

```
Project Foundation

GitHub Authentication

Repository Configuration

LeetCode Detection

GitHub Sync

Dashboard

Settings

Testing

MVP Release
```

---

# Releases

Every stable version should have a GitHub Release.

Release notes should include:

* Highlights
* New Features
* Bug Fixes
* Breaking Changes
* Upgrade Notes

---

# Semantic Versioning

Use Semantic Versioning.

```
v0.1.0

Project Setup

↓

v0.2.0

Authentication

↓

v0.3.0

Repository Settings

↓

v0.4.0

LeetCode Detection

↓

v0.5.0

GitHub Synchronization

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

# README Standards

The README should always remain current.

Required sections

* Project Overview
* Features
* Screenshots
* Tech Stack
* Installation
* Configuration
* Usage
* Folder Structure
* Architecture
* Roadmap
* Contributing
* License

Whenever functionality changes, update the README.

---

# Screenshots

Maintain a dedicated

```
screenshots/
```

directory.

Include images for:

* Popup
* Dashboard
* Login
* Repository Settings
* Successful Sync
* Error States

Use meaningful filenames.

Example

```
dashboard-dark.png

login-screen.png

sync-success.png
```

---

# GIF Demonstrations

For major releases, include GIFs showing:

* Installation
* GitHub Login
* Repository Setup
* Automatic Synchronization

Keep GIFs short and focused.

---

# CHANGELOG

Maintain a

```
CHANGELOG.md
```

using chronological entries.

Example

```
## v0.5.0

### Added

Automatic GitHub synchronization

### Fixed

OAuth refresh issue

### Changed

Improved repository selection
```

---

# LICENSE

Always include an open-source license.

Recommended

MIT License

Do not remove or modify the license without explicit approval.

---

# CONTRIBUTING

Maintain a

```
CONTRIBUTING.md
```

including:

* Setup instructions
* Coding standards
* Branch strategy
* Commit conventions
* Pull request process

---

# Repository Description

Keep the GitHub repository description concise.

Example

```
A modern browser extension that automatically syncs accepted LeetCode solutions to GitHub.
```

---

# Repository Topics

Recommended topics

```
browser-extension

wxt

react

typescript

leetcode

github

automation

developer-tools

tailwindcss

zustand

chrome-extension
```

---

# GitHub Actions (Future)

After MVP, introduce GitHub Actions for:

* TypeScript validation
* ESLint
* Unit tests
* Build verification
* Release automation

Do not add CI/CD until the MVP foundation is stable.

---

# Documentation Policy

Whenever implementation changes:

Update:

* README.md
* CHANGELOG.md (for releases)
* Relevant context files

Documentation should never lag behind implementation.

---

# Portfolio Standards

The repository should always be suitable for public viewing.

Maintain:

* Clean commit history
* Professional documentation
* Consistent naming
* Clear screenshots
* Well-defined releases

Avoid unfinished or placeholder content on the default branch.

---

# AI Agent Responsibilities

When interacting with GitHub:

1. Keep documentation current.
2. Update screenshots when UI changes significantly.
3. Maintain release notes.
4. Follow the branch workflow.
5. Preserve a clean commit history.
6. Ensure the repository remains portfolio-ready.

---

# Definition of a Portfolio-Ready Repository

A repository is considered portfolio-ready when it includes:

* Complete README
* Clear architecture
* Installation guide
* Screenshots
* Changelog
* License
* Meaningful commit history
* Tagged releases
* Organized folder structure
* Accurate documentation

---

# Final Rule

GitHub is more than a code host.

It is the public face of the project.

Every contribution should improve the repository's quality, readability, and professionalism for future collaborators, recruiters, and developers.
