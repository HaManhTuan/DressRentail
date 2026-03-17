<template>
  <Teleport to="body">
    <Transition name="size-guide-modal">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-modal flex items-center justify-center px-4 py-10"
        role="dialog"
        aria-modal="true"
        aria-labelledby="size-guide-title"
        @click.self="close"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-charcoal/35 backdrop-blur-sm" aria-hidden="true" />

        <!-- Panel -->
        <div
          class="relative z-[1] flex w-full max-w-3xl flex-col gap-6 rounded-3xl bg-white p-6 shadow-luxury sm:flex-row sm:gap-8 sm:p-8"
          @click.stop
        >
          <!-- Close -->
          <button
            type="button"
            class="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-taupe transition-colors duration-200 hover:bg-champagne-dark/30 hover:text-charcoal focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
            aria-label="Đóng"
            @click="close"
          >
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Left: Sketch figure -->
          <div class="flex-1">
            <h2 id="size-guide-title" class="mb-4 font-display text-xl font-bold text-charcoal">
              Hướng dẫn đo số đo
            </h2>
            <div class="relative mx-auto aspect-[3/5] max-w-xs rounded-3xl bg-champagne/50 p-6">
              <!-- Base silhouette -->
              <div class="absolute inset-6 flex items-center justify-center">
                <div class="h-full w-[40%] rounded-full bg-white/80 shadow-md" />
              </div>

              <!-- Bust band -->
              <div
                class="absolute left-[18%] right-[18%] top-[32%] h-2 rounded-full bg-rose-gold/30 transition-opacity duration-200"
                :class="highlightPart === 'bust' ? 'bg-rose-gold' : 'opacity-60'"
              />

              <!-- Waist band -->
              <div
                class="absolute left-[18%] right-[18%] top-[47%] h-2 rounded-full bg-rose-gold/30 transition-opacity duration-200"
                :class="highlightPart === 'waist' ? 'bg-rose-gold' : 'opacity-60'"
              />

              <!-- Hip band -->
              <div
                class="absolute left-[18%] right-[18%] top-[62%] h-2 rounded-full bg-rose-gold/30 transition-opacity duration-200"
                :class="highlightPart === 'hip' ? 'bg-rose-gold' : 'opacity-60'"
              />

              <!-- Labels -->
              <div class="absolute right-4 top-[30%] text-[11px] font-medium text-charcoal">
                Ngực
              </div>
              <div class="absolute right-4 top-[45%] text-[11px] font-medium text-charcoal">
                Eo
              </div>
              <div class="absolute right-4 top-[60%] text-[11px] font-medium text-charcoal">
                Mông
              </div>
            </div>

            <!-- Expert tip -->
            <div class="mt-6 rounded-2xl border border-champagne-dark/40 bg-champagne/40 px-4 py-3 text-xs text-charcoal">
              <p class="font-semibold text-rose-gold">Expert tip</p>
              <p class="mt-1">
                Váy này có độ co giãn nhẹ, nếu bạn ở giữa 2 size, hãy chọn <span class="font-semibold">size nhỏ hơn</span>
                để tôn dáng hơn.
              </p>
            </div>
          </div>

          <!-- Right: size table + inputs -->
          <div class="flex-1 space-y-5">
            <!-- Inputs -->
            <div class="space-y-3">
              <p class="text-xs font-semibold uppercase tracking-widest text-taupe">
                Số đo của bạn (cm)
              </p>
              <div class="grid grid-cols-3 gap-3">
                <div>
                  <label class="mb-1 block text-[11px] font-medium text-charcoal">Ngực</label>
                  <input
                    v-model.number="userBust"
                    type="number"
                    min="70"
                    max="120"
                    class="w-full rounded-xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-charcoal focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
                  />
                </div>
                <div>
                  <label class="mb-1 block text-[11px] font-medium text-charcoal">Eo</label>
                  <input
                    v-model.number="userWaist"
                    type="number"
                    min="55"
                    max="110"
                    class="w-full rounded-xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-charcoal focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
                  />
                </div>
                <div>
                  <label class="mb-1 block text-[11px] font-medium text-charcoal">Mông</label>
                  <input
                    v-model.number="userHip"
                    type="number"
                    min="80"
                    max="130"
                    class="w-full rounded-xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-charcoal focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
                  />
                </div>
              </div>
            </div>

            <!-- Size table -->
            <div class="overflow-hidden rounded-2xl border border-champagne-dark/40">
              <table class="w-full border-collapse text-xs">
                <thead class="bg-champagne/60 text-taupe">
                  <tr>
                    <th class="px-3 py-2 text-left font-semibold">Size</th>
                    <th class="px-3 py-2 text-left font-semibold">Ngực</th>
                    <th class="px-3 py-2 text-left font-semibold">Eo</th>
                    <th class="px-3 py-2 text-left font-semibold">Mông</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="row in sizeRows"
                    :key="row.size"
                    class="cursor-pointer transition-colors duration-150"
                    :class="[
                      row.size === suggestedSize ? 'bg-rose-gold/10' : 'bg-white',
                      hoverSize === row.size ? 'bg-rose-gold/15' : ''
                    ]"
                    @mouseenter="onRowHover(row)"
                    @mouseleave="onRowLeave"
                  >
                    <td class="px-3 py-2 font-semibold text-charcoal">{{ row.size }}</td>
                    <td class="px-3 py-2 text-taupe">{{ row.bustRange }}</td>
                    <td class="px-3 py-2 text-taupe">{{ row.waistRange }}</td>
                    <td class="px-3 py-2 text-taupe">{{ row.hipRange }}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Suggested size label -->
            <p class="text-xs text-taupe">
              Size phù hợp nhất:
              <span class="font-semibold text-charcoal">
                {{ suggestedSize || '— Nhập số đo để gợi ý' }}
              </span>
            </p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const userBust = ref<number | null>(null)
