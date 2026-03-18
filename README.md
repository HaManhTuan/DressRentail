# Vue 3 + TypeScript + Tailwind CSS Boilerplate

A modern, production-ready boilerplate for building web applications with Vue 3, TypeScript, and Tailwind CSS with built-in animations.

## Features

✨ **Vue 3** - Latest Vue composition API  
📘 **TypeScript** - Full type safety  
🎨 **Tailwind CSS** - Utility-first styling with custom animations  
⚡ **Vite** - Lightning-fast build tool  
🚀 **Vercel Ready** - Pre-configured for Vercel deployment  
🎬 **Animations** - Built-in animation utilities  
🗄️ **Supabase** - Typed client, auth composables, DB types (project: DressRental)

## Supabase

Project dùng Supabase **DressRental** (`axszosvzxxuzciukyigq`). Cấu hình env theo [docs/SUPABASE_SETUP.md](docs/SUPABASE_SETUP.md).

- Client: `import { supabase } from '@/lib/supabase'`
- Auth: `import { useAuth } from '@/composables/useAuth'`

## Project Structure

```
vue-app/
├── src/
│   ├── components/          # Vue components
│   │   ├── FeatureCard.vue
│   │   └── StatCard.vue
│   ├── styles/
│   │   └── main.css         # Tailwind imports
│   ├── utils/               # Utility functions
│   ├── App.vue              # Root component
│   └── main.ts              # Application entry point
├── index.html
├── package.json
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.ts       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
├── vercel.json              # Vercel deployment config
└── README.md                # This file
```

## Installation

1. Navigate to the project directory:

```bash
cd vue-app
```

2. Install dependencies:

```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Build

Build for production:

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

## Preview

Preview the production build locally:

```bash
npm run preview
```

## Animation Classes

Pre-configured animation utilities (available in Tailwind):

### Fade Animations

- `animate-fade-in` - Fade in effect
- `animate-fade-out` - Fade out effect
- `animate-fade-in-up` - Fade in from bottom
- `animate-fade-in-down` - Fade in from top

### Slide Animations

- `animate-slide-in-right` - Slide from right
- `animate-slide-in-left` - Slide from left
- `animate-slide-in-up` - Slide from bottom
- `animate-slide-in-down` - Slide from top

### Scale Animations

- `animate-scale-in` - Scale in effect
- `animate-scale-bounce` - Scale with bounce

### Rotate Animations

- `animate-spin-slow` - Slow rotation
- `animate-pulse-slow` - Slow pulse

### Transitions

- `transition-smooth` - Smooth 300ms transition
- `transition-fast` - Fast 150ms transition
- `transition-slow` - Slow 500ms transition

## Usage Examples

### Using Animations in Components

```vue
<template>
  <div class="animate-fade-in">
    <h1>Welcome</h1>
  </div>

  <button class="animate-bounce">Click Me</button>

  <div class="animate-slide-in-right duration-500">Sliding content</div>
</template>
```

### Stagger Animation with Delay

```vue
<template>
  <div
    v-for="(item, index) in items"
    :key="index"
    class="animate-fade-in-up"
    :style="{ animationDelay: `${index * 0.1}s` }"
  >
    {{ item }}
  </div>
</template>
```

## Deploying to Vercel

### Option 1: Using Vercel CLI

1. Install Vercel CLI:

```bash
npm install -g vercel
```

2. Deploy:

```bash
vercel
```

3. Follow the prompts and your app will be deployed!

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically deploy on each push to main

The `vercel.json` file already contains the correct configuration for automatic builds and deployment.

## TypeScript

This project uses TypeScript with strict mode enabled. All files in `src/` should have proper type annotations.

Run type checking:

```bash
npm run lint
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Getting Started

1. Edit `src/App.vue` to customize your application
2. Add new components in `src/components/`
3. Modify `tailwind.config.ts` to customize theme colors and animations
4. Deploy to Vercel when ready!

## Need Help?

- [Vue 3 Documentation](https://vuejs.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Vite Documentation](https://vitejs.dev/)
- [Vercel Documentation](https://vercel.com/docs)
