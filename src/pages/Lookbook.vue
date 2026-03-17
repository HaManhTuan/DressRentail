<template>
  <div class="min-h-screen bg-cream py-12">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <header class="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 class="font-display text-3xl font-bold text-charcoal">
            Lookbook
          </h1>
          <p class="mt-2 max-w-xl text-sm text-taupe">
            Cảm hứng phối đồ từ các quý cô đã thuê và tỏa sáng cùng Elegance Rentals.
          </p>
        </div>
        <button
          type="button"
          class="inline-flex cursor-pointer items-center rounded-2xl border border-rose-gold px-5 py-2 text-sm font-semibold text-rose-gold transition-colors duration-300 hover:bg-rose-gold hover:text-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
        >
          Khám phá sản phẩm
        </button>
      </header>

      <!-- Masonry Lookbook -->
      <section>
        <div class="columns-1 gap-4 sm:columns-2 lg:columns-3">
          <article
            v-for="(item, index) in items"
            :key="item.id"
            class="group relative mb-4 break-inside-avoid rounded-3xl bg-champagne-light/60 shadow-md transition-transform duration-300 fashion-item"
            :style="{ transform: `translateY(${parallaxOffset(index)}px)` }"
          >
            <div class="overflow-hidden rounded-3xl">
              <BlurImage
                :src="item.image"
                :alt="item.title"
                class="h-full w-full object-cover group-hover:scale-[1.03]"
              />
            </div>

            <!-- Overlay on hover -->
            <div
              class="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 transition-all duration-300 group-hover:opacity-100"
            >
              <div class="pointer-events-auto flex w-full items-center justify-between px-4 pb-4">
                <div>
                  <p class="text-xs font-semibold uppercase tracking-widest text-rose-gold">
                    {{ item.context }}
                  </p>
                  <p class="text-sm font-semibold text-cream">
                    {{ item.title }}
                  </p>
                </div>
                <button
                  type="button"
                  class="cursor-pointer rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-charcoal shadow-sm transition-colors duration-300 hover:bg-rose-gold hover:text-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/50"
                  @click.stop="goToProduct(item.productId)"
                >
                  Thuê ngay
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import BlurImage from '@/components/BlurImage.vue'

interface LookbookItem {
  id: number
  image: string
  title: string
  context: string
  productId: number
}

const router = useRouter()

const items = ref<LookbookItem[]>([
  {
    id: 1,
    productId: 1,
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    title: 'Váy pha lê tại tiệc cưới biển',
    context: 'Dạ hội',
  },
  {
    id: 2,
    productId: 2,
    image:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=900&q=80',
    title: 'Áo dài trong lễ ăn hỏi',
    context: 'Áo dài',
  },
  {
    id: 3,
    productId: 1,
    image:
      'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=80',
    title: 'Một đêm ở rooftop bar',
    context: 'Cocktail',
  },
  {
    id: 4,
    productId: 3,
    image:
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=80',
    title: 'Dạo phố cuối tuần',
    context: 'Street style',
  },
])

const scrollY = ref(0)

const handleScroll = () => {
  // eslint-disable-next-line no-undef
  scrollY.value = window.scrollY || 0
}

onMounted(() => {
  // eslint-disable-next-line no-undef
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  // eslint-disable-next-line no-undef
  window.removeEventListener('scroll', handleScroll)
})

function parallaxOffset(index: number) {
  // Nhẹ nhàng: mỗi cột một tốc độ nhỏ
  const factor = (index % 3) * 0.04 // 0, 0.04, 0.08
  return -(scrollY.value * factor)
}

function goToProduct(productId: number) {
  router.push({ name: 'productDetail', params: { id: String(productId) } })
}
</script>

