<template>
  <Teleport to="body">
    <div
      v-show="visible"
      class="custom-fashion-cursor"
      :style="{ transform: `translate(${x}px, ${y}px)` }"
    />
  </Teleport>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const x = ref(0)
const y = ref(0)
const visible = ref(false)

function handleMove(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  const fashionHover = target?.closest('.fashion-item')

  x.value = event.clientX
  y.value = event.clientY
  visible.value = Boolean(fashionHover)
}

onMounted(() => {
  // eslint-disable-next-line no-undef
  window.addEventListener('mousemove', handleMove)
})

onUnmounted(() => {
  // eslint-disable-next-line no-undef
  window.removeEventListener('mousemove', handleMove)
})
</script>

