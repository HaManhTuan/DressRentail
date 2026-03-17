<template>
  <div class="space-y-6" aria-hidden="true">
    <!-- Header skeleton -->
    <div class="space-y-3">
      <div class="h-3 w-24 rounded-full bg-skeleton-base skeleton-shimmer" />
      <div class="h-8 w-1/2 rounded-full bg-skeleton-base skeleton-shimmer" />
      <div class="h-4 w-1/3 rounded-full bg-skeleton-base skeleton-shimmer" />
    </div>

    <!-- Content blocks -->
    <div class="space-y-4">
      <div class="h-32 rounded-3xl bg-skeleton-base skeleton-shimmer" />
      <div class="h-40 rounded-3xl bg-skeleton-base skeleton-shimmer" />
      <div class="grid gap-4 md:grid-cols-2">
        <div class="h-40 rounded-3xl bg-skeleton-base skeleton-shimmer" />
        <div class="h-40 rounded-3xl bg-skeleton-base skeleton-shimmer" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  /**
   * Optional class to adjust layout (e.g. max-width wrapper)
   */
  class?: string
}>()
</script>

<style scoped>
.bg-skeleton-base {
  background: var(--color-gray-200, #e8e8e8);
}

.skeleton-shimmer {
  position: relative;
  overflow: hidden;
}

.skeleton-shimmer::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.6) 50%,
    transparent 100%
  );
  transform: translateX(-100%);
  animation: skeleton-page-shimmer 1.4s ease-in-out infinite;
}

@keyframes skeleton-page-shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .skeleton-shimmer::after {
    animation: none;
  }
}
</style>

