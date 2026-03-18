<template>
  <Teleport to="body">
    <Transition name="slide-over">
      <div
        v-if="open && customer"
        class="fixed inset-0 z-50 flex justify-end"
        aria-modal="true"
        role="dialog"
      >
        <div
          class="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
          @click="emit('close')"
        />
        <aside
          class="relative flex h-full w-full max-w-2xl flex-col bg-white shadow-xl sm:max-w-xl"
          @click.stop
        >
          <header class="flex shrink-0 items-start justify-between border-b border-champagne-dark/30 bg-cream/50 px-5 py-4">
            <div>
              <h2 class="font-display text-xl font-semibold text-slate-800">
                {{ customer.name }}
              </h2>
              <p class="mt-1 text-sm text-slate-600">
                {{ getRankLabel(customer.rentals) }} · Đã thuê {{ customer.rentals }} lần
              </p>
            </div>
            <button
              type="button"
              class="rounded-full p-2 text-slate-600 transition-colors hover:bg-white hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
              aria-label="Đóng"
              @click="emit('close')"
            >
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </header>

          <div class="admin-detail-scroll flex-1 overflow-y-auto px-5 py-4 text-sm leading-relaxed">
            <!-- Thông tin cá nhân -->
            <section class="mb-6">
              <h3 class="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                Thông tin cá nhân
              </h3>
              <dl class="grid gap-2 rounded-2xl border border-champagne-dark/30 bg-white px-4 py-3">
                <div class="flex justify-between gap-2">
                  <dt class="text-slate-600">Tên</dt>
                  <dd class="font-medium text-slate-800">{{ customer.name }}</dd>
                </div>
                <div v-if="customer.dateOfBirth" class="flex justify-between gap-2">
                  <dt class="text-slate-600">Ngày sinh</dt>
                  <dd class="font-medium text-slate-800">{{ formatDate(customer.dateOfBirth) }}</dd>
                </div>
                <div class="flex justify-between gap-2">
                  <dt class="text-slate-600">SĐT</dt>
                  <dd class="font-mono font-medium text-slate-800">{{ customer.phone }}</dd>
                </div>
                <div v-if="customer.facebook" class="flex justify-between gap-2">
                  <dt class="text-slate-600">Facebook</dt>
                  <dd>
                    <a :href="customer.facebook" target="_blank" rel="noopener" class="font-medium text-rose-gold underline-offset-2 hover:underline">
                      Link
                    </a>
                  </dd>
                </div>
                <div v-if="customer.zalo" class="flex justify-between gap-2">
                  <dt class="text-slate-600">Zalo</dt>
                  <dd>
                    <a :href="customer.zalo" target="_blank" rel="noopener" class="font-medium text-rose-gold underline-offset-2 hover:underline">
                      Link
                    </a>
                  </dd>
                </div>
              </dl>
            </section>

            <!-- Body Specs -->
            <section class="mb-6">
              <h3 class="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                Thông số hình thể (Body Specs)
              </h3>
              <div class="rounded-2xl border border-champagne-dark/30 bg-cream/50 px-4 py-4">
                <div class="grid grid-cols-2 gap-x-4 gap-y-3 text-base">
                  <div v-if="specs.height" class="flex justify-between">
                    <span class="text-slate-600">Cao</span>
                    <span class="font-semibold text-slate-800">{{ specs.height }} cm</span>
                  </div>
                  <div v-if="specs.weight" class="flex justify-between">
                    <span class="text-slate-600">Nặng</span>
                    <span class="font-semibold text-slate-800">{{ specs.weight }} kg</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-600">Vòng 1</span>
                    <span class="font-semibold text-slate-800">{{ specs.bust }} cm</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-600">Vòng 2</span>
                    <span class="font-semibold text-slate-800">{{ specs.waist }} cm</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-slate-600">Vòng 3</span>
                    <span class="font-semibold text-slate-800">{{ specs.hip }} cm</span>
                  </div>
                  <div v-if="specs.shoulder" class="flex justify-between">
                    <span class="text-slate-600">Vai</span>
                    <span class="font-semibold text-slate-800">{{ specs.shoulder }} cm</span>
                  </div>
                  <div v-if="specs.legLength" class="flex justify-between">
                    <span class="text-slate-600">Dài chân</span>
                    <span class="font-semibold text-slate-800">{{ specs.legLength }} cm</span>
                  </div>
                </div>
                <p v-if="specs.bodyNotes" class="mt-3 border-t border-champagne-dark/20 pt-3 text-slate-700">
                  <span class="font-medium text-slate-800">Ghi chú dáng:</span> {{ specs.bodyNotes }}
                </p>
              </div>
            </section>

            <!-- Lịch sử thuê -->
            <section class="mb-6">
              <h3 class="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                Lịch sử thuê đồ (Rental Timeline)
              </h3>
              <ul v-if="customer.rentalHistory.length" class="space-y-2">
                <li
                  v-for="item in customer.rentalHistory"
                  :key="item.id"
                  class="flex items-center justify-between gap-2 rounded-xl border border-champagne-dark/30 bg-white px-3 py-2"
                >
                  <div>
                    <p class="font-medium text-slate-800">{{ item.dressName }}</p>
                    <p class="text-xs text-slate-600">{{ item.sku }} · {{ item.date }}</p>
                  </div>
                  <span class="font-semibold text-rose-gold">{{ item.total }}</span>
                </li>
              </ul>
              <p v-else class="rounded-xl border border-champagne-dark/20 bg-cream/30 px-3 py-4 text-slate-600">
                Chưa có lịch sử thuê.
              </p>
            </section>

            <!-- Feedback -->
            <section v-if="customer.feedback" class="mb-6">
              <h3 class="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                Ghi chú sở thích
              </h3>
              <p class="rounded-2xl border border-champagne-dark/30 bg-cream/30 px-4 py-3 text-slate-800">
                {{ customer.feedback }}
              </p>
            </section>

            <!-- Tổng chi tiêu -->
            <section class="mb-6">
              <h3 class="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                Tổng chi tiêu
              </h3>
              <p class="rounded-2xl border border-rose-gold/30 bg-rose-gold/5 px-4 py-3 text-lg font-semibold text-slate-800">
                {{ customer.ltv }}
                <span class="text-sm font-normal text-slate-600">— Tham chiếu giảm giá tay cho khách VIP</span>
              </p>
            </section>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAdminCustomersStore, getCustomerRankLabel } from '@/stores/adminCustomers'
