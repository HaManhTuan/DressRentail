# Navbar Component - Glassmorphism Design

## Overview

A premium, luxury-themed navigation bar component built with Vue 3, TypeScript, and Tailwind CSS. Features advanced glassmorphism design with smooth scroll detection, responsive layout, and elegant hover animations.

## Features

### 🎨 Design
- **Glassmorphism**: Transparent background with `backdrop-blur` effect
- **Responsive Layout**: Desktop and mobile-optimized navigation
- **Scroll Detection**: Navbar shrinks and increases blur on scroll
- **Design Token Integration**: Uses luxury color palette (Rose Gold, Champagne, Charcoal)

### ⚡ Interactions
- **Center Logo**: Clickable brand logo with scale hover effect
- **Left Menu**: Product, Collections, Pricing navigation items
- **Right Icons**: Search, User account, Shopping cart
- **Underline Animation**: Menu items animate underline from center outward
- **Mobile Menu**: Slide-down menu for small screens
- **Search Bar**: Expandable search functionality

### 🎯 Advanced Features
- Smooth scroll-based navbar height transition
- Badge indicator on cart icon
- Search input with enter key support
- Focus management for accessibility
- Mobile menu with smooth animations

## Component Structure

```
Navbar.vue
├── Fixed positioning at top with z-40
├── Desktop Navigation (hidden on mobile)
│   ├── Left Menu Items (3 items)
│   ├── Center Logo (brand)
│   └── Right Icons (3 icons + mobile toggle)
├── Mobile Menu (hidden on desktop)
└── Search Bar (expandable)
```

## Menu Items

### Left Menu
- **Sản phẩm** (Products) → `/products`
- **Bộ sưu tập** (Collections) → `/collections`
- **Giá thuê** (Pricing) → `/pricing`

### Right Icons
- **Search Icon** (🔍) → Open search bar
- **User Icon** (👤) → Navigate to `/account`
- **Cart Icon** (🛒) → Navigate to `/cart` + badge count

## Styling Details

### Colors (Design Tokens)
- **Background**: `champagne-light/50` → `champagne/70` (on scroll)
- **Text**: `charcoal` (primary), `taupe` (secondary)
- **Accent**: `rose-gold` (hover, active states)
- **Border**: `champagne-dark/20` (dividers)

### Glassmorphism Effect
```css
backdrop-blur-sm  /* Default */
backdrop-blur-md  /* On scroll */
background: champagne-light/50  /* Transparent with color tint */
```

### Animations
1. **Underline from Center**: 
   - Expand from center on hover
   - 300ms duration with cubic-bezier easing
   - Rose gold gradient color

2. **Scroll Effect**:
   - Height: `py-4` → `py-2` on scroll
   - Blur: `backdrop-blur-sm` → `backdrop-blur-md` on scroll
   - Duration: 300ms smooth transition

3. **Mobile Menu**:
   - Fade in from top with `animate-fade-in-down`
   - Smooth expansion on toggle

4. **Search Bar**:
   - Slide in/out animation
   - Auto-focus on input field

## Usage

### Basic Integration
The Navbar is already integrated into `App.vue`:

```vue
<template>
  <div>
    <Navbar />
    <!-- Page content here -->
  </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
</script>
```

The Navbar handles its own routing and includes a spacer beneath to account for fixed positioning.

### Customizing Menu Items

To change menu items, edit the `leftMenuItems` array in `Navbar.vue`:

```typescript
const leftMenuItems = [
  {
    id: 1,
    label: 'Sản phẩm',  // Display label
    href: '/products'   // Route path
  },
  // ... more items
]
```

### Customizing Cart Count

Update the `cartCount` ref in `Navbar.vue`:

```typescript
const cartCount = ref(3)  // Shows badge with number
```

### Styling Customization

#### Change brand name colors:
```vue
<h1 class="font-display text-2xl sm:text-3xl font-bold text-charcoal">
  <span class="text-rose-gold">Elegance</span> Rentals
</h1>
```

