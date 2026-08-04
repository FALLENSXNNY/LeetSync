# UI Tokens

## Purpose

This document defines the global design tokens for the project.

Every color, spacing value, typography rule, border radius, animation, and shadow must originate from this file.

Never hardcode visual values anywhere in the application.

All components must reference these tokens.

---

# Design Philosophy

The UI should feel:

- Modern
- Professional
- Minimal
- Developer-focused
- Clean
- Accessible

Inspired by:

- GitHub
- Raycast
- Vercel
- Linear

---

# Color System

## Primary

```css
--color-primary: #2563eb;
--color-primary-hover: #1d4ed8;
--color-primary-light: #3b82f6;
```

---

## Background

```css
--color-bg: #0d1117;
--color-bg-secondary: #161b22;
--color-bg-tertiary: #21262d;
```

---

## Surface

```css
--color-surface: #161b22;
--color-surface-hover: #1f2937;
```

---

## Border

```css
--color-border: #30363d;
--color-border-light: #3d444d;
```

---

## Text

```css
--color-text-primary: #f0f6fc;
--color-text-secondary: #8b949e;
--color-text-muted: #6e7681;
```

---

## Success

```css
--color-success: #238636;
--color-success-light: #2ea043;
```

---

## Error

```css
--color-error: #da3633;
--color-error-light: #f85149;
```

---

## Warning

```css
--color-warning: #d29922;
```

---

## Info

```css
--color-info: #1f6feb;
```

---

# Difficulty Colors

Easy

```css
--difficulty-easy: #22c55e;
```

Medium

```css
--difficulty-medium: #f59e0b;
```

Hard

```css
--difficulty-hard: #ef4444;
```

---

# Typography

Primary Font

```
Inter
```

Fallback

```
system-ui
```

Code Font

```
JetBrains Mono
```

Fallback

```
monospace
```

---

# Font Sizes

```css
--text-xs: 12px;
--text-sm: 14px;
--text-md: 16px;
--text-lg: 18px;
--text-xl: 20px;
--text-2xl: 24px;
--text-3xl: 30px;
```

---

# Font Weight

```css
--font-regular: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

---

# Line Heights

```css
--leading-tight: 1.2;
--leading-normal: 1.5;
--leading-relaxed: 1.75;
```

---

# Border Radius

```css
--radius-sm: 6px;
--radius-md: 10px;
--radius-lg: 14px;
--radius-xl: 18px;
--radius-full: 999px;
```

---

# Shadows

Small

```css
--shadow-sm:
0 1px 2px rgba(0,0,0,.15);
```

Medium

```css
--shadow-md:
0 8px 24px rgba(0,0,0,.25);
```

Large

```css
--shadow-lg:
0 16px 48px rgba(0,0,0,.35);
```

---

# Spacing Scale

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;
```

---

# Component Heights

```css
--input-height: 42px;
--button-height: 42px;
--card-padding: 20px;
```

---

# Z Index

```css
--z-dropdown: 100;
--z-modal: 500;
--z-toast: 1000;
--z-tooltip: 1500;
```

---

# Animation Duration

Fast

```css
--duration-fast: 150ms;
```

Normal

```css
--duration-normal: 250ms;
```

Slow

```css
--duration-slow: 350ms;
```

---

# Animation Curves

```css
--ease-standard:
cubic-bezier(.4,0,.2,1);

--ease-emphasis:
cubic-bezier(.2,.8,.2,1);
```

---

# Blur

```css
--blur-sm: 8px;
--blur-md: 12px;
--blur-lg: 20px;
```

---

# Opacity

```css
--opacity-disabled: .5;
--opacity-muted: .75;
```

---

# Breakpoints

```css
--popup-width: 380px;
--popup-height: 600px;
```

---

# Icon Sizes

```css
--icon-sm: 16px;
--icon-md: 20px;
--icon-lg: 24px;
--icon-xl: 32px;
```

---

# Transition Rules

Default

```css
transition:
all var(--duration-fast)
var(--ease-standard);
```

---

# Accessibility

Minimum text contrast:

WCAG AA

Minimum touch target:

44px

Focus rings:

Always visible

Never remove focus outlines.

---

# AI Agent Rules

Before introducing a new visual value:

1. Check if a token already exists.
2. Reuse existing tokens whenever possible.
3. If a new token is necessary, add it here first.
4. Never hardcode colors, spacing, typography, radius, or shadows inside components.

---

# Document Ownership

This file is the single source of truth for all design tokens.

Every visual value in the project must originate from this document.