const userWaist = ref<number | null>(null)
const userHip = ref<number | null>(null)

const hoverSize = ref<string | null>(null)
const highlightPart = ref<'bust' | 'waist' | 'hip' | null>(null)

const sizeRows = [
  {
    size: 'S',
    bustMin: 80,
    bustMax: 84,
    waistMin: 60,
    waistMax: 64,
    hipMin: 86,
    hipMax: 90,
  },
  {
    size: 'M',
    bustMin: 85,
    bustMax: 89,
    waistMin: 65,
    waistMax: 69,
    hipMin: 91,
    hipMax: 95,
  },
  {
    size: 'L',
    bustMin: 90,
    bustMax: 95,
    waistMin: 70,
    waistMax: 75,
    hipMin: 96,
    hipMax: 102,
  },
  {
    size: 'XL',
    bustMin: 96,
    bustMax: 102,
    waistMin: 76,
    waistMax: 82,
    hipMin: 103,
    hipMax: 110,
  },
] as const

const suggestedSize = computed(() => {
  if (userBust.value == null && userWaist.value == null && userHip.value == null) return ''

  // Tính sai số trung bình nhỏ nhất
  let bestSize = ''
  let bestScore = Number.POSITIVE_INFINITY

  for (const row of sizeRows) {
    let score = 0
    if (userBust.value != null) {
      const mid = (row.bustMin + row.bustMax) / 2
      score += Math.abs(userBust.value - mid)
    }
    if (userWaist.value != null) {
      const mid = (row.waistMin + row.waistMax) / 2
      score += Math.abs(userWaist.value - mid)
    }
    if (userHip.value != null) {
      const mid = (row.hipMin + row.hipMax) / 2
      score += Math.abs(userHip.value - mid)
    }
    if (score < bestScore) {
      bestScore = score
      bestSize = row.size
    }
  }

  return bestSize
})

function close() {
  emit('update:modelValue', false)
}

function onRowHover(row: (typeof sizeRows)[number]) {
  hoverSize.value = row.size
  // Ưu tiên highlight bust/waist/hip theo input nào đang được focus nhiều nhất
  if (userBust.value != null && userWaist.value == null && userHip.value == null) {
    highlightPart.value = 'bust'
  } else if (userWaist.value != null && userHip.value == null) {
    highlightPart.value = 'waist'
  } else if (userHip.value != null) {
    highlightPart.value = 'hip'
  } else {
    highlightPart.value = null
  }
}

function onRowLeave() {
  hoverSize.value = null
  highlightPart.value = null
}

// Khi người dùng nhập số đo, auto set highlight phần tương ứng
watch([userBust, userWaist, userHip], () => {
  if (userBust.value != null) {
    highlightPart.value = 'bust'
  } else if (userWaist.value != null) {
    highlightPart.value = 'waist'
  } else if (userHip.value != null) {
    highlightPart.value = 'hip'
  } else {
    highlightPart.value = null
  }
})
</script>

<style scoped>
.size-guide-modal-enter-active,
.size-guide-modal-leave-active {
  transition: all 0.3s ease;
}
.size-guide-modal-enter-from,
.size-guide-modal-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.98);
}
.size-guide-modal-enter-to,
.size-guide-modal-leave-from {
  opacity: 1;
  transform: translateY(0) scale(1);
}
</style>

