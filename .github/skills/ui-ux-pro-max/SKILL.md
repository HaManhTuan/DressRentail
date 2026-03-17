---
name: ui-ux-pro-max
description: 'Comprehensive design system guide for web and mobile apps. Use when designing UI/UX, building interfaces, selecting colors/fonts, or implementing design patterns. Provides 67 styles, 96 color palettes, 57 font pairings, 99 UX guidelines across 13 tech stacks.'
argument-hint: 'Describe your product type and design requirements'
user-invocable: true
---

# UI/UX Pro Max

Comprehensive design system research and implementation guide. Generates complete design recommendations based on product type, industry, style preferences, and technology stack.

## When to Use

- **Building new interfaces**: Design landing pages, dashboards, web apps, mobile apps
- **Choosing design systems**: Need colors, typography, patterns for a specific product type
- **Implementing UI/UX**: Add animations, accessibility, best practices to designs
- **Tech stack guidance**: HTML/Tailwind, React, Next.js, Vue, Svelte, Flutter, SwiftUI, etc.
- **Design reviews**: Validate designs against UX guidelines and anti-patterns

## Quick Start

### Step 1: Generate Design System (REQUIRED)

The `--design-system` flag analyzes your requirements and returns complete design recommendations:

```bash
python3 .github/skills/ui-ux-pro-max/scripts/search.py "your product type" --design-system -p "Project Name"
```

**Examples:**
```bash
# E-commerce beauty service
python3 .github/skills/ui-ux-pro-max/scripts/search.py "beauty spa wellness service elegant" --design-system -p "Serenity Spa"

# SaaS dashboard
python3 .github/skills/ui-ux-pro-max/scripts/search.py "fintech dashboard professional secure" --design-system -p "FinanceApp"
```

### Step 2: Search Specific Domains (As Needed)

After getting the design system, use detailed searches for additional guidance:

| Need | Domain | Example |
|------|--------|---------|
| More style options | `style` | `--domain style "glassmorphism dark"` |
| Chart recommendations | `chart` | `--domain chart "real-time analytics"` |
| UX best practices | `ux` | `--domain ux "animation accessibility"` |
| Typography options | `typography` | `--domain typography "elegant luxury serif"` |
| Landing page structure | `landing` | `--domain landing "hero social-proof"` |

```bash
python3 .github/skills/ui-ux-pro-max/scripts/search.py "your keyword" --domain style [-n 10]
```

### Step 3: Stack-Specific Guidelines

Get implementation best practices for your technology stack:

```bash
python3 .github/skills/ui-ux-pro-max/scripts/search.py "layout responsive forms" --stack html-tailwind
```

**Available stacks**: `html-tailwind` (default), `react`, `nextjs`, `vue`, `svelte`, `swiftui`, `react-native`, `flutter`, `shadcn`, `jetpack-compose`

## Complete Workflow Example

**Task**: Build a landing page for a professional beauty service

```bash
# Step 1: Get complete design system
python3 .github/skills/ui-ux-pro-max/scripts/search.py "beauty spa wellness elegant professional" --design-system -p "Serenity Spa"

# Step 2: Get UX guidelines
python3 .github/skills/ui-ux-pro-max/scripts/search.py "animation accessibility" --domain ux

# Step 3: Get Tailwind implementation guidance
python3 .github/skills/ui-ux-pro-max/scripts/search.py "hero responsive gallery contact" --stack html-tailwind

# Step 4: Implement the design using recommendations
```

## Available Domains

- **product**: Product recommendations (SaaS, e-commerce, service, healthcare, etc.)
- **style**: UI patterns (glassmorphism, minimal, dark mode, brutalism, etc.)
- **typography**: Font pairings and recommendations
- **color**: Color palettes by industry/product type
- **landing**: Landing page structure and CTA strategies
- **chart**: Chart types and visualization recommendations
- **ux**: Best practices, animations, accessibility, anti-patterns
- **react**: React/Next.js performance patterns
- **web**: Web accessibility and interface guidelines

## Features

✅ **Design System Generation**: Complete style guide in one command  
✅ **Master + Overrides Pattern**: Persist design rules with page-specific overrides  
✅ **Priority-Based Search**: Get top recommendations ranked by relevance  
✅ **Multi-Stack Support**: 13 technology stacks with implementation guidance  
✅ **Anti-Pattern Detection**: What to avoid in your design  
✅ **Reasoning Included**: Why each recommendation matches your requirements  

## Prerequisites

- Python 3.7+ installed
- Run `python3 --version` to verify

See [full documentation](./PROMPT.md) for complete reference.
