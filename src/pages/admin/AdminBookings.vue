<template>
  <section class="space-y-4">
    <!-- Header + search + date filter -->
    <header class="space-y-3">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="font-display text-lg font-semibold text-slate-800">
            Đơn thuê
          </h2>
          <p class="text-xs text-slate-600">
            Bảng điều phối đơn thuê theo trạng thái và ngày trả đồ.
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Tìm theo tên khách hoặc mã đơn..."
            class="w-60 rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
          />
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-3 text-[11px]">
        <p class="text-slate-600">
          <span class="font-semibold text-slate-800">Lọc theo ngày trả đồ:</span>
        </p>
        <input
          v-model="returnDateFilter"
          type="date"
          class="rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-1 text-[11px] text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/30"
        />
        <button
          type="button"
          class="rounded-2xl border border-champagne-dark/60 px-2.5 py-1 font-semibold text-[10px] text-slate-800 transition-all duration-200 hover:bg-cream focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
          @click="setTodayFilter"
        >
          Hôm nay
        </button>
        <button
          v-if="returnDateFilter"
          type="button"
          class="text-[10px] text-slate-600 underline-offset-2 hover:underline"
          @click="returnDateFilter = ''"
        >
          Xóa lọc ngày trả
        </button>
      </div>
    </header>

    <!-- Status tabs -->
    <div class="flex flex-wrap gap-2 border-b border-champagne-dark/20 text-xs">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        class="relative rounded-t-2xl px-4 py-2 font-semibold"
        :class="activeTab === tab.key ? 'text-slate-800' : 'text-slate-600'"
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
        <span
          v-if="activeTab === tab.key"
          class="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-rose-gold"
        />
      </button>
    </div>

    <!-- Orders table -->
    <div class="overflow-hidden rounded-2xl bg-white shadow-sm">
      <table class="min-w-full divide-y divide-champagne-dark/20 text-left text-xs">
        <thead class="bg-cream/70 text-[11px] uppercase tracking-[0.22em] text-slate-600">
          <tr>
            <th class="px-4 py-3">Mã đơn</th>
            <th class="px-4 py-3">Khách hàng</th>
            <th class="px-4 py-3">Sản phẩm</th>
            <th class="px-4 py-3">Lịch trình</th>
            <th class="px-4 py-3">Tài chính</th>
            <th class="px-4 py-3 text-right">Thao tác</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-champagne-dark/10 bg-white text-[11px]">
          <tr
            v-for="booking in filteredBookings"
            :key="booking.id"
            class="transition-colors duration-150"
            :class="rowClass(booking)"
          >
            <!-- Mã đơn -->
            <td class="px-4 py-3 align-top">
              <div class="flex items-center gap-1">
                <span
                  class="inline-flex h-4 w-4 items-center justify-center rounded-full border border-champagne-dark/60 bg-cream text-[9px] text-slate-600"
                  :title="booking.source === 'walk-in' ? 'Đơn tại cửa hàng' : 'Đơn online'"
                >
                  <svg
                    v-if="booking.source === 'walk-in'"
                    class="h-3 w-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="1.6"
                      d="M3 11.5L12 4l9 7.5M5 10.5V20h4v-5h6v5h4v-9.5"
                    />
                  </svg>
                  <svg
                    v-else
                    class="h-3 w-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="1.6"
                      d="M12 3a9 9 0 100 18 9 9 0 000-18z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="1.4"
                      d="M2.5 12h19M12 2.5s-3 3.5-3 9.5 3 9.5 3 9.5"
                    />
                  </svg>
                </span>
                <p class="font-mono text-xs font-semibold text-slate-800">
                  {{ booking.code }}
                </p>
              </div>
              <div class="mt-0.5 inline-flex items-center gap-1">
                <span
                  class="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold"
                  :class="statusPillClass(booking.status)"
                >
                  {{ statusLabel(booking.status) }}
                </span>
              </div>
            </td>

            <!-- Khách hàng -->
            <td class="px-4 py-3 align-top">
              <p class="text-[11px] font-semibold text-slate-800">
                {{ booking.customer }}
              </p>
              <button
                type="button"
                class="mt-0.5 text-[11px] text-rose-gold underline-offset-2 hover:underline"
                @click="openContact(booking.phone)"
              >
                {{ booking.phone }}
              </button>
            </td>

            <!-- Sản phẩm -->
            <td class="px-4 py-3 align-top">
              <div class="flex items-center gap-2">
                <div class="h-10 w-10 overflow-hidden rounded-lg bg-champagne-light">
                  <img
                    :src="booking.image"
                    :alt="booking.dress"
                    class="h-full w-full object-cover"
                  />
                </div>
                <div class="space-y-0.5">
                  <p class="text-[11px] font-medium text-slate-800">
                    {{ booking.dress }}
                  </p>
                  <p class="text-[10px] text-slate-600">
                    SKU: {{ booking.sku }} · Size {{ booking.size }}
                  </p>
                </div>
              </div>
            </td>

            <!-- Lịch trình -->
            <td class="px-4 py-3 align-top">
              <p>
                <span class="font-semibold text-slate-800">{{ booking.pickupDate }}</span>
                →
                <span class="font-semibold text-slate-800">{{ booking.returnDate }}</span>
              </p>
              <p class="mt-0.5">
                <span class="rounded-full bg-cream px-2 py-0.5 text-[10px] font-semibold text-slate-800">
                  {{ booking.days }} ngày
                </span>
              </p>
            </td>

            <!-- Tài chính -->
            <td class="px-4 py-3 align-top">
              <p class="text-[11px] font-semibold text-slate-800">
                {{ booking.total }}
              </p>
              <p class="mt-0.5">
                <span
                  class="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold"
                  :class="booking.depositCollected ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'"
                >
                  {{ booking.depositCollected ? 'Đã cọc' : 'Chưa cọc' }}
                </span>
              </p>
            </td>

            <!-- Quick actions -->
            <td class="px-4 py-3 align-top text-right">
              <div class="inline-flex flex-col items-end gap-1">
                <button
                  type="button"
                  class="inline-flex items-center gap-1 rounded-2xl border border-champagne-dark/60 px-3 py-1 font-semibold text-slate-800 transition-all duration-200 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                  @click="openDetail(booking)"
                >
                  <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Xem chi tiết
                </button>
                <button
                  v-if="booking.status === 'pending'"
                  type="button"
                  class="rounded-2xl border border-rose-gold px-3 py-1 font-semibold text-rose-gold transition-all duration-200 hover:bg-rose-gold hover:text-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                  @click="confirmDeposit(booking.id)"
                >
                  Xác nhận cọc
                </button>
                <button
                  type="button"
                  class="rounded-2xl border border-champagne-dark/70 px-3 py-1 font-semibold text-slate-800 transition-all duration-200 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                  @click="printInvoice(booking.id)"
                >
                  In hóa đơn
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <OrderDetailModal
      :open="detailOpen"
      :booking="selectedBooking"
      @close="detailOpen = false"
      @complete="handleComplete"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import OrderDetailModal from './OrderDetailModal.vue'
