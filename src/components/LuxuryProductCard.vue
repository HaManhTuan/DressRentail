<template>
  <component
    :is="to ? RouterLink : 'div'"
    :to="to"
    class="block cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-gold/40 focus:ring-offset-2 focus:ring-offset-white rounded-2xl"
  >
    <div class="card group relative overflow-hidden transition-shadow duration-300 hover:shadow-luxury-hover border border-champagne-dark">
      <!-- Product Image -->
      <div class="relative h-64 overflow-hidden bg-champagne-light fashion-item">
        <BlurImage
          :src="image"
          :alt="title"
          class="h-full w-full object-cover group-hover:opacity-95"
        />
        <!-- Icon con mắt: mở QuickView (dùng store) -->
        <button
          type="button"
          class="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-charcoal shadow-md transition-colors duration-200 hover:bg-white hover:text-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
          aria-label="Xem nhanh"
          @click.stop="openQuickView"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        </button>
        <!-- Badge -->
        <div
          v-if="badge"
          class="absolute right-4 top-14 rounded-2xl bg-rose-gold px-4 py-2 text-sm font-semibold text-white shadow-lg"
        >
          {{ badge }}
        </div>
      </div>

      <!-- Content -->
      <div class="overflow-hidden bg-white p-6">
        <!-- Category -->
        <p class="mb-2 text-xs font-semibold uppercase tracking-widest text-taupe">
          {{ category }}
        </p>

        <!-- Title -->
        <h3 class="mb-3 font-display text-2xl font-bold text-charcoal transition-colors group-hover:text-rose-gold">
          {{ title }}
        </h3>

        <!-- Description -->
        <p class="mb-4 font-body text-taupe line-clamp-2">
          {{ description }}
        </p>

        <!-- Price -->
        <div class="mb-6 flex items-baseline gap-2">
          <span class="font-display text-2xl font-bold text-charcoal">{{ price }}</span>
          <span v-if="originalPrice" class="text-sm text-taupe line-through">{{ originalPrice }}</span>
        </div>

        <!-- Action Button -->
        <button
          type="button"
          class="w-full cursor-pointer rounded-2xl border-2 border-rose-gold bg-transparent px-6 py-3 font-semibold text-rose-gold transition-colors duration-200 hover:bg-rose-gold hover:text-cream hover:shadow-luxury focus:outline-none focus:ring-2 focus:ring-rose-gold/40 focus:ring-offset-2"
        >
          View Collection
        </button>
      </div>
    </div>
  </component>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useAppStore } from '@/stores/app'
import BlurImage from '@/components/BlurImage.vue'

interface Props {
  image: string
  title: string
  category: string
  description: string
  price: string
  originalPrice?: string
  badge?: string
  to?: string
  /** ID sản phẩm (cho QuickView / chi tiết) */
  productId?: number
  /** Danh sách ảnh (cho QuickView carousel) */
  images?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  productId: 0,
  images: undefined,
})

const appStore = useAppStore()

function openQuickView(ev: MouseEvent) {
  appStore.openQuickView(
    {
      id: props.productId,
      name: props.title,
      price: props.price,
      sizes: ['S', 'M', 'L'],
      image: props.image,
      images: props.images ?? (props.image ? [props.image] : undefined),
    },
    { clientX: ev.clientX, clientY: ev.clientY }
  )
}
</script>

<style scoped>
.card {
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-md);
}

.card:hover {
  box-shadow: var(--shadow-luxury);
}

.group:hover .group-hover\:text-rose-gold {
  color: var(--color-rose-gold);
}
</style>
