<template>
  <div class="min-h-screen bg-cream py-12">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <h1 class="mb-8 font-display text-4xl font-bold text-charcoal">Search Results</h1>

      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <LuxuryProductCard
          v-for="product in searchResults"
          :key="product.id"
          :image="product.image"
          :title="product.title"
          :category="product.category"
          :description="product.description"
          :price="product.price"
        />
      </div>

      <div v-if="searchResults.length === 0" class="py-12 text-center">
        <p class="font-body text-lg text-taupe">No products found. Try a different search.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import LuxuryProductCard from '@/components/LuxuryProductCard.vue'

const route = useRoute()

const allProducts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop',
    title: 'Crystal Evening Gown',
    category: 'Evening Wear',
    description: 'Stunning crystal-embellished gown',
    price: '$125/night'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1595777707802-dba89f70ff0f?w=400&h=400&fit=crop',
    title: 'Silk Blend Cocktail Dress',
    category: 'Cocktail',
    description: 'Elegant silk blend dress',
    price: '$85/night'
  }
]

const searchResults = computed(() => {
  const query = (route.query.q as string || '').toLowerCase()
  return query
    ? allProducts.filter(
        p =>
          p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)
      )
    : []
})
</script>