import { useAdminBookingsStore, type BookingItem, type BookingStatus } from '@/stores/adminBookings'

type TabKey = 'all' | 'pending' | 'upcoming' | 'rented' | 'history'

const tabs = [
  { key: 'all' as const, label: 'Tất cả' },
  { key: 'pending' as const, label: 'Chờ xác nhận' },
  { key: 'upcoming' as const, label: 'Chờ lấy đồ' },
  { key: 'rented' as const, label: 'Đang thuê' },
  { key: 'history' as const, label: 'Hoàn tất / Quá hạn' },
]

const store = useAdminBookingsStore()
const { bookings } = storeToRefs(store)

onMounted(() => {
  store.initIfEmpty()
})

const activeTab = ref<TabKey>('all')
const searchQuery = ref('')
const returnDateFilter = ref('')

const detailOpen = ref(false)
const selectedBooking = ref<BookingItem | null>(null)

const filteredBookings = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return bookings.value.filter((b) => {
    const matchTab =
      activeTab.value === 'all'
        ? true
        : activeTab.value === 'history'
          ? b.status === 'overdue' || b.status === 'completed'
          : b.status === activeTab.value
    const matchQuery =
      !q ||
      b.customer.toLowerCase().includes(q) ||
      b.code.toLowerCase().includes(q)
    const matchReturnDate =
      !returnDateFilter.value || isSameReturnDate(b.returnDate, returnDateFilter.value)
    return matchTab && matchQuery && matchReturnDate
  })
})

