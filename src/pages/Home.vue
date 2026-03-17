<template>
  <div class="space-y-16">
    <Hero />

    <ProductSection />

    <!-- Inspiration / Lookbook teaser -->
    <section class="rounded-3xl bg-[radial-gradient(circle_at_top,_#f5e6d3,_#faf8f3)] px-6 py-10 shadow-md flex flex-col gap-6 md:flex-row md:items-center">
      <div class="flex-1 space-y-3">
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-taupe">
          Inspiration
        </p>
        <h2 class="font-display text-3xl font-bold text-charcoal">
          Cảm hứng phối đồ từ Lookbook
        </h2>
        <p class="max-w-md text-sm text-taupe">
          Xem cách khách hàng thật đã phối đồ và tỏa sáng trong những chiếc váy dạ hội, áo dài và thiết kế độc quyền tại Elegance Rentals.
        </p>
        <button
          type="button"
          class="mt-2 inline-flex cursor-pointer items-center rounded-2xl bg-rose-gold px-6 py-3 text-sm font-semibold text-cream shadow-luxury transition-all duration-300 hover:bg-rose-gold-dark hover:shadow-luxury-hover focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
          @click="goToLookbook"
        >
          Khám phá Lookbook
        </button>
      </div>
      <div class="mt-4 flex flex-1 justify-end md:mt-0">
        <div class="grid grid-cols-2 gap-3">
          <div class="h-32 w-28 overflow-hidden rounded-3xl bg-champagne-light shadow-md">
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80"
              alt="Lookbook 1"
              class="h-full w-full object-cover"
            />
          </div>
          <div class="mt-6 h-32 w-28 overflow-hidden rounded-3xl bg-champagne-light shadow-md">
            <img
              src="https://images.unsplash.com/photo-1519742843824-40b61fe10dbf?auto=format&fit=crop&w=400&q=80"
              alt="Lookbook 2"
              class="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>

    <RentalProcess />

    <!-- Feature Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <FeatureCard
        v-for="(feature, index) in features"
        :key="index"
        :title="feature.title"
        :description="feature.description"
        :icon="feature.icon"
        :delay="index"
      />
    </div>

    <!-- Stats Section -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <StatCard
        v-for="(stat, index) in stats"
        :key="index"
        :label="stat.label"
        :value="stat.value"
        :delay="index"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import Hero from '@/components/Hero.vue'
import ProductSection from '@/components/ProductSection.vue'
import RentalProcess from '@/components/RentalProcess.vue'
import FeatureCard from '@/components/FeatureCard.vue'
import StatCard from '@/components/StatCard.vue'

const router = useRouter()

function goToLookbook() {
  router.push({ name: 'lookbook' })
}

interface Feature {
  title: string
  description: string
  icon: string
}

interface Stat {
  label: string
  value: string
}

const features: Feature[] = [
  {
    title: 'Vue 3 + Router',
    description: 'Latest Vue composition API with routing support',
    icon: 'lightning',
  },
  {
    title: 'TypeScript',
    description: 'Full type safety for better development experience',
    icon: 'book',
  },
  {
    title: 'Pinia & Tailwind',
    description: 'State management and utility-first CSS framework',
    icon: 'palette',
  },
]

const stats: Stat[] = [
  { label: 'Framework', value: 'Vue 3' },
  { label: 'State Mgmt', value: 'Pinia' },
  { label: 'Styling', value: 'Tailwind' },
  { label: 'Build Tool', value: 'Vite' },
]
</script>
