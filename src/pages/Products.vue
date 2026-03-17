<template>
  <div class="min-h-screen bg-cream">
    <!-- Hero Section -->
    <section class="relative py-16 bg-gradient-to-r from-champagne-light/30 via-cream to-ivory/50">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h1 class="mb-4 font-display text-5xl font-bold text-charcoal">Our Collection</h1>
        <p class="max-w-2xl font-body text-lg text-taupe">
          Discover our carefully curated selection of luxury dresses, perfect for every occasion
        </p>
      </div>
    </section>

    <!-- Filters Section -->
    <section class="border-b border-champagne-dark/20 bg-white py-6">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-wrap gap-4">
          <div
            v-for="category in categories"
            :key="category"
            class="cursor-pointer rounded-full border-2 px-6 py-2 transition-all duration-300"
            :class="
              selectedCategory === category
                ? 'border-rose-gold bg-rose-gold text-white'
                : 'border-champagne-dark/30 text-charcoal hover:border-rose-gold'
            "
            @click="selectedCategory = category"
          >
            {{ category }}
          </div>
        </div>
      </div>
    </section>

    <!-- Products Grid -->
    <section class="py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <LuxuryProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :to="`/product/${product.id}`"
            :image="product.image"
            :title="product.title"
            :category="product.category"
            :description="product.description"
            :price="product.price"
            :badge="product.badge"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import LuxuryProductCard from '@/components/LuxuryProductCard.vue'

const selectedCategory = ref('All')

const categories = ['All', 'Evening Wear', 'Cocktail', 'Bridal', 'Casual']

const products = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop',
    title: 'Crystal Evening Gown',
    category: 'Evening Wear',
    description: 'Stunning crystal-embellished gown perfect for galas',
    price: '$125/night',
    badge: 'New'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1595777707802-dba89f70ff0f?w=400&h=400&fit=crop',
    title: 'Silk Blend Cocktail Dress',
    category: 'Cocktail',
    description: 'Elegant silk blend for upscale events',
    price: '$85/night'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1612336307429-8a88e8d08dbb?w=400&h=400&fit=crop',
    title: 'Designer Wedding Dress',
    category: 'Bridal',
    description: 'Exquisite wedding gown with premium details',
    price: '$300/night',
    badge: 'Premium'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1594938293985-74fc14ec3a11?w=400&h=400&fit=crop',
    title: 'Minimalist Black Dress',
    category: 'Casual',
    description: 'Timeless black dress for everyday elegance',
    price: '$45/night'
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    title: 'Champagne Ball Gown',
    category: 'Evening Wear',
    description: 'Luxurious ball gown with full skirt',
    price: '$150/night'
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400&fit=crop',
    title: 'Rose Gold Sequin Dress',
    category: 'Cocktail',
    description: 'Glamorous sequin dress for special nights',
    price: '$95/night',
    badge: 'Popular'
  }
]

const filteredProducts = computed(() => {
  if (selectedCategory.value === 'All') {
    return products
  }
  return products.filter(p => p.category === selectedCategory.value)
})
</script>
