<template>
  <div
    class="bg-gradient-to-br from-indigo-500 to-blue-600 text-white rounded-lg p-6 text-center shadow-lg animate-fade-in-up"
    :style="{ animationDelay: `${delay * 0.1}s` }"
  >
    <p class="text-sm font-semibold text-indigo-100 uppercase tracking-wide mb-2">
      {{ label }}
    </p>
    <h3 class="text-2xl font-bold">{{ value }}</h3>
  </div>
</template>

<script setup lang="ts">
interface Props {
  label: string
  value: string
  delay?: number
}

withDefaults(defineProps<Props>(), {
  delay: 0,
})
</script>

<style scoped>
/* Scoped styles for this component */
</style>
