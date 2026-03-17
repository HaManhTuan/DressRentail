<template>
  <div class="space-y-8">
    <!-- Introduction -->
    <div class="bg-white rounded-lg shadow-lg p-8 animate-fade-in-up">
      <h2 class="text-3xl font-bold text-gray-900 mb-4">About This Project</h2>
      <p class="text-gray-600 text-lg mb-4">
        This is a complete, production-ready boilerplate for Vue 3 applications with modern tooling
        and best practices built-in.
      </p>
      <p class="text-gray-600 text-lg">
        It demonstrates how to properly structure a Vue 3 application with TypeScript, state
        management (Pinia), routing (Vue Router), and professional styling.
      </p>
    </div>

    <!-- Tech Stack -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div class="bg-white rounded-lg shadow-lg p-8 animate-fade-in-up animate-delay-100">
        <h3 class="text-2xl font-bold text-gray-900 mb-4">Frontend Stack</h3>
        <ul class="space-y-3 text-gray-600">
          <li class="flex items-center gap-3">
            <svg class="h-5 w-5 shrink-0 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            Vue 3 with Composition API
          </li>
          <li class="flex items-center gap-3">
            <svg class="h-5 w-5 shrink-0 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            TypeScript for type safety
          </li>
          <li class="flex items-center gap-3">
            <svg class="h-5 w-5 shrink-0 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            Vue Router for client-side routing
          </li>
          <li class="flex items-center gap-3">
            <svg class="h-5 w-5 shrink-0 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            Pinia for state management
          </li>
        </ul>
      </div>

      <div class="bg-white rounded-lg shadow-lg p-8 animate-fade-in-up animate-delay-200">
        <h3 class="text-2xl font-bold text-gray-900 mb-4">Development Tools</h3>
        <ul class="space-y-3 text-gray-600">
          <li class="flex items-center gap-3">
            <svg class="h-5 w-5 shrink-0 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            Vite for blazing fast builds
          </li>
          <li class="flex items-center gap-3">
            <svg class="h-5 w-5 shrink-0 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            Tailwind CSS for styling
          </li>
          <li class="flex items-center gap-3">
            <svg class="h-5 w-5 shrink-0 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            ESLint & Prettier for code quality
          </li>
          <li class="flex items-center gap-3">
            <svg class="h-5 w-5 shrink-0 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            Vercel-ready configuration
          </li>
        </ul>
      </div>
    </div>

    <!-- Getting Started -->
    <div class="bg-white rounded-lg shadow-lg p-8 animate-fade-in-up animate-delay-300">
      <h3 class="text-2xl font-bold text-gray-900 mb-4">Key Features</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 class="font-semibold text-gray-900 mb-2">Built-in Animations</h4>
          <p class="text-gray-600">
            Tailwind animations with custom utilities and stagger delays for smooth transitions.
          </p>
        </div>
        <div>
          <h4 class="font-semibold text-gray-900 mb-2">📱 Fully Responsive</h4>
          <p class="text-gray-600">
            Mobile-first design that adapts perfectly to all screen sizes.
          </p>
        </div>
        <div>
          <h4 class="font-semibold text-gray-900 mb-2">🔒 Type Safe</h4>
          <p class="text-gray-600">
            Full TypeScript support with strict mode enabled for maximum safety.
          </p>
        </div>
        <div>
          <h4 class="font-semibold text-gray-900 mb-2">⚡ Performance Optimized</h4>
          <p class="text-gray-600">
            Lazy-loaded routes and optimized components for fast page loads.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// About page
</script>
