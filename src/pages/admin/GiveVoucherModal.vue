<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[2px]"
        @click.self="emit('close')"
      >
        <div
          class="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl"
        >
          <header class="mb-4 flex items-start justify-between gap-2">
            <div>
              <p class="text-sm font-semibold text-slate-800">
                Tặng voucher riêng
              </p>
              <p class="text-[11px] text-slate-600">
                Mã sẽ được thêm vào ví voucher của khách. Khách sẽ thấy trong Dashboard.
              </p>
            </div>
            <button
              type="button"
              class="rounded-full p-1.5 text-slate-600 transition-colors hover:bg-cream hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
              @click="emit('close')"
            >
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </header>

          <p class="mb-2 text-[11px] font-medium text-slate-800">
            Chọn mã để tặng cho <span class="font-semibold">{{ customerName }}</span>
          </p>
          <select
            v-model="selectedCouponId"
            class="mb-4 w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
          >
            <option :value="null">-- Chọn mã --</option>
            <option
              v-for="c in activeCoupons"
              :key="c.id"
              :value="c.id"
            >
              {{ c.code }} — {{ c.name }}
            </option>
          </select>

          <footer class="flex justify-end gap-2">
            <button
              type="button"
              class="rounded-2xl border border-champagne-dark/60 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
              @click="emit('close')"
            >
              Hủy
            </button>
            <button
              type="button"
              class="rounded-2xl bg-rose-gold px-3 py-1.5 text-xs font-semibold text-cream shadow-sm transition-colors hover:bg-rose-gold-dark focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
              :disabled="!selectedCouponId"
              @click="confirm"
            >
              Xác nhận tặng
            </button>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useCouponsStore } from '@/stores/coupons'

const props = defineProps<{
  open: boolean
  customerName: string
  customerId: number
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'sent'): void
}>()

const store = useCouponsStore()
const { coupons } = storeToRefs(store)

const selectedCouponId = ref<number | null>(null)

const activeCoupons = computed(() =>
  coupons.value.filter((c) => c.status === 'active' && c.active),
)

watch(
  () => props.open,
  (v) => {
    if (v) {
      store.initIfEmpty()
      selectedCouponId.value = null
    }
  },
)

function confirm() {
  if (!selectedCouponId.value) return
  // TODO: API gửi voucher vào ví khách (customerId, couponId)
  emit('sent')
  emit('close')
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-active > div,
.modal-leave-active > div {
  transition: transform 0.2s ease;
}
.modal-enter-from > div,
.modal-leave-to > div {
  transform: scale(0.98);
}
</style>
