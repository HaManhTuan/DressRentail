# Design Tokens - Luxury Fashion Rental

## Overview

This design system provides a comprehensive set of CSS variables and utilities for building a luxury fashion rental platform. The system emphasizes elegance, premium aesthetics, and a refined user experience tailored for high-end women's fashion rental.

## Color Palette

### Primary Colors

| Color | Hex Code | Usage | CSS Variable |
|-------|----------|-------|--------------|
| **Champagne** | `#f5e6d3` | Light backgrounds, subtle accents | `--color-champagne` |
| **Rose Gold** | `#d4a574` | Primary accent, luxury elements, CTAs | `--color-rose-gold` |
| **Cream** | `#faf8f3` | Main background | `--color-cream` |
| **Charcoal** | `#2d2d2d` | Text, headings | `--color-charcoal` |

### Secondary Colors

| Color | Hex Code | Usage | CSS Variable |
|-------|----------|-------|--------------|
| **Taupe** | `#9b9390` | Secondary text, muted accents | `--color-taupe` |
| **Sage** | `#a8b5a8` | Calm accents, alternative CTAs | `--color-sage` |
| **Blush** | `#fad7e1` | Delicate accents, special events | `--color-blush` |
| **Burgundy** | `#6b3e45` | Premium/exclusive markers | `--color-burgundy` |
| **Ivory** | `#f9f6f1` | Off-white backgrounds | `--color-ivory` |

## Typography

### Font Families

```css
--font-display: 'Playfair Display', serif;  /* Headings, premium elements */
--font-body: 'Montserrat', sans-serif;       /* Body text, UI elements */
```

### Font Sizes

- **Display**: `6xl, 5xl, 4xl` (headings)
- **Body**: `2xl, lg, base, sm, xs` (content)
- **Weights**: `light (300), normal (400), semibold (600), bold (700)`

## Spacing System

```css
--spacing-xs: 0.25rem     /* 4px */
--spacing-sm: 0.5rem      /* 8px */
--spacing-md: 1rem        /* 16px */
--spacing-lg: 1.5rem      /* 24px */
--spacing-xl: 2rem        /* 32px */
--spacing-2xl: 2.5rem     /* 40px */
--spacing-3xl: 3rem       /* 48px */
--spacing-4xl: 4rem       /* 64px */
```

## Border Radius

```css
--radius-sm: 0.375rem    /* 6px */
--radius-md: 0.5rem      /* 8px */
--radius-lg: 1rem        /* 16px */
--radius-xl: 1.5rem      /* 24px */
--radius-2xl: 2rem       /* 32px - Primary choice for luxury look */
--radius-full: 9999px    /* Full pill shape */
```

## Shadows

```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05)
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1)
--shadow-luxury: 0 15px 40px -10px rgba(212, 165, 116, 0.2)
--shadow-luxury-hover: 0 25px 50px -12px rgba(212, 165, 116, 0.3)
```

## Transitions

```css
--duration-fast: 150ms
--duration-normal: 300ms
--duration-slow: 500ms
```

## Using Design Tokens

### In CSS

```css
.luxury-card {
  color: var(--color-charcoal);
  font-family: var(--font-display);
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-luxury);
  padding: var(--spacing-lg);
}
```

### In Vue Components with Tailwind

```vue
<template>
  <div class="bg-champagne p-lg rounded-2xl shadow-luxury text-charcoal font-display">
    Luxury Fashion Rental
  </div>
</template>
```

### Color Variants in Tailwind

```vue
<!-- Primary colors -->
<div class="bg-champagne text-rose-gold border-cream">Rose Gold Text</div>

<!-- Color variants -->
<div class="bg-rose-gold-light text-charcoal-light">Lighter variant</div>

<!-- Shadows -->
<div class="shadow-luxury hover:shadow-luxury-hover">Hover effect</div>
```

## Component Examples

### LuxuryProductCard

A premium product card component showcasing the design system:

```vue
<LuxuryProductCard
  image="https://example.com/image.jpg"
  title="Crystal Evening Gown"
  category="Evening Wear"
  description="Stunning crystal-embellished gown"
  price="$125/night"
  original-price="$150/night"
  badge="New"
/>
```

