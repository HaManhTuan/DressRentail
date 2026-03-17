<template>
  <div class="min-h-screen bg-cream py-12">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <h1 class="mb-8 font-display text-4xl font-bold text-charcoal">Giỏ đồ của bạn</h1>

      <!-- Loading state -->
      <div v-if="isLoading">
        <SkeletonLoader />
      </div>

      <template v-else>
        <!-- Empty state -->
        <div
          v-if="!cartItems.length"
          class="mb-8 flex flex-col items-center justify-center gap-4 rounded-3xl bg-white p-10 text-center shadow-md"
        >
          <div class="flex h-24 w-24 items-center justify-center rounded-full bg-champagne-light">
            <div class="h-16 w-16 rounded-3xl border border-dashed border-rose-gold/60" />
          </div>
          <h2 class="font-display text-2xl font-bold text-charcoal">
            Giỏ đồ của nàng đang trống
          </h2>
          <p class="max-w-sm text-sm text-taupe">
            Bắt đầu chọn những thiết kế khiến nàng rung động. Stylist luôn sẵn sàng gợi ý nếu nàng cần.
          </p>
          <button
            type="button"
            class="cursor-pointer rounded-2xl bg-rose-gold px-6 py-3 text-sm font-semibold text-cream shadow-luxury transition-all duration-300 hover:bg-rose-gold-dark hover:shadow-luxury-hover focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
          >
            Khám phá bộ sưu tập
          </button>
        </div>

        <!-- Cart Items -->
        <div
          v-else
          class="mb-8 rounded-2xl bg-white shadow-md"
        >
          <div
            v-for="(item, index) in cartItems"
            :key="index"
            class="flex gap-6 border-b border-champagne-dark/20 p-6 last:border-b-0"
          >
            <img
              :src="item.image"
              :alt="item.title"
              class="h-24 w-24 rounded-lg object-cover"
            />
            <div class="flex-1">
              <h3 class="font-display text-xl font-bold text-charcoal">
                {{ item.title }}
              </h3>
              <p class="text-sm text-taupe">
                {{ item.category }}
              </p>
              <p class="mt-2 font-semibold text-rose-gold">
                {{ item.price }}
              </p>
            </div>
            <button
              type="button"
              class="cursor-pointer rounded-lg text-taupe transition-colors duration-200 hover:text-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
            >
              <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path
                  fill-rule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>

        <!-- Summary -->
        <div class="rounded-2xl bg-white p-6 shadow-md">
          <div class="mb-4 flex justify-between border-b border-champagne-dark/20 pb-4">
            <span class="font-body text-taupe">Tạm tính</span>
            <span class="font-semibold text-charcoal">
              {{ subtotal }}
            </span>
          </div>
          <div class="mb-4 flex justify-between">
            <span class="font-body text-taupe">Phí giao</span>
            <span class="font-semibold text-charcoal">Miễn phí</span>
          </div>
          <div class="flex justify-between border-t border-champagne-dark/20 pt-4">
            <span class="font-display text-xl font-bold text-charcoal">Tổng</span>
            <span class="font-display text-2xl font-bold text-rose-gold">
              {{ subtotal }}
            </span>
          </div>
          <button
            type="button"
            class="mt-6 w-full cursor-pointer rounded-2xl bg-rose-gold px-6 py-3 font-semibold text-cream transition-all duration-300 hover:bg-rose-gold-dark hover:shadow-luxury-hover focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
          >
            Tiến hành thanh toán
          </button>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import SkeletonLoader from '@/components/SkeletonLoader.vue'

interface CartItem {
  id: number
  image: string
  title: string
  category: string
  price: string
}

const isLoading = ref(true)

const cartItems = ref<CartItem[]>([
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=300&fit=crop',
    title: 'Crystal Evening Gown',
    category: 'Evening Wear',
    price: '$125/night',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1595777707802-dba89f70ff0f?w=300&h=300&fit=crop',
    title: 'Silk Blend Cocktail Dress',
    category: 'Cocktail',
    price: '$85/night',
  },
])

const subtotal = computed(() => '$210.00')

onMounted(() => {
  // Giả lập loading dữ liệu từ API để skeleton có cơ hội hiển thị
  setTimeout(() => {
    isLoading.value = false
  }, 700)
})
</script>
