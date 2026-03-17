<template>
  <div
    class="bg-white rounded-2xl shadow-md p-6 transition-shadow duration-200 hover:shadow-luxury border border-champagne-dark/10"
    :style="delay > 0 ? { animationDelay: `${delay * 0.1}s` } : undefined"
    :class="delay > 0 ? 'animate-fade-in-up' : ''"
  >
    <div class="mb-3 flex h-10 w-10 items-center justify-center text-rose-gold" aria-hidden="true">
      <!-- Lightning (Vue / fast) -->
      <svg v-if="icon === 'lightning'" class="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
      <!-- Book (TypeScript / docs) -->
      <svg v-else-if="icon === 'book'" class="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
      <!-- Palette (Tailwind / design) -->
      <svg v-else-if="icon === 'palette'" class="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4m0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    </div>
    <h3 class="text-xl font-bold text-charcoal mb-2 font-display">{{ title }}</h3>
    <p class="text-taupe font-body">{{ description }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string
  description: string
  icon: string
  delay?: number
}

withDefaults(defineProps<Props>(), {
  delay: 0,
})
</script>

<style scoped>
/* Scoped styles for this component */
</style>
