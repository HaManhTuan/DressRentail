<template>
  <section class="py-16" v-scroll-reveal>
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Filter Bar -->
      <div class="relative mb-10">
        <div class="flex items-center gap-8 border-b border-champagne-dark/20 pb-4" ref="tabsContainer">
          <button
            v-for="(tab, idx) in tabs"
            :key="tab"
            ref="tabButtons"
            type="button"
            class="relative pb-2 text-lg font-semibold text-charcoal transition-colors duration-300 hover:text-rose-gold"
            :class="{ 'text-rose-gold': activeTab === tab }"
            @click="selectTab(tab, idx)"
          >
            {{ tab }}
          </button>
        </div>

        <!-- Moving underline -->
        <div
          class="absolute bottom-0 h-1 rounded-full bg-rose-gold transition-all duration-300"
          :style="underlineStyle"
        />
      </div>

      <!-- Product Grid -->
      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(product, index) in filteredProducts"
          :key="product.id"
          ref="cardEls"
          class="animated fadeInUp transition-all duration-500"
          :style="{ animationDelay: `${index * 100}ms` }"
          :class="{ 'opacity-0 translate-y-6': !visible[index] }"
        >
          <div
            class="group relative overflow-hidden rounded-3xl bg-white shadow-md transition-shadow duration-300 hover:shadow-luxury fashion-item"
          >
            <!-- Image -->
            <div class="relative aspect-[3/4] overflow-hidden">
              <!-- Skeleton khi chờ load ảnh -->
              <ProductCardSkeleton
                v-show="!imageLoaded[product.id]"
                class="absolute inset-0 rounded-3xl"
              />
              <img
                :src="product.image"
                :alt="product.name"
                class="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-95"
                :class="{ 'opacity-0': !imageLoaded[product.id] }"
                @load="setImageLoaded(product.id)"
              />

              <!-- Icon con mắt: mở QuickView -->
              <button
                type="button"
                class="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-charcoal shadow-md transition-colors duration-200 hover:bg-white hover:text-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                aria-label="Xem nhanh"
                @click.stop="openQuickView(product, $event)"
              >
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>

              <!-- Quick View Overlay -->
              <div
                class="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/30"
              >
                <button
                  type="button"
                  class="cursor-pointer opacity-0 rounded-full border border-white/70 bg-white/10 px-6 py-2 text-sm font-semibold text-white backdrop-blur transition-opacity duration-300 group-hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-white/50"
                  @click.stop="openQuickView(product, $event)"
                >
                  Xem nhanh
                </button>
              </div>
            </div>

            <!-- Product Info -->
            <div class="space-y-2 p-4">
              <h3 class="font-display text-lg font-bold text-charcoal">{{ product.name }}</h3>
              <div class="flex items-center justify-between">
                <p class="font-body text-sm font-semibold text-charcoal">
                  {{ product.price }}/ngày
                </p>
                <div class="flex items-center gap-2">
                  <span
                    v-for="size in product.sizes"
                    :key="size"
                    class="h-2 w-2 rounded-full"
                    :class="sizeDot(size)"
                    :title="size"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
/* eslint-disable no-undef */
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useAppStore } from '@/stores/app'
import type { QuickViewProductState } from '@/stores/app'
import ProductCardSkeleton from '@/components/ProductCardSkeleton.vue'
import { productTabs, products as allProducts } from '@/constants'

type Product = {
  id: number
  name: string
  category: string
  price: string
  sizes: string[]
  image: string
  images?: string[]
}

const tabs = productTabs
const activeTab = ref('Tất cả')

const products = ref<Product[]>(allProducts)

const filteredProducts = ref<Product[]>([])

const activeIndex = ref(0)
const tabsContainer = ref<HTMLDivElement | null>(null)
const tabButtons = ref<Array<HTMLButtonElement>>([])
const underlineStyle = ref<Record<string, string>>({ width: '0px', left: '0px' })

const cardEls = ref<HTMLElement[]>([])
const observers: IntersectionObserver[] = []
const visible = ref<Record<number, boolean>>({})

const appStore = useAppStore()
const imageLoaded = ref<Record<number, boolean>>({})

function setImageLoaded(id: number) {
  imageLoaded[id] = true
}

function openQuickView(product: Product, ev: MouseEvent) {
  ev.preventDefault()
  ev.stopPropagation()
  const payload: QuickViewProductState = {
    id: product.id,
    name: product.name,
    price: product.price,
    sizes: product.sizes,
    image: product.image,
    images: (product as Product & { images?: string[] }).images,
  }
  appStore.openQuickView(payload, { clientX: ev.clientX, clientY: ev.clientY })
}

const selectTab = (tab: string, idx: number) => {
  activeTab.value = tab
  activeIndex.value = idx
}

const updateUnderline = () => {
  const button = tabButtons.value[activeIndex.value]
  const container = tabsContainer.value
  if (!button || !container) return
  const buttonRect = button.getBoundingClientRect()
  const containerRect = container.getBoundingClientRect()
  underlineStyle.value = {
    width: `${buttonRect.width}px`,
    left: `${buttonRect.left - containerRect.left}px`,
  }
}

const sizeDot = (size: string) => {
  switch (size) {
    case 'S':
      return 'bg-rose-gold'
    case 'M':
      return 'bg-cream border border-charcoal'
    case 'L':
      return 'bg-charcoal'
    default:
      return 'bg-taupe'
  }
}

const observeCards = () => {
  observers.forEach(o => o.disconnect())
  observers.length = 0

  cardEls.value.forEach((el, idx) => {
    if (!el) return
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            visible.value[idx] = true
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.2 }
    )

    observer.observe(el)
    observers.push(observer)
  })
}

onMounted(async () => {
  filteredProducts.value = products.value
  await nextTick()
  updateUnderline()
  observeCards()
  window.addEventListener('resize', updateUnderline)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateUnderline)
  observers.forEach(o => o.disconnect())
})

watch(activeTab, () => {
  if (activeTab.value === 'Tất cả') {
    filteredProducts.value = products.value
  } else {
    filteredProducts.value = products.value.filter(p => p.category === activeTab.value)
  }
})

watch(filteredProducts, async () => {
  visible.value = {}
  await nextTick()
  observeCards()
})

watch(activeIndex, updateUnderline)
</script>

