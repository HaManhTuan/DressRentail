<template>
  <div class="relative overflow-hidden">
    <img
      :src="src"
      :alt="alt"
      :class="[
        baseClass,
        'transition-all duration-500',
        loaded ? 'opacity-100 blur-0 scale-100' : 'opacity-70 blur-sm scale-[1.02]'
      ]"
      @load="onLoad"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(
  defineProps<{
    src: string
    alt?: string
    class?: string
  }>(),
  {
    alt: '',
    class: '',
  }
)

const loaded = ref(false)

const baseClass = props.class

function onLoad() {
  loaded.value = true
}
</script>

