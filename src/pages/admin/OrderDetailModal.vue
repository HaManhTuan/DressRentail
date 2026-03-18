<template>
  <Teleport to="body">
    <Transition name="order-panel">
      <div
        v-if="open && booking"
        class="fixed inset-0 z-[60] flex justify-end bg-black/20 backdrop-blur-[2px]"
        @click.self="handleClose"
      >
        <aside
          class="flex h-full w-full max-w-xl flex-col bg-white shadow-2xl ring-1 ring-champagne-dark/30"
        >
          <!-- Header -->
          <header class="flex items-center justify-between border-b border-champagne-dark/20 px-5 py-4">
            <div>
              <p class="text-[11px] uppercase tracking-[0.18em] text-slate-600">
                Chi tiết đơn thuê
              </p>
              <p class="font-mono text-sm font-semibold text-slate-800">
                {{ booking.code }}
              </p>
            </div>
            <button
              type="button"
              class="rounded-full p-2 text-slate-600 transition-colors duration-200 hover:bg-cream hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
              @click="handleClose"
            >
              <span class="sr-only">Đóng</span>
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </header>

          <!-- Body -->
          <div class="order-scroll flex-1 space-y-6 overflow-y-auto px-5 py-4 text-xs text-slate-800">
            <!-- Timeline -->
            <section>
              <h3 class="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
                Trạng thái đơn
              </h3>
              <div class="rounded-2xl bg-cream px-4 py-3">
                <div class="flex items-center justify-between gap-2">
                  <div
                    v-for="(step, index) in steps"
                    :key="step.key"
                    class="flex flex-1 flex-col items-center text-center"
                  >
                    <div class="flex items-center gap-1">
                      <div
                        class="flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-semibold"
                        :class="stepClass(index)"
                      >
                        {{ index + 1 }}
                      </div>
                    </div>
                    <p class="mt-1 text-[10px]" :class="stepActive(index) ? 'text-slate-800' : 'text-slate-600'">
                      {{ step.label }}
                    </p>
                    <div v-if="index < steps.length - 1" class="mt-1 h-[1px] w-full bg-gradient-to-r from-champagne-dark/40 to-transparent" />
                  </div>
                </div>
              </div>
            </section>

            <!-- Checklist kiểm đồ -->
            <section>
              <div class="mb-2 flex items-center justify-between">
                <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
                  Kiểm tra khi nhận lại đồ
                </h3>
                <span
                  class="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700"
                >
                  Bắt buộc trước khi hoàn tất
                </span>
              </div>
              <div class="space-y-2 rounded-2xl border border-champagne-dark/30 bg-cream px-4 py-3">
                <label class="flex cursor-pointer items-start gap-2 text-[11px]">
                  <input
                    v-model="checklist.intact"
                    type="checkbox"
                    class="mt-0.5 h-3 w-3 rounded border-champagne-dark/50 text-rose-gold focus:ring-rose-gold/40"
                  />
                  <span>Váy không rách, không sờn chỉ</span>
                </label>
                <label class="flex cursor-pointer items-start gap-2 text-[11px]">
                  <input
                    v-model="checklist.clean"
                    type="checkbox"
                    class="mt-0.5 h-3 w-3 rounded border-champagne-dark/50 text-rose-gold focus:ring-rose-gold/40"
                  />
                  <span>Không có vết bẩn khó giặt (rượu vang, dầu mỡ, mực...)</span>
                </label>
                <label class="flex cursor-pointer items-start gap-2 text-[11px]">
                  <input
                    v-model="checklist.accessories"
                    type="checkbox"
                    class="mt-0.5 h-3 w-3 rounded border-champagne-dark/50 text-rose-gold focus:ring-rose-gold/40"
                  />
                  <span>Đủ phụ kiện kèm theo (dây đai, cúc rời, khăn choàng...)</span>
                </label>
              </div>
            </section>

            <!-- Incident report -->
            <section>
              <div class="mb-2 flex items-center justify-between">
                <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
                  Xử lý sự cố
                </h3>
                <span class="text-[10px] text-slate-600">
                  Nếu đồ hỏng, nhập phí đền bù bên dưới
                </span>
              </div>
              <div class="space-y-2 rounded-2xl border border-rose-gold/30 bg-white px-4 py-3">
                <div class="flex items-center gap-2">
                  <label class="w-24 text-[11px] text-slate-600">Phí đền bù</label>
                  <input
                    v-model="incidentFee"
                    type="number"
                    min="0"
                    class="w-32 rounded-xl border border-champagne-dark/50 px-2 py-1 text-[11px] focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
                    placeholder="0"
                  />
                  <span class="text-[11px] text-slate-600">₫</span>
                </div>
                <p class="text-[10px] text-slate-600">
                  Tiền cọc: <span class="font-semibold text-slate-800">{{ booking.deposit }}</span>
                </p>
                <p class="text-[10px] text-slate-600">
                  Khách được hoàn lại:
                  <span class="font-semibold text-emerald-700">
                    {{ formattedRefund }}
                  </span>
                  <span v-if="numericIncidentFee > numericDeposit" class="ml-1 text-[10px] text-red-500">
                    (Phí > cọc, cần thu thêm từ khách)
                  </span>
                </p>
              </div>
            </section>

            <!-- Ghi chú nội bộ -->
            <section>
              <h3 class="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
                Ghi chú nội bộ
              </h3>
              <textarea
                v-model="internalNote"
                rows="3"
                class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-[11px] text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
                placeholder="Ví dụ: Khách rất kỹ tính, cần ủi đồ phẳng lỳ trước khi giao..."
              />
            </section>

            <!-- Phiếu thuê (print template) -->
            <section>
              <div class="mb-2 flex items-center justify-between">
                <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
                  Phiếu thuê (A5/A4)
                </h3>
                <button
                  type="button"
                  class="hidden-print inline-flex items-center gap-1 rounded-2xl border border-champagne-dark/70 px-3 py-1 text-[11px] font-semibold text-slate-800 transition-all duration-200 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                  @click="printReceipt"
                >
                  Xuất phiếu thuê
                </button>
              </div>
              <div
                id="print-receipt"
                class="rounded-2xl border border-champagne-dark/40 bg-white px-5 py-4 text-[11px] text-slate-800 print:shadow-none"
              >
                <div class="mb-3 flex items-baseline justify-between">
                  <div>
                    <p class="text-xs font-semibold uppercase tracking-[0.22em]">
                      DressRentail
                    </p>
                    <p class="text-[10px] text-slate-600">
                      Phiếu thuê trang phục
                    </p>
                  </div>
                  <p class="font-mono text-[11px]">
                    Mã đơn: <span class="font-semibold">{{ booking.code }}</span>
                  </p>
                </div>

                <div class="mb-3 grid grid-cols-2 gap-3">
                  <div class="space-y-1">
                    <p class="text-[10px] text-slate-600">Khách hàng</p>
                    <p class="text-[11px] font-semibold">
                      {{ booking.customer }}
                    </p>
                    <p class="text-[10px]">
                      SĐT: {{ booking.phone }}
                    </p>
                  </div>
                  <div class="space-y-1">
                    <p class="text-[10px] text-slate-600">Lịch thuê</p>
                    <p class="text-[10px]">
                      Ngày lấy: <span class="font-semibold">{{ booking.pickupDate }}</span>
                    </p>
                    <p class="text-[10px]">
                      Ngày trả dự kiến:
                      <span class="font-semibold">{{ booking.returnDate }}</span>
                    </p>
                  </div>
                </div>

                <div class="mb-3 space-y-1">
                  <p class="text-[10px] text-slate-600">Thông tin sản phẩm</p>
                  <p class="text-[11px] font-semibold">
                    {{ booking.dress }}
                  </p>
                  <p class="text-[10px]">
                    SKU: {{ booking.sku }} · Size {{ booking.size }}
                  </p>
                  <p class="text-[10px]">
                    Tổng tiền thuê: <span class="font-semibold">{{ booking.total }}</span>
                  </p>
                  <p class="text-[10px]">
                    Tiền cọc: <span class="font-semibold">{{ booking.deposit }}</span>
                  </p>
                </div>

                <div class="space-y-1 text-[10px] leading-relaxed text-slate-800">
                  <p class="font-semibold">Cam kết giữ đồ</p>
                  <p>
                    Khách hàng cam kết giữ gìn trang phục trong tình trạng tốt, không làm rách,
                    cháy, hỏng form dáng hoặc thất lạc phụ kiện đi kèm. Mọi hư hại sẽ được tính phí
                    theo thỏa thuận của cửa hàng.
                  </p>
                  <p>
                    Trong trường hợp trả trễ so với ngày dự kiến, cửa hàng có quyền thu thêm phụ phí
                    theo bảng giá hiện hành.
                  </p>
                </div>

                <div class="mt-4 grid grid-cols-2 gap-6 text-[10px]">
                  <div class="space-y-6">
                    <p class="font-semibold">Đại diện cửa hàng</p>
                    <div class="h-12 border-b border-dashed border-champagne-dark/60" />
                  </div>
                  <div class="space-y-6">
                    <p class="font-semibold">Khách hàng</p>
                    <div class="h-12 border-b border-dashed border-champagne-dark/60" />
                  </div>
                </div>
              </div>
            </section>
          </div>

          <!-- Footer actions -->
          <footer class="hidden-print border-t border-champagne-dark/20 px-5 py-3 text-[11px]">
            <div class="flex items-center justify-between gap-3">
              <p class="text-[10px] text-slate-600">
                Để bấm <span class="font-semibold text-slate-800">Hoàn tất đơn</span>, cần tick đủ checklist.
              </p>
              <div class="flex gap-2">
                <button
                  type="button"
                  class="rounded-2xl border border-champagne-dark/60 px-3 py-1 font-semibold text-slate-800 transition-all duration-200 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                  @click="handleClose"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  class="rounded-2xl px-3 py-1 font-semibold text-cream shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
                  :class="canComplete ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-300 cursor-not-allowed'"
                  :disabled="!canComplete"
                  @click="completeOrder"
                >
                  Hoàn tất đơn
                </button>
              </div>
            </div>
          </footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'