function rowClass(booking: BookingItem) {
  if (isDueToday(booking) && booking.status !== 'completed' && booking.status !== 'overdue') {
    return 'bg-red-50/70 hover:bg-red-100/70'
  }
  return 'hover:bg-cream/60'
}

function statusLabel(status: BookingStatus) {
  switch (status) {
    case 'pending':
      return 'Chờ xác nhận'
    case 'upcoming':
      return 'Chờ lấy đồ'
    case 'rented':
      return 'Đang thuê'
    case 'overdue':
      return 'Quá hạn'
    case 'completed':
      return 'Hoàn tất'
    default:
      return String(status)
  }
}

function statusPillClass(status: BookingStatus) {
  if (status === 'pending') {
    return 'bg-amber-50 text-amber-700'
  }
  if (status === 'upcoming') {
    return 'bg-sky-50 text-sky-700'
  }
  if (status === 'rented') {
    return 'bg-indigo-50 text-indigo-700'
  }
  if (status === 'overdue') {
    return 'bg-red-50 text-red-600'
  }
  if (status === 'completed') {
    return 'bg-emerald-50 text-emerald-700'
  }
  return 'bg-champagne/60 text-slate-800'
}

function confirmDeposit(id: number) {
  store.updateBooking(id, { status: 'upcoming', depositCollected: true })
}

function openContact(phone: string) {
  const normalized = phone.replace(/\D+/g, '')
  // eslint-disable-next-line no-undef
  window.open(`https://zalo.me/${normalized}`, '_blank')
}

function printInvoice(_id: number) {
  // TODO: mở modal/route in hóa đơn
}

function openDetail(booking: BookingItem) {
  selectedBooking.value = booking
  detailOpen.value = true
}

function handleComplete(payload: { id: number; internalNote: string; incidentFee: number }) {
  store.updateBooking(payload.id, {
    status: 'completed',
    note: payload.internalNote || 'Đã hoàn tất đơn · Đã xử lý kiểm đồ.',
  })
  detailOpen.value = false
}

function isDueToday(booking: BookingItem) {
  const [d, m, y] = booking.returnDate.split('/').map((v) => Number(v))
  const returnDate = new Date(y, m - 1, d)
  const today = new Date()
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  return returnDate.getTime() === t.getTime()
}

function isSameReturnDate(returnDateStr: string, filter: string) {
  const [d, m, y] = returnDateStr.split('/').map((v) => Number(v))
  const normalized = new Date(y, m - 1, d)
  const [fy, fm, fd] = filter.split('-').map((v) => Number(v))
  const filterDate = new Date(fy, fm - 1, fd)
  return (
    normalized.getFullYear() === filterDate.getFullYear() &&
    normalized.getMonth() === filterDate.getMonth() &&
    normalized.getDate() === filterDate.getDate()
  )
}

function setTodayFilter() {
  const today = new Date()
  const yyyy = today.getFullYear()
  const mm = String(today.getMonth() + 1).padStart(2, '0')
  const dd = String(today.getDate()).padStart(2, '0')
  returnDateFilter.value = `${yyyy}-${mm}-${dd}`
}
</script>