#### Modify glassmorphism intensity:
```vue
<!-- Change backdrop-blur values -->
:class="[
  isScrolled 
    ? 'backdrop-blur-lg'      // Stronger blur
    : 'backdrop-blur-sm'      // Lighter blur
]"
```

#### Adjust scroll detection threshold:
```typescript
const handleScroll = () => {
  isScrolled.value = window.scrollY > 20  // Change from 10 to 20
}
```

## Child Components

### NavMenuItem.vue
Reusable menu item component with underline animation:

```vue
<NavMenuItem
  label="Product"
  href="/products"
/>
```

**Features**:
- Automatic active state (with `router-link-active`)
- Underline animation from center
- Text color transitions on hover/active
- Uppercase tracking styling

**Props**:
- `label` (string): Menu item text
- `href` (string): Route path

## Responsive Behavior

### Desktop (md and up)
- Full horizontal menu visible
- All 3 right icons always visible
- Mobile toggle button hidden
- Search bar expandable below navbar

### Mobile (below md)
- Menu items hidden in navbar
- Mobile menu toggle button visible
- Menu items slide down on toggle
- Search bar expandable
- Cart icon still shows badge count
- Icons remain visible (search, user, cart)

## Accessibility Features

- Proper `aria-label` attributes on buttons
- Focus management (auto-focus search input)
- Semantic HTML structure
- Keyboard navigable menu items
- Backdrop blur doesn't affect readability

## TypeScript Support

Full TypeScript support with proper typing:

```typescript
interface MenuItem {
  id: number
  label: string
  href: string
}

// State with proper types
const isScrolled = ref<boolean>(false)
const searchQuery = ref<string>('')
const cartCount = ref<number>(3)
```

## Performance Considerations

- **Scroll Event Debouncing**: Uses browser's native scroll listener (already optimized)
- **Transition Duration**: 300ms for smooth but responsive animations
- **CSS-Based Animations**: Using `transition` for 60fps performance
- **Lazy Component Loading**: Pages loaded via router lazy imports

## Related Pages

The Navbar links to these Vue pages:

| Route | Component | Purpose |
|-------|-----------|---------|
| `/products` | Products.vue | Browse luxury fashion items |
| `/collections` | Collections.vue | View curated collections |
| `/pricing` | Pricing.vue | View rental pricing tiers |
| `/search` | Search.vue | Display search results |
| `/cart` | Cart.vue | Shopping cart |
| `/account` | Account.vue | User profile & settings |

## Design System Integration

Uses CSS custom properties from `design-tokens.css`:

```css
/* Colors */
--color-champagne: #f5e6d3
--color-rose-gold: #d4a574
--color-charcoal: #2d2d2d
--color-taupe: #9b9390

/* Typography */
--font-display: 'Playfair Display', serif
--font-body: 'Montserrat', sans-serif

/* Shadow & Effects */
--shadow-luxury: 0 15px 40px -10px rgba(212, 165, 116, 0.2)
--shadow-luxury-hover: 0 25px 50px -12px rgba(212, 165, 116, 0.3)
```

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers
- ⚠️ IE 11 (requires polyfills for CSS variables)

## Future Enhancements

Potential improvements:
- [ ] Submenu support for product categories
- [ ] Notification bell with dropdown
- [ ] Language switcher
- [ ] Wishlist heart icon
- [ ] Account dropdown menu
- [ ] Dark mode toggle
- [ ] Sticky header variants

## Troubleshooting

### Navbar overlapping content
Ensure your main content has appropriate margin/padding-top:
```vue
<div class="pt-20"><!-- or use the built-in spacer --></div>
```

### Search dropdown not appearing
Check that you have a route handler for `/search` page

### Mobile menu not working
Verify mobile toggle button is visible on screens < md breakpoint

### Animation stutter
Clear browser cache and check if hardware acceleration is enabled in DevTools

---

**Version**: 1.0  
**Last Updated**: March 2026  
**Framework**: Vue 3 + TypeScript + Tailwind CSS  
**Design Pattern**: Glassmorphism + Luxury Aesthetic