**Props:**
- `image` (string): Product image URL
- `title` (string): Product name
- `category` (string): Product category
- `description` (string): Short product description
- `price` (string): Rental price
- `originalPrice` (string, optional): Original price for discounts
- `badge` (string, optional): Badge text (e.g., "New", "Premium")

## Animation Classes

Smooth, elegant animations available:

- `animate-fade-in` - Fade in effect (0.3s)
- `animate-fade-in-up` - Fade in from bottom (0.5s)
- `animate-fade-in-down` - Fade in from top (0.5s)
- `animate-slide-in-right` - Slide in from right (0.4s)
- `animate-slide-in-left` - Slide in from left (0.4s)
- `animate-scale-in` - Scale up effect (0.3s)

Plus 100+ additional animations from `animate.min.css`

## Design System Page

View the complete design system at `/design-system` route:
- Color palette showcase
- Typography examples
- Component previews
- Available utilities
- CSS variable reference

## Best Practices

### Color Usage

1. **Primary CTA buttons** → Rose Gold (`--color-rose-gold`)
2. **Headings** → Charcoal (`--color-charcoal`) with Playfair Display
3. **Body text** → Taupe (`--color-taupe`) for secondary text
4. **Backgrounds** → Cream (`--color-cream`) as main, Champagne for highlights
5. **Links/Hovers** → Rose Gold with smooth transitions

### Typography

1. **Headings (h1-h3)** → Playfair Display, bold weight, Large sizes
2. **Subheadings** → Playfair Display, medium weight
3. **Body text** → Montserrat, regular weight
4. **Captions/Labels** → Montserrat, small size, taupe color

### Spacing

Use spacing system consistently:
- Cards: `pb-lg` or `p-xl`
- Sections: gap patterns from `spacing` system
- Breathing room: Never less than `spacing-md`

### Border Radius

- Default for cards/buttons: `rounded-2xl`
- Pill shapes (badges): `rounded-full`
- Subtle (inputs): `rounded-lg`

## Tailwind Configuration

The design tokens are extended in `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      champagne: { DEFAULT, dark, light },
      'rose-gold': { DEFAULT, light, dark },
      // ... more colors
    },
    fontFamily: {
      display: ["'Playfair Display'", 'serif'],
      body: ["'Montserrat'", 'sans-serif'],
    },
    borderRadius: {
      '2xl': '2rem',
      // ... more radius values
    },
    // ... more extensions
  }
}
```

## Files

- **Design Tokens Definition**: `src/styles/design-tokens.css`
- **Tailwind Config**: `tailwind.config.ts`
- **Component Examples**: `src/components/LuxuryProductCard.vue`
- **Showcase Page**: `src/pages/DesignSystem.vue`

## Accessing Design Tokens

1. **In Vue templates**: Use Tailwind classes directly
   ```vue
   <div class="bg-champagne text-rose-gold rounded-2xl">...</div>
   ```

2. **In scoped styles**: Use CSS variables
   ```vue
   <style scoped>
   .element {
     color: var(--color-rose-gold);
     border-radius: var(--radius-2xl);
   }
   </style>
   ```

3. **Globally**: CSS variables available in `document.documentElement`
   ```javascript
   getComputedStyle(document.documentElement)
     .getPropertyValue('--color-rose-gold')
   ```

## Extending the Design System

To add new tokens:

1. Add CSS variables to `src/styles/design-tokens.css`
2. Extend `tailwind.config.ts` theme with new values
3. Document in this file
4. Update examples/components

## Typography Scale

| Selector | Font Family | Size | Weight | Use Case |
|----------|------------|------|--------|----------|
| h1 | Playfair Display | 6xl | bold | Page headings |
| h2 | Playfair Display | 5xl | bold | Section headings |
| h3 | Playfair Display | 4xl | bold | Subsections |
| .subtitle | Playfair Display | 2xl | semibold | Hero subtitles |
| p | Montserrat | lg | regular | Body text |
| .caption | Montserrat | sm | regular | Image captions |
| .label | Montserrat | xs | semibold | Form labels |

---

**Created**: Design System v1.0  
**Framework**: Vue 3 + Tailwind CSS  
**Target**: Luxury Fashion Rental Platform
