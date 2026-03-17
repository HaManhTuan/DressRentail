<template>
  <RouterLink
    :to="href"
    class="nav-menu-item-link group relative text-charcoal font-body font-semibold text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.3em] whitespace-nowrap transition-colors duration-300 hover:text-rose-gold px-1 py-2"
  >
    {{ label }}
    <!-- Underline animation - expands from center -->
    <span
      class="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0 bg-gradient-to-r from-rose-gold to-rose-gold transition-all duration-300 group-hover:w-full"
    />
  </RouterLink>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  href: string
}>()
</script>

<style scoped>
.nav-menu-item-link {
  position: relative;
  display: inline-block;
}

/* Enhanced underline animation with cubic-bezier for smooth easing */
.nav-menu-item-link span {
  transform-origin: center;
  box-shadow: 0 0 0 transparent;
}

.nav-menu-item-link:hover span {
  box-shadow: 0 2px 8px rgba(212, 165, 116, 0.3);
}

/* Active state styling */
.router-link-active {
  color: var(--color-rose-gold);
}

.router-link-active span {
  width: 100%;
}
</style>