interface BookingDetail {
  id: number
  code: string
  customer: string
  phone: string
  dress: string
  sku: string
  size: string
  pickupDate: string
  returnDate: string
  total: string
  deposit: string
  status: string
}

const props = defineProps<{
  open: boolean
  booking: BookingDetail | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'complete', payload: { id: number; internalNote: string; incidentFee: number }): void
}>()

const steps = [
  { key: 'placed', label: 'Khách đặt' },
  { key: 'deposit', label: 'Đã cọc' },
  { key: 'shipped', label: 'Đã giao đồ' },
  { key: 'returned', label: 'Đã nhận lại' },
  { key: 'done', label: 'Hoàn tất' },
] as const

const checklist = reactive({
  intact: false,
  clean: false,
  accessories: false,
})

const incidentFee = ref(0)
const internalNote = ref('')

const numericDeposit = computed(() => {
  if (!props.booking) return 0
  const raw = props.booking.deposit.replace(/[^\d]/g, '')
  return raw ? Number(raw) : 0
})

const numericIncidentFee = computed(() => Number(incidentFee.value || 0))

const refundAmount = computed(() => {
  const diff = numericDeposit.value - numericIncidentFee.value
  return diff > 0 ? diff : 0
})

const formattedRefund = computed(() =>
  refundAmount.value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' }),
)

