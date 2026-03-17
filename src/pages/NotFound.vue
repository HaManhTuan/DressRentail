<template>
  <div class="flex flex-col items-center justify-center min-h-[50vh] text-center animate-fade-in">
    <div class="mb-8">
      <div class="text-6xl mb-4">404</div>
      <h1 class="text-4xl font-bold text-gray-900 mb-2">Page Not Found</h1>
      <p class="text-gray-600 text-lg mb-8">
        We're sorry, the page you're looking for doesn't exist.
      </p>
      <RouterLink
        to="/"
        class="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-smooth"
      >
        Go Back Home
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
