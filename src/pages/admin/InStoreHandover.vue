<template>
  <Teleport to="body">
    <Transition name="handover">
      <div
        v-if="open"
        class="fixed inset-0 z-[70] flex items-center justify-center bg-black/30 backdrop-blur-[2px]"
        @click.self="emit('close')"
      >
        <div
          class="w-full max-w-sm rounded-2xl bg-white p-4 text-xs text-slate-800 shadow-xl ring-1 ring-champagne-dark/40"
        >
          <header class="mb-3 flex items-start justify-between gap-2">
            <div>
              <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
                Bàn giao tại quầy
              </p>
              <p class="text-[11px] text-slate-800">
                Checklist nhanh trước khi khách mang váy về.
              </p>
            </div>
            <button
              type="button"
              class="rounded-full p-1.5 text-slate-600 transition-colors duration-200 hover:bg-cream hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
              @click="emit('close')"
            >
              <svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </header>

          <main class="space-y-2">
            <label class="flex cursor-pointer items-start gap-2 text-[11px]">
              <input
                v-model="state.ironed"
                type="checkbox"
                class="mt-0.5 h-3 w-3 rounded border-champagne-dark/50 text-rose-gold focus:ring-rose-gold/40"
              />
              <span>Váy đã được ủi phẳng, không nhăn nhúm.</span>
            </label>
            <label class="flex cursor-pointer items-start gap-2 text-[11px]">
              <input
                v-model="state.accessories"
                type="checkbox"
                class="mt-0.5 h-3 w-3 rounded border-champagne-dark/50 text-rose-gold focus:ring-rose-gold/40"
              />
              <span>Đủ phụ kiện bàn giao (móc, túi, phụ kiện đi kèm).</span>
            </label>
            <label class="flex cursor-pointer items-start gap-2 text-[11px]">
              <input
                v-model="state.customerChecked"
                type="checkbox"
                class="mt-0.5 h-3 w-3 rounded border-champagne-dark/50 text-rose-gold focus:ring-rose-gold/40"
              />
              <span>Khách đã kiểm tra tình trạng váy, không thấy vết bẩn hiện tại.</span>
            </label>
          </main>

          <footer class="mt-3 flex items-center justify-between text-[10px]">
            <p class="text-slate-600">
              Tích đủ 3 mục để hạn chế tranh chấp khi trả đồ.
            </p>
            <button
              type="button"
              class="rounded-2xl bg-charcoal px-3 py-1 text-[11px] font-semibold text-cream shadow-sm transition-all duration-200 hover:bg-black focus:outline-none focus:ring-2 focus:ring-rose-gold/60"
              :class="!canConfirm ? 'cursor-not-allowed opacity-60' : ''"
              :disabled="!canConfirm"
              @click="confirm"
            >
              Xác nhận bàn giao
            </button>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, reactive, watch } from 'vue'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'confirm'): void
}>()

const state = reactive({
  ironed: false,
  accessories: false,
  customerChecked: false,
})

const canConfirm = computed(
  () => state.ironed && state.accessories && state.customerChecked,
)

watch(
  () => props.open,
  (val) => {
    if (val) {
      state.ironed = false
      state.accessories = false
      state.customerChecked = false
    }
  },
)

function confirm() {
  if (!canConfirm.value) return
  emit('confirm')
}
</script>

<style scoped>
.handover-enter-active,
.handover-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.handover-enter-from,
.handover-leave-to {
  opacity: 0;
}

.handover-enter-from > div,
.handover-leave-to > div {
  transform: translateY(8px) scale(0.98);
}
</style>

