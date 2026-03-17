<template>
  <section class="py-16" v-scroll-reveal>
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 class="mb-8 text-3xl font-display font-bold text-charcoal">Quy trình thuê đồ</h2>
      <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div
          v-for="step in steps"
          :key="step.key"
          :class="[step.bgClass, 'group rounded-3xl p-8 transition-all duration-300 hover:shadow-lg']"
        >
          <div class="flex items-center gap-4">
            <component
              :is="step.icon"
              class="h-10 w-10 text-rose-gold transition-colors duration-300 group-hover:text-charcoal"
            />
            <h3 class="text-xl font-display font-semibold text-charcoal">{{ step.title }}</h3>
          </div>
          <p class="mt-4 text-base leading-relaxed text-taupe">{{ step.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { rentalProcessSteps } from '@/constants'
import { Package, RefreshCcw, ShoppingBag } from 'lucide-vue-next'

// Map the icon key to the Lucide component.
const iconMap = {
  ShoppingBag,
  Package,
  RefreshCcw,
}

const steps = rentalProcessSteps.map(step => ({
  ...step,
  icon: iconMap[step.icon as keyof typeof iconMap] || ShoppingBag,
}))
</script>