const canComplete = computed(
  () => checklist.intact && checklist.clean && checklist.accessories,
)

watch(
  () => props.open,
  (val) => {
    if (val) {
      checklist.intact = false
      checklist.clean = false
      checklist.accessories = false
      incidentFee.value = 0
      internalNote.value = ''
    }
  },
)

function stepIndexFromStatus(status: string) {
  if (status === 'pending') return 0
  if (status === 'upcoming') return 1
  if (status === 'rented') return 2
  if (status === 'overdue') return 3
  if (status === 'completed') return 4
  return 0
}

function stepActive(index: number) {
  if (!props.booking) return false
  return index <= stepIndexFromStatus(props.booking.status)
}

function stepClass(index: number) {
  if (!props.booking) {
    return 'border-champagne-dark/40 bg-white text-slate-600'
  }
  const current = stepIndexFromStatus(props.booking.status)
  if (index < current) {
    return 'border-emerald-500 bg-emerald-500 text-cream'
  }
  if (index === current) {
    return 'border-rose-gold bg-rose-gold text-cream'
  }
  return 'border-champagne-dark/40 bg-white text-slate-600'
}

function handleClose() {
  emit('close')
}

function completeOrder() {
  if (!props.booking || !canComplete.value) return
  emit('complete', {
    id: props.booking.id,
    internalNote: internalNote.value,
    incidentFee: numericIncidentFee.value,
  })
}

function printReceipt() {
  // eslint-disable-next-line no-undef
  window.print()
}
</script>

<style scoped>
.order-scroll {
  scrollbar-width: thin;
  scrollbar-color: rgba(148, 163, 184, 0.8) transparent;
}

.order-scroll::-webkit-scrollbar {
  width: 6px;
}

.order-scroll::-webkit-scrollbar-track {
  background: transparent;
}

.order-scroll::-webkit-scrollbar-thumb {
  background-color: rgba(148, 163, 184, 0.8);
  border-radius: 999px;
}

.order-panel-enter-active,
.order-panel-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.order-panel-enter-from,
.order-panel-leave-to {
  opacity: 0;
}

.order-panel-enter-from aside,
.order-panel-leave-to aside {
  transform: translateX(100%);
}

@media print {
  .hidden-print {
    display: none !important;
  }

  .order-scroll {
    overflow: visible !important;
  }

  aside {
    box-shadow: none !important;
    border: none !important;
  }

  #print-receipt {
    border: none !important;
    box-shadow: none !important;
  }
}
</style>

