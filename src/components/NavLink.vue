<template>
  <RouterLink
    :to="to"
    :class="[
      'px-4 py-2 rounded-lg font-medium transition-smooth',
      isActive ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100',
    ]"
  >
    <slot />
  </RouterLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { RouteLocationRaw } from 'vue-router'

interface Props {
  to: RouteLocationRaw
  exact?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  exact: false,
})

const route = useRoute()

const isActive = computed(() => {
  if (props.exact) {
    return route.path === (typeof props.to === 'string' ? props.to : props.to.path)
  }
  return route.path === (typeof props.to === 'string' ? props.to : props.to.path)
})
</script>
