<template>
  <section class="space-y-4">
    <header class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="font-display text-xl font-semibold text-slate-800">
          Danh sách Khách hàng
        </h2>
        <p class="mt-1 text-sm text-slate-600">
          Hồ sơ số đo, hạng thân thiết và lịch sử thuê.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <div class="relative flex-1 min-w-[200px] sm:min-w-[280px]">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Tìm theo tên hoặc SĐT..."
            class="w-full rounded-2xl border border-champagne-dark/50 bg-cream px-4 py-3 text-lg text-slate-800 placeholder-slate-500 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
          />
          <svg
            class="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <button
          type="button"
          class="rounded-2xl bg-rose-gold px-4 py-3 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-rose-gold-dark focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
          @click="openQuickAdd"
        >
          Thêm khách nhanh
        </button>
      </div>
    </header>

    <div class="overflow-hidden rounded-2xl border border-champagne-dark/30 bg-white shadow-sm">
      <div class="overflow-x-auto">
        <table class="w-full min-w-[800px] border-collapse text-left text-sm leading-relaxed">
          <thead>
            <tr class="border-b border-champagne-dark/30 bg-cream/70">
              <th class="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                Khách hàng
              </th>
              <th class="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                SĐT
              </th>
              <th class="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                Số đo (V1 · V2 · V3)
              </th>
              <th class="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                Lịch sử
              </th>
              <th class="px-4 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="customer in filteredCustomers"
              :key="customer.id"
              class="border-b border-champagne-dark/20 transition-colors hover:bg-cream/40"
            >
              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <div
                    class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-gold/90 text-base font-semibold text-cream"
                  >
                    {{ getInitials(customer.name) }}
                  </div>
                  <div>
                    <p class="flex items-center gap-1.5 font-semibold text-slate-800">
                      {{ customer.name }}
                      <span
                        v-if="isBirthdayMonth(customer.dateOfBirth)"
                        class="inline-flex items-center justify-center rounded-full bg-blush p-1"
                        title="Sinh nhật trong tháng này"
                      >
                        <svg class="h-4 w-4 text-rose-gold" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 6.5a2.5 2.5 0 012.5 2.5v.5H17a1 1 0 011 1v2a1 1 0 01-1 1h-2v4h2a1 1 0 011 1v2a1 1 0 01-1 1H7a1 1 0 01-1-1v-2a1 1 0 011-1h2v-4H6a1 1 0 01-1-1v-2a1 1 0 011-1h2.5v-.5a2.5 2.5 0 012.5-2.5z" />
                        </svg>
                      </span>
                    </p>
                    <p class="text-xs text-slate-600">
                      {{ getRankLabel(customer.rentals) }}
                    </p>
                  </div>
                </div>
              </td>
              <td class="px-4 py-3">
                <div class="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    class="group flex items-center gap-2 rounded-lg px-2 py-1 font-mono text-slate-800 transition-colors hover:bg-cream"
                    :title="`Copy: ${formatPhone(customer.phone)}`"
                    @click="copyPhone(customer.phone)"
                  >
                    <span>{{ formatPhone(customer.phone) }}</span>
                    <svg class="h-4 w-4 text-slate-500 opacity-0 transition-opacity group-hover:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                  <a
                    :href="zaloChatUrl(customer.phone)"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#0068FF] text-white shadow-sm transition-colors duration-200 hover:bg-[#0052CC] focus:outline-none focus:ring-2 focus:ring-[#0068FF] focus:ring-offset-2"
                    title="Nhắn Zalo — gửi ảnh mẫu váy mới cho khách"
                    aria-label="Mở Zalo chat với khách"
                  >
                    <span class="text-[15px] font-black leading-none tracking-tight" aria-hidden="true">Z</span>
                  </a>
                </div>
              </td>
              <td class="px-4 py-3">
                <span class="font-medium text-slate-800">
                  {{ customer.measurements.bust }} · {{ customer.measurements.waist }} · {{ customer.measurements.hip }}
                  <span class="text-slate-600">cm</span>
                </span>
              </td>
              <td class="px-4 py-3">
                <span
                  class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
                  :class="customer.rentals > 3 ? 'bg-violet-100 text-violet-800' : 'bg-slate-100 text-slate-700'"
                >
                  Đã thuê: {{ customer.rentals }} lần
                </span>
              </td>
              <td class="px-4 py-3 text-right">
                <div class="flex flex-wrap justify-end gap-2">
                  <button
                    type="button"
                    class="rounded-xl border border-champagne-dark/60 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                    @click="openDetail(customer)"
                  >
                    Xem chi tiết
                  </button>
                  <button
                    type="button"
                    class="rounded-xl border border-champagne-dark/60 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                    @click="openRentalHistory(customer)"
                  >
                    Lịch sử thuê
                  </button>
                  <button
                    type="button"
                    class="rounded-xl border border-rose-gold/70 px-3 py-1.5 text-xs font-semibold text-rose-gold transition-colors hover:bg-rose-gold/10 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                    @click="openGiveVoucher(customer)"
                  >
                    Tặng Voucher
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p
        v-if="filteredCustomers.length === 0"
        class="px-4 py-8 text-center text-sm text-slate-600"
      >
        Không tìm thấy khách hàng nào. Thử đổi từ khóa hoặc thêm khách mới.
      </p>
    </div>

    <GiveVoucherModal
      :open="giveVoucherOpen"
      :customer-name="selectedForVoucher?.name ?? ''"
      :customer-id="selectedForVoucher?.id ?? 0"
      @close="giveVoucherOpen = false"
      @sent="onVoucherSent"
    />
    <QuickAddCustomer
      :open="quickAddOpen"
      @close="quickAddOpen = false"
      @saved="onQuickAddSaved"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import {
  useAdminCustomersStore,
  getCustomerRankLabel,
  isBirthdayMonth,
} from '@/stores/adminCustomers'
import type { CustomerItem } from '@/stores/adminCustomers'
import GiveVoucherModal from './GiveVoucherModal.vue'
import QuickAddCustomer from './QuickAddCustomer.vue'

