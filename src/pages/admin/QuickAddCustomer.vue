<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[2px] p-4"
        @click.self="emit('close')"
      >
        <div class="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
          <header class="mb-4 flex items-start justify-between gap-2">
            <div>
              <h2 class="text-lg font-semibold text-slate-800">
                Thêm khách nhanh
              </h2>
              <p class="mt-1 text-xs text-slate-600">
                Nhập tên, SĐT và số đo 3 vòng. Có thể tạo đơn ngay sau khi lưu.
              </p>
            </div>
            <button
              type="button"
              class="rounded-full p-1.5 text-slate-600 transition-colors hover:bg-cream hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
              aria-label="Đóng"
              @click="emit('close')"
            >
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </header>

          <form class="space-y-4" @submit.prevent="submit">
            <div>
              <label class="mb-1 block text-xs font-semibold text-slate-800">Tên khách hàng</label>
              <input
                v-model="form.name"
                type="text"
                required
                placeholder="Ví dụ: Nguyễn Thu Lan"
                class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-4 py-3 text-sm text-slate-800 placeholder-slate-500 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
              />
            </div>

            <div>
              <label class="mb-1 block text-xs font-semibold text-slate-800">Số điện thoại</label>
              <input
                v-model="form.phone"
                type="tel"
                required
                placeholder="0901234567"
                class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-4 py-3 text-sm text-slate-800 placeholder-slate-500 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
              />
            </div>

            <div>
              <label class="mb-2 block text-xs font-semibold text-slate-800">Số đo 3 vòng (cm)</label>
              <div class="grid grid-cols-3 gap-3">
                <div v-for="key in measureKeys" :key="key" class="rounded-2xl border border-champagne-dark/40 bg-cream p-2">
                  <p class="mb-1.5 text-center text-[10px] font-medium uppercase text-slate-600">
                    {{ key }}
                  </p>
                  <div class="flex items-center justify-center gap-1">
                    <button
                      type="button"
                      class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-lg font-bold text-slate-800 shadow-sm transition-colors hover:bg-rose-gold/20 active:scale-95 touch-manipulation"
                      aria-label="Giảm"
                      @click="stepMeasure(key, -1)"
                    >
                      −
                    </button>
                    <input
                      v-model.number="form.measurements[key]"
                      type="number"
                      min="50"
                      max="150"
                      class="w-14 rounded-lg border-0 bg-transparent py-1 text-center text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-rose-gold/40"
                      @input="clampMeasure(key)"
                    />
                    <button
                      type="button"
                      class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-lg font-bold text-slate-800 shadow-sm transition-colors hover:bg-rose-gold/20 active:scale-95 touch-manipulation"
                      aria-label="Tăng"
                      @click="stepMeasure(key, 1)"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <footer class="flex flex-col gap-2 pt-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                class="rounded-2xl border border-champagne-dark/60 px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                @click="emit('close')"
              >
                Hủy
              </button>
              <button
                type="submit"
                class="rounded-2xl bg-rose-gold px-4 py-3 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-rose-gold-dark focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
              >
                Lưu & Tạo đơn ngay
              </button>
            </footer>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminCustomersStore } from '@/stores/adminCustomers'
import type { CustomerMeasurement } from '@/stores/adminCustomers'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'saved', customerId: number): void
}>()

const router = useRouter()
const store = useAdminCustomersStore()

const measureKeys: (keyof CustomerMeasurement)[] = ['bust', 'waist', 'hip']

const form = reactive({
  name: '',
  phone: '',
  measurements: {
    bust: 85,
    waist: 65,
    hip: 90,
  } as CustomerMeasurement,
})

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      form.name = ''
      form.phone = ''
      form.measurements = { bust: 85, waist: 65, hip: 90 }
    }
  },
)

function clamp(val: number) {
  return Math.max(50, Math.min(150, Number.isNaN(val) ? 80 : val))
}

function clampMeasure(key: keyof CustomerMeasurement) {
  const v = form.measurements[key]
  form.measurements[key] = clamp(typeof v === 'number' ? v : parseInt(String(v), 10) || 80)
}

function stepMeasure(key: keyof CustomerMeasurement, delta: number) {
  form.measurements[key] = clamp(form.measurements[key] + delta)
}

function submit() {
  const name = form.name.trim()
  const phone = form.phone.trim()
  if (!name || !phone) return
  const id = store.addCustomer({
    name,
    phone,
    measurements: { ...form.measurements },
  })
  emit('saved', id)
  router.push({
    name: 'admin-quick-booking',
    query: { prefillCustomerId: String(id) },
  })
}
</script>
