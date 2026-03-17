<template>
  <div class="skeleton-product-card h-full w-full" :class="className">
    <!-- Khung xương màu xám chuyển động (shimmer) -->
    <div class="skeleton-shimmer" />
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    className?: string
  }>(),
  { className: '' }
)
</script>

<style scoped>
.skeleton-product-card {
  background: var(--color-gray-200, #e8e8e8);
}

.skeleton-shimmer {
  height: 100%;
  width: 100%;
  background: linear-gradient(
    90deg,
    var(--color-gray-200, #e8e8e8) 0%,
    var(--color-gray-100, #f3f3f3) 50%,
    var(--color-gray-200, #e8e8e8) 100%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.5s ease-in-out infinite;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .skeleton-shimmer {
    animation: none;
  }
}
</style>