const router = useRouter()
const store = useAdminCustomersStore()
const { customers } = storeToRefs(store)

const searchQuery = ref('')
const giveVoucherOpen = ref(false)
const quickAddOpen = ref(false)
const selectedForVoucher = ref<CustomerItem | null>(null)

const filteredCustomers = computed(() => {
  const q = searchQuery.value.trim().toLowerCase().replace(/\s+/g, '')
  if (!q) return customers.value
  const norm = (s: string) => s.toLowerCase().replace(/\D+/g, '').replace(/\s+/g, '')
  return customers.value.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      norm(c.name).includes(q) ||
      c.phone.replace(/\D+/g, '').includes(q.replace(/\D+/g, '')) ||
      norm(c.phone).includes(q),
  )
})

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .map((s) => s[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

function getRankLabel(rentals: number) {
  return getCustomerRankLabel(rentals)
}

function formatPhone(phone: string) {
  const d = phone.replace(/\D+/g, '')
  if (d.length <= 4) return d
  if (d.length <= 7) return `${d.slice(0, 3)} ${d.slice(3)}`
  return `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`
}

function zaloChatUrl(phone: string) {
  const digits = phone.replace(/\D+/g, '')
  return `https://zalo.me/${digits}`
}

async function copyPhone(phone: string) {
  try {
    await window.navigator.clipboard.writeText(phone.replace(/\s+/g, ''))
    // Optional: toast "Đã copy SĐT"
  } catch {
    // fallback
  }
}

function openDetail(customer: CustomerItem) {
  router.push({ name: 'admin-customer-detail', params: { id: String(customer.id) } })
}

function openRentalHistory(customer: CustomerItem) {
  router.push({ name: 'admin-customer-history', params: { id: String(customer.id) } })
}

function openGiveVoucher(customer: CustomerItem) {
  selectedForVoucher.value = customer
  giveVoucherOpen.value = true
}

function onVoucherSent() {
  selectedForVoucher.value = null
}

function openQuickAdd() {
  quickAddOpen.value = true
}

function onQuickAddSaved() {
  quickAddOpen.value = false
}
</script>