import type { BodySpecs } from '@/stores/adminCustomers'

const props = defineProps<{
  open: boolean
  customerId: number | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const store = useAdminCustomersStore()

const customer = computed(() =>
  props.customerId != null ? store.getById(props.customerId) : undefined,
)

const specs = computed((): BodySpecs => {
  const c = customer.value
  if (!c) return { bust: 0, waist: 0, hip: 0 }
  if (c.bodySpecs) return c.bodySpecs
  return {
    bust: c.measurements.bust,
    waist: c.measurements.waist,
    hip: c.measurements.hip,
  }
})

function formatDate(yyyyMmDd: string) {
  const [y, m, d] = yyyyMmDd.split('-')
  return `${d}/${m}/${y}`
}
</script>

<style scoped>
.admin-detail-scroll {
  scrollbar-width: thin;
}
.admin-detail-scroll::-webkit-scrollbar {
  width: 6px;
}
.admin-detail-scroll::-webkit-scrollbar-thumb {
  background-color: rgba(148, 148, 148, 0.45);
  border-radius: 9999px;
}

.slide-over-enter-active,
.slide-over-leave-active {
  transition: opacity 0.25s ease;
}
.slide-over-enter-active aside,
.slide-over-leave-active aside {
  transition: transform 0.25s ease;
}
.slide-over-enter-from,
.slide-over-leave-to {
  opacity: 0;
}
.slide-over-enter-from aside,
.slide-over-leave-to aside {
  transform: translateX(100%);
}
</style>
