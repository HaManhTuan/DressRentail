<template>
  <Teleport to="body">
    <Transition name="quick-view-modal">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-modal flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        @click.self="close"
      >
        <!-- Backdrop: blur + fade -->
        <div
          class="absolute inset-0 bg-charcoal/40 backdrop-blur-sm transition-opacity duration-300"
          aria-hidden="true"
        />

        <!-- Modal content: scale-in from click position -->
        <div
          ref="contentRef"
          class="quick-view-content relative flex max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-luxury"
          :style="originStyle"
          @click.stop
        >
          <!-- Close button -->
          <button
            type="button"
            class="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-charcoal transition-colors duration-200 hover:bg-white focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
            aria-label="Đóng"
            @click="close"
          >
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Left: Image -->
          <div class="relative flex min-w-0 flex-1 items-center justify-center bg-champagne-light/50">
            <template v-if="imageList.length">
              <img
                :src="imageList[currentImageIndex]"
                :alt="product?.name"
                class="h-full max-h-[85vh] w-full object-contain object-center"
              />
              <template v-if="imageList.length > 1">
                <button
                  type="button"
                  class="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-charcoal shadow-md transition-colors duration-200 hover:bg-white focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                  aria-label="Ảnh trước"
                  @click="prevImage"
                >
                  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  class="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-charcoal shadow-md transition-colors duration-200 hover:bg-white focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                  aria-label="Ảnh sau"
                  @click="nextImage"
                >
                  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <div class="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
                  <button
                    v-for="(_, i) in imageList.length"
                    :key="i"
                    type="button"
                    class="h-2 w-2 cursor-pointer rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                    :class="i === currentImageIndex ? 'bg-rose-gold w-6' : 'bg-charcoal/30 hover:bg-charcoal/50'"
                    :aria-label="`Ảnh ${i + 1}`"
                    @click="currentImageIndex = i"
                  />
                </div>
              </template>
            </template>
          </div>

          <!-- Right: Info + actions -->
          <div class="flex w-full flex-col justify-between p-8 sm:w-[min(420px,50%)]">
            <div>
              <h2 id="quick-view-title" class="font-display text-2xl font-bold text-charcoal">
                {{ product?.name }}
              </h2>
              <p class="mt-2 font-body text-xl font-semibold text-rose-gold">
                {{ product?.price }}/ngày
              </p>

              <!-- Sizes -->
              <div class="mt-6">
                <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-taupe">Size</p>
                <div class="flex flex-wrap gap-3">
                  <button
                    v-for="s in sizeOptions"
                    :key="s"
                    type="button"
                    class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                    :class="
                      selectedSize === s
                        ? 'bg-rose-gold text-cream shadow-md'
                        : 'border-2 border-champagne-dark/40 bg-cream/80 text-charcoal hover:border-rose-gold/50'
                    "
                    @click="selectedSize = s"
                  >
                    {{ s }}
                  </button>
                </div>
              </div>
            </div>

            <div class="mt-8 flex flex-col gap-4">
              <button
                type="button"
                class="cursor-pointer font-body text-sm font-semibold text-rose-gold underline transition-colors duration-200 hover:text-rose-gold-dark focus:outline-none focus:ring-2 focus:ring-rose-gold/40 focus:ring-offset-2 rounded"
                @click="onViewDetail"
              >
                Xem chi tiết đầy đủ
              </button>
              <button
                type="button"
                class="cursor-pointer rounded-2xl bg-rose-gold px-6 py-4 font-semibold text-cream shadow-lg transition-colors duration-200 hover:bg-rose-gold-dark hover:shadow-luxury focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
                @click="onAddToBag"
              >
                Thêm vào túi đồ
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

export interface QuickViewProduct {
  id: number
  name: string
  price: string
  sizes?: string[]
  image?: string
  images?: string[]
}

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    product: QuickViewProduct | null
    clickEvent?: { clientX: number; clientY: number } | null
  }>(),
  {
    clickEvent: null,
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  close: []
  viewDetail: [product: QuickViewProduct]
  addToBag: [product: QuickViewProduct]
}>()

const contentRef = ref<HTMLElement | null>(null)
const originStyle = ref<Record<string, string>>({})
const currentImageIndex = ref(0)
const selectedSize = ref<string>('')

const imageList = computed(() => {
  const p = props.product
  if (!p) return []
  if (p.images?.length) return p.images
  if (p.image) return [p.image]
  return []
})

const sizeOptions = computed(() => props.product?.sizes ?? ['S', 'M', 'L'])

function close() {
  emit('update:modelValue', false)
  emit('close')
}

function prevImage() {
  currentImageIndex.value =
    currentImageIndex.value <= 0 ? imageList.value.length - 1 : currentImageIndex.value - 1
}

function nextImage() {
  currentImageIndex.value =
    currentImageIndex.value >= imageList.value.length - 1 ? 0 : currentImageIndex.value + 1
}

function onViewDetail() {
  if (props.product) emit('viewDetail', props.product)
  close()
}

function onAddToBag() {
  if (props.product) emit('addToBag', props.product)
}

function updateTransformOrigin() {
  const el = contentRef.value
  const ev = props.clickEvent
  if (!el) {
    originStyle.value = {}
    return
  }
  const rect = el.getBoundingClientRect()
  const x = ev ? ev.clientX - rect.left : rect.width / 2
  const y = ev ? ev.clientY - rect.top : rect.height / 2
  originStyle.value = {
    '--origin-x': `${x}px`,
    '--origin-y': `${y}px`,
  }
}

watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      currentImageIndex.value = 0
      selectedSize.value = sizeOptions.value[0] ?? 'S'
      await nextTick()
      updateTransformOrigin()
    }
  }
)

watch(
  () => props.product?.id,
  () => {
    currentImageIndex.value = 0
    selectedSize.value = sizeOptions.value[0] ?? 'S'
  }
)

function onKeydown(e: KeyboardEvent) {
  if (props.modelValue && e.key === 'Escape') close()
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped>
.quick-view-content {
  transform-origin: var(--origin-x, center) var(--origin-y, center);
}

/* Enter: backdrop fade + content scale-in from click origin */
.quick-view-modal-enter-active {
  transition: opacity 0.25s ease-out;
}
.quick-view-modal-enter-active .quick-view-content {
  animation: quick-view-scale-in 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
.quick-view-modal-enter-from {
  opacity: 0;
}
.quick-view-modal-enter-from .quick-view-content {
  opacity: 0;
}
.quick-view-modal-enter-to {
  opacity: 1;
}
.quick-view-modal-enter-to .quick-view-content {
  opacity: 1;
}

/* Leave: fade-out */
.quick-view-modal-leave-active {
  transition: opacity 0.2s ease-in;
}
.quick-view-modal-leave-active .quick-view-content {
  transition: transform 0.2s ease-in, opacity 0.2s ease-in;
}
.quick-view-modal-leave-from {
  opacity: 1;
}
.quick-view-modal-leave-from .quick-view-content {
  opacity: 1;
  transform: scale(1);
}
.quick-view-modal-leave-to {
  opacity: 0;
}
.quick-view-modal-leave-to .quick-view-content {
  opacity: 0;
  transform: scale(0.95);
}

@keyframes quick-view-scale-in {
  from {
    opacity: 0;
    transform: scale(0);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
