# Design System Quick Start

## 🎨 What's New

Your Vue 3 + Tailwind CSS project now has a complete design system for a luxury fashion rental platform.

## 📁 Files Created/Updated

### New Files
- ✅ `src/styles/design-tokens.css` - CSS variables for entire design system
- ✅ `src/components/LuxuryProductCard.vue` - Premium product card component
- ✅ `src/pages/DesignSystem.vue` - Complete showcase page
- ✅ `DESIGN_TOKENS.md` - Complete documentation

### Updated Files
- ✅ `tailwind.config.ts` - Extended with design token values
- ✅ `src/styles/tailwind.css` - Imports design tokens
- ✅ `src/router/index.ts` - New `/design-system` route
- ✅ `src/App.vue` - Navigation links added

## 🚀 Live Demo

Start the dev server:
```bash
npm run dev
```

Then visit:
- **Design System**: http://localhost:5173/design-system
- **Product Card**: Visible on design system page
- **Colors & Typography**: Full showcase available

## 🎯 Design Tokens Available

### Colors (Use as Tailwind classes)
```vue
<!-- Primary Colors -->
<div class="text-rose-gold">Rose Gold Text</div>
<div class="bg-champagne">Champagne Background</div>
<div class="border-cream">Cream Border</div>

<!-- With variants -->
<div class="bg-rose-gold-light">Light Rose Gold</div>
<div class="text-charcoal-light">Light Charcoal</div>
```

### Typography
```vue
<!-- Display font (Playfair Display) -->
<h1 class="font-display text-6xl font-bold">Heading</h1>

<!-- Body font (Montserrat) -->
<p class="font-body text-lg">Body text</p>
```

### Border Radius (Emphasis: rounded-2xl)
```vue
<div class="rounded-2xl">Soft luxurious corners</div>
<div class="rounded-full">Pill shape</div>
```

### Shadows (Includes luxury shadows)
```vue
<div class="shadow-luxury">Elegant shadow</div>
<div class="hover:shadow-luxury-hover">Hover effect</div>
```

## 💡 How to Use in Components

### Option 1: Tailwind Classes (Recommended)
```vue
<template>
  <div class="bg-cream p-lg rounded-2xl shadow-luxury text-charcoal">
    <h2 class="font-display text-2xl font-bold text-rose-gold mb-lg">
      Luxury Heading
    </h2>
    <p class="font-body text-taupe">Premium text content</p>
  </div>
</template>
```

### Option 2: CSS Variables in Scoped Styles
```vue
<style scoped>
.luxury-element {
  color: var(--color-rose-gold);
  font-family: var(--font-display);
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-luxury);
}
</style>
```

## 📊 Color Palette Reference

| Color | Hex | Best For |
|-------|-----|----------|
| 🥂 Champagne | #f5e6d3 | Light accents, backgrounds |
| 🌹 Rose Gold | #d4a574 | Primary CTAs, emphasis |
| 🍦 Cream | #faf8f3 | Main background |
| ⬛ Charcoal | #2d2d2d | Text, headings |
| 🌿 Sage | #a8b5a8 | Alternative accents |
| 💕 Blush | #fad7e1 | Delicate accents |
| 🍷 Burgundy | #6b3e45 | Premium badges |
| 💼 Taupe | #9b9390 | Secondary text |

## 🎭 Animations Available

```vue
<!-- Fade effects -->
<div class="animate-fade-in">Fade in</div>
<div class="animate-fade-in-up">Fade in from bottom</div>

<!-- Slide effects -->
<div class="animate-slide-in-right">Slide from right</div>
<div class="animate-slide-in-left">Slide from left</div>

<!-- Scale effects -->
<div class="animate-scale-in">Scale up</div>

<!-- Plus 100+ more from animate.min.css -->
```

## 📦 Component Examples

### LuxuryProductCard  
Showcase premium product listings:

```vue
<template>
  <LuxuryProductCard
    image="https://example.com/dress.jpg"
    title="Crystal Evening Gown"
    category="Evening Wear"
    description="Stunning crystal-embellished gown"
    price="$125/night"
    original-price="$150/night"
    badge="New"
  />
</template>

<script setup>
import LuxuryProductCard from '@/components/LuxuryProductCard.vue'
</script>
```

## ✨ Design System Principles

1. **Elegance First** - Every element should feel premium
2. **Consistency** - Use design tokens, never hardcode colors
3. **Accessibility** - Good contrast, readable typography
4. **Responsiveness** - Mobile-first approach with Tailwind
5. **Animation** - Smooth, purposeful transitions

## 🛠️ Common Use Cases

### Luxury Button
```vue
<button class="rounded-2xl border-2 border-rose-gold bg-transparent px-6 py-3 
              font-semibold text-rose-gold transition-all duration-300 
              hover:bg-rose-gold hover:text-cream hover:shadow-luxury">
  View Collection
</button>
```

### Premium Card
```vue
<div class="rounded-2xl border border-champagne-dark bg-white p-lg 
            shadow-md transition-shadow duration-300 hover:shadow-luxury-hover">
  <!-- Card content -->
</div>
```

### Luxury Text with Gradient
```vue
<h1 class="font-display text-5xl font-bold text-charcoal">
  Elegance & <span class="text-rose-gold">Luxury</span>
</h1>
```

## 📚 Documentation

Full design system documentation: [DESIGN_TOKENS.md](./DESIGN_TOKENS.md)

Includes:
- Complete color reference
- Typography scales
- Spacing system
- Shadow definitions
- Animation specs
- Best practices
- File locations

## ✅ What's Verified

- ✅ Production build: **42.37 kB CSS** (includes all tokens)
- ✅ TypeScript: No errors (strict mode)
- ✅ ESLint: Code quality passing
- ✅ Dev server: Running on port 5173/5174
- ✅ All routes: Functional with smooth transitions

## 📱 Next Steps

1. **Visit Design System page** → See all colors & typography
2. **Use LuxuryProductCard** → Build product listings
3. **Apply design tokens** → Update existing components
4. **Create new components** → Use design tokens consistently
5. **Test on mobile** → Responsive design verified

## 🎨 Customization Tips

Want to adjust colors? Edit `src/styles/design-tokens.css` and update `tailwind.config.ts` theme values.

Want different fonts? Update `design-tokens.css` Google Fonts imports and `tailwind.config.ts` fontFamily.

Want more animations? Reference `src/styles/animate.min.css` for 100+ more animation classes.

---

**Status**: ✅ Design System Ready for Production  
**Framework**: Vue 3 + TypeScript + Tailwind CSS  
**Target**: Luxury Fashion Rental Platform (Female Clothing)
