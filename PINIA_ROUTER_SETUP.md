# Pinia & Vue Router Setup Guide

This project now includes **Pinia** for state management and **Vue Router** for client-side routing.

## 📁 Project Structure

```
src/
├── pages/                # Route pages
│   ├── Home.vue
│   ├── About.vue
│   ├── Animations.vue
│   └── NotFound.vue
├── router/
│   └── index.ts          # Router configuration
├── stores/
│   ├── app.ts            # App state store
│   └── user.ts           # User state store
├── styles/
│   ├── main.css
│   └── animations/
│       └── common.css    # Common animation utilities
├── components/
│   ├── NavLink.vue
│   ├── FeatureCard.vue
│   └── StatCard.vue
├── App.vue               # Root component with routing
└── main.ts               # Entry point with Pinia & Router
```

## 🎯 Vue Router

### Routes

- `/` - Home page
- `/about` - About page
- `/animations` - Animation showcase
- `/:pathMatch(.*)*` - 404 Not Found page

### Navigation

Use `<RouterLink>` or `<NavLink>` component:

```vue
<NavLink to="/" exact>Home</NavLink>
<NavLink to="/about">About</NavLink>

<!-- Or -->
<RouterLink to="/animations">Animations</RouterLink>
```

### Programmatic Navigation

```typescript
import { useRouter } from 'vue-router'

const router = useRouter()

// Navigate to home
router.push('/')
router.push({ name: 'home' })

// Replace history
router.replace('/about')

// Go back
router.back()
```

### Current Route Info

```typescript
import { useRoute } from 'vue-router'

const route = useRoute()

console.log(route.path)        // Current path
console.log(route.name)        // Route name
console.log(route.params)      // Route parameters
console.log(route.query)       // Query string
console.log(route.meta)        // Meta information
```

## 🏪 Pinia State Management

### Using Stores

```typescript
import { useAppStore } from '@/stores/app'
import { useUserStore } from '@/stores/user'

export default {
  setup() {
    const appStore = useAppStore()
    const userStore = useUserStore()

    return {
      appStore,
      userStore,
    }
  },
}
```

### App Store (`src/stores/app.ts`)

State for global app state:

```typescript
const appStore = useAppStore()

// State
appStore.sidebarOpen      // boolean
appStore.isDarkMode       // boolean

// Actions
appStore.toggleSidebar()  // Toggle sidebar
appStore.toggleDarkMode() // Toggle dark mode
```

### User Store (`src/stores/user.ts`)

State for user authentication:

```typescript
const userStore = useUserStore()

// State
userStore.currentUser     // User | null
userStore.isAuthenticated // boolean

// Actions
userStore.setUser(user)   // Set current user
userStore.logout()        // Clear user data
```

### Create a New Store

```typescript
// src/stores/counter.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)

  const increment = () => {
    count.value++
  }

  const decrement = () => {
    count.value--
  }

  return {
    count,
    increment,
    decrement,
  }
})
```

## 🎬 Animation Classes

### Common Animation Utilities

Located in `src/styles/animations/common.css`:

#### Basic Animations
- `animate-fade-in` - Fade in effect
- `animate-fade-in-up` - Fade in from bottom
- `animate-slide-in-right` - Slide from right
- `animate-scale-in` - Scale in effect
- `animate-bounce` - Bouncing animation
- `animate-spin-slow` - Slow rotation

#### Hover Effects
- `hover-bounce` - Bounce on hover
- `hover-scale` - Scale up on hover
- `hover-lift` - Lift with shadow on hover
- `hover-glow` - Glow effect on hover

#### Transitions
- `transition-smooth` - Smooth 300ms transition
- `transition-fast` - Fast 150ms transition
- `transition-slow` - Slow 500ms transition

#### Delay Modifiers
```html
<!-- Delay animations -->
<div class="animate-fade-in-up animate-delay-100">Content</div>
<div class="animate-fade-in-up animate-delay-200">Content</div>
<div class="animate-fade-in-up animate-delay-300">Content</div>

<!-- Duration modifiers -->
<div class="animate-bounce animate-duration-500">Content</div>
<div class="animate-bounce animate-duration-700">Content</div>
```

#### Stagger List Animation

```vue
<template>
  <ul>
    <li
      v-for="(item, index) in items"
      :key="index"
      class="animate-fade-in-up"
      :style="{ animationDelay: `${index * 0.1}s` }"
    >
      {{ item }}
    </li>
  </ul>
</template>
```

## 🚀 Usage Examples

### Navigation with Stores

```vue
<template>
  <nav>
    <NavLink to="/">Home</NavLink>
    <NavLink to="/about">About</NavLink>
    <button @click="logout">Logout</button>
  </nav>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()

const logout = () => {
  userStore.logout()
  router.push('/')
}
</script>
```

### Animated Route Transitions

```vue
<template>
  <RouterView v-slot="{ Component }">
    <Transition name="fade" mode="out-in">
      <component
        :is="Component"
        :key="$route.fullPath"
        class="animate-fade-in"
      />
    </Transition>
  </RouterView>
</template>
```

### Staggered List with Pinia

```vue
<template>
  <ul>
    <li
      v-for="(item, index) in todoStore.todos"
      :key="item.id"
      class="animate-fade-in-up"
      :style="{ animationDelay: `${index * 0.1}s` }"
    >
      {{ item.text }}
    </li>
  </ul>
</template>

<script setup lang="ts">
import { useTodoStore } from '@/stores/todo'

const todoStore = useTodoStore()
</script>
```

## 🔗 Useful Commands

```bash
# Development
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint
npm run lint:check

# Formatting
npm run format

# Build
npm run build

# Preview production build
npm run preview
```

## 📚 Resources

- [Vue Router Documentation](https://router.vuejs.org/)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Vue 3 Guide](https://vuejs.org/)
- [Tailwind CSS Animation Docs](https://tailwindcss.com/docs/animation)

## ✅ What's New

✅ Vue Router installed and configured  
✅ Pinia stores created (app.ts, user.ts)  
✅ Route pages created (Home, About, Animations, NotFound)  
✅ Navigation component setup  
✅ Common animation utilities defined  
✅ Type-safe routing and state management  
✅ Smooth route transitions  
✅ Ready for deployment  

## 🎉 Next Steps

1. Create additional stores for your app's state
2. Define new routes in `src/router/index.ts`
3. Create new page components in `src/pages/`
4. Use stores and routes throughout your components
5. Deploy to Vercel when ready!
