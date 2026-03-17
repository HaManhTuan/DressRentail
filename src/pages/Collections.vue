<template>
  <div class="min-h-screen bg-cream py-12">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-12 text-center">
        <h1 class="mb-4 font-display text-5xl font-bold text-charcoal">Our Collections</h1>
        <p class="mx-auto max-w-2xl font-body text-lg text-taupe">
          Curated collections for every style and occasion
        </p>
      </div>

      <!-- Collections Grid -->
      <div class="grid gap-8 sm:grid-cols-2">
        <div
          v-for="collection in collections"
          :key="collection.id"
          class="group overflow-hidden rounded-2xl shadow-md transition-all duration-300 hover:shadow-luxury-hover"
        >
          <div class="relative h-64 overflow-hidden bg-champagne-light">
            <img
              :src="collection.image"
              :alt="collection.name"
              class="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-95"
            />
            <div class="absolute inset-0 bg-charcoal/40 transition-all duration-300 group-hover:bg-charcoal/20" />
          </div>
          <div class="bg-white p-6">
            <h3 class="mb-2 font-display text-2xl font-bold text-charcoal">
              {{ collection.name }}
            </h3>
            <p class="mb-4 font-body text-taupe">
              {{ collection.description }}
            </p>
            <div class="flex items-center justify-between">
              <span class="text-sm font-semibold uppercase tracking-widest text-rose-gold">
                {{ collection.itemCount }} items
              </span>
              <button
                type="button"
                class="cursor-pointer rounded-2xl border-2 border-rose-gold px-6 py-2 font-semibold text-rose-gold transition-colors duration-200 hover:bg-rose-gold hover:text-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40 focus:ring-offset-2"
              >
                Browse
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const collections = [
  {
    id: 1,
    name: 'Evening Elegance',
    description: 'Sophisticated gowns for galas, weddings, and formal events',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=400&fit=crop',
    itemCount: 24
  },
  {
    id: 2,
    name: 'Cocktail Chic',
    description: 'Perfect dresses for cocktail parties and upscale gatherings',
    image: 'https://images.unsplash.com/photo-1595777707802-dba89f70ff0f?w=600&h=400&fit=crop',
    itemCount: 18
  },
  {
    id: 3,
    name: 'Bridal Bliss',
    description: 'Stunning wedding dresses and bridal party attire',
    image: 'https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?w=600&h=400&fit=crop',
    itemCount: 12
  },
  {
    id: 4,
    name: 'Everyday Luxury',
    description: 'Timeless pieces for casual elegance and daily wear',
    image: 'https://images.unsplash.com/photo-1594938293985-74fc14ec3a11?w=600&h=400&fit=crop',
    itemCount: 32
  }
]
</script>
