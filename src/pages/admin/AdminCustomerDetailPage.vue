<template>
  <div v-if="customer" class="mx-auto max-w-4xl font-admin-sans text-lg text-slate-800">
    <!-- Header + breadcrumb -->
    <nav class="mb-6 flex items-center gap-2 text-sm text-slate-600">
      <router-link
        :to="{ name: 'admin-customers' }"
        class="cursor-pointer font-medium text-rose-gold transition-colors hover:text-rose-gold-dark focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
      >
        Khách hàng
      </router-link>
      <span aria-hidden="true">/</span>
      <span class="font-semibold text-slate-800">{{ customer.name }}</span>
    </nav>

    <header class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div class="flex items-center gap-4">
        <div
          class="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-rose-gold/90 text-xl font-bold text-cream"
        >
          {{ getInitials(customer.name) }}
        </div>
        <div>
          <h1 class="font-display text-2xl font-bold text-slate-900">
            {{ customer.name }}
          </h1>
          <p class="mt-1 text-base text-slate-600">
            {{ getRankLabel(customer.rentals) }} · Đã thuê {{ customer.rentals }} lần
          </p>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <a
          :href="zaloUrl(customer.phone)"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#0068FF] px-4 py-2.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#0052CC] focus:outline-none focus:ring-2 focus:ring-[#0068FF] focus:ring-offset-2"
        >
          <span class="text-lg font-black leading-none">Z</span>
          Nhắn Zalo
        </a>
        <button
          type="button"
          class="cursor-pointer rounded-2xl border border-rose-gold/70 px-4 py-2.5 text-base font-semibold text-rose-gold transition-colors hover:bg-rose-gold/10 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
          @click="openGiveVoucher"
        >
          Tặng Voucher
        </button>
      </div>
    </header>

    <!-- Tabs -->
    <div class="mb-6 flex gap-1 rounded-2xl border border-champagne-dark/25 bg-cream/40 p-1">
      <button
        type="button"
        class="flex-1 cursor-pointer rounded-xl px-4 py-2.5 text-base font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
        :class="activeTab === 'info' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-800'"
        @click="setTab('info')"
      >
        Thông tin
      </button>
      <button
        type="button"
        class="flex-1 cursor-pointer rounded-xl px-4 py-2.5 text-base font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
        :class="activeTab === 'history' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-800'"
        @click="setTab('history')"
      >
        Lịch sử thuê
      </button>
    </div>

    <!-- Tab: Thông tin -->
    <div v-show="activeTab === 'info'" class="space-y-8">
      <section class="rounded-2xl border border-champagne-dark/25 bg-white p-6 shadow-sm">
        <h2 class="mb-4 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
          Thông tin cá nhân
        </h2>
        <dl class="grid gap-3 text-base sm:grid-cols-2">
          <div class="flex justify-between gap-2 rounded-xl bg-slate-50/80 px-4 py-2 sm:block sm:bg-transparent sm:px-0 sm:py-0">
            <dt class="text-slate-600">Tên</dt>
            <dd class="font-semibold text-slate-800">{{ customer.name }}</dd>
          </div>
          <div v-if="customer.dateOfBirth" class="flex justify-between gap-2 rounded-xl bg-slate-50/80 px-4 py-2 sm:block sm:bg-transparent sm:px-0 sm:py-0">
            <dt class="text-slate-600">Ngày sinh</dt>
            <dd class="font-semibold text-slate-800">{{ formatDate(customer.dateOfBirth) }}</dd>
          </div>
          <div class="flex justify-between gap-2 rounded-xl bg-slate-50/80 px-4 py-2 sm:block sm:bg-transparent sm:px-0 sm:py-0">
            <dt class="text-slate-600">SĐT</dt>
            <dd class="font-mono font-semibold text-slate-800">{{ customer.phone }}</dd>
          </div>
          <div v-if="customer.facebook" class="flex justify-between gap-2 rounded-xl bg-slate-50/80 px-4 py-2 sm:block sm:bg-transparent sm:px-0 sm:py-0">
            <dt class="text-slate-600">Facebook</dt>
            <dd>
              <a :href="customer.facebook" target="_blank" rel="noopener" class="font-semibold text-rose-gold underline-offset-2 hover:underline">Link</a>
            </dd>
          </div>
          <div v-if="customer.zalo" class="flex justify-between gap-2 rounded-xl bg-slate-50/80 px-4 py-2 sm:block sm:bg-transparent sm:px-0 sm:py-0">
            <dt class="text-slate-600">Zalo</dt>
            <dd>
              <a :href="customer.zalo" target="_blank" rel="noopener" class="font-semibold text-rose-gold underline-offset-2 hover:underline">Link</a>
            </dd>
          </div>
        </dl>
      </section>

      <section class="rounded-2xl border border-champagne-dark/25 bg-white p-6 shadow-sm">
        <h2 class="mb-4 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
          Thông số hình thể (Body Specs)
        </h2>
        <div class="rounded-2xl border border-champagne-dark/20 bg-cream/40 px-5 py-4">
          <div class="grid gap-x-6 gap-y-3 text-base sm:grid-cols-2">
            <div v-if="specs.height" class="flex justify-between">
              <span class="text-slate-600">Cao</span>
              <span class="font-bold text-slate-800">{{ specs.height }} cm</span>
            </div>
            <div v-if="specs.weight" class="flex justify-between">
              <span class="text-slate-600">Nặng</span>
              <span class="font-bold text-slate-800">{{ specs.weight }} kg</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-600">Vòng 1</span>
              <span class="font-bold text-slate-800">{{ specs.bust }} cm</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-600">Vòng 2</span>
              <span class="font-bold text-slate-800">{{ specs.waist }} cm</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-600">Vòng 3</span>
              <span class="font-bold text-slate-800">{{ specs.hip }} cm</span>
            </div>
            <div v-if="specs.shoulder" class="flex justify-between">
              <span class="text-slate-600">Vai</span>
              <span class="font-bold text-slate-800">{{ specs.shoulder }} cm</span>
            </div>
            <div v-if="specs.legLength" class="flex justify-between">
              <span class="text-slate-600">Dài chân</span>
              <span class="font-bold text-slate-800">{{ specs.legLength }} cm</span>
            </div>
          </div>
          <p v-if="specs.bodyNotes" class="mt-4 border-t border-champagne-dark/20 pt-3 text-slate-700">
            <span class="font-semibold text-slate-800">Ghi chú dáng:</span> {{ specs.bodyNotes }}
          </p>
        </div>
      </section>

      <section v-if="customer.feedback" class="rounded-2xl border border-champagne-dark/25 bg-white p-6 shadow-sm">
        <h2 class="mb-4 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
          Ghi chú sở thích
        </h2>
        <p class="rounded-2xl border border-champagne-dark/20 bg-cream/30 px-4 py-3 text-slate-800">
          {{ customer.feedback }}
        </p>
      </section>

      <section class="rounded-2xl border border-rose-gold/25 bg-rose-gold/5 p-6 shadow-sm">
        <h2 class="mb-4 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
          Tổng chi tiêu
        </h2>
        <p class="text-2xl font-bold text-slate-900">
          {{ customer.ltv }}
        </p>
        <p class="mt-1 text-sm text-slate-600">
          Tham chiếu giảm giá tay cho khách VIP
        </p>
      </section>
    </div>

    <!-- Tab: Lịch sử thuê -->
    <div v-show="activeTab === 'history'" class="rounded-2xl border border-champagne-dark/25 bg-white shadow-sm">
      <div class="border-b border-champagne-dark/25 px-4 py-3 sm:px-6">
        <h2 class="text-lg font-bold text-slate-900">
          Lịch sử thuê đồ
        </h2>
        <p class="mt-1 text-sm text-slate-600">
          {{ customer.rentals }} lần thuê · Tổng {{ customer.ltv }}
        </p>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[500px] text-left text-base">
          <thead class="bg-slate-50 text-sm font-bold uppercase tracking-wide text-slate-600">
            <tr>
              <th class="px-4 py-3">Thời gian</th>
              <th class="px-4 py-3">Váy / SKU</th>
              <th class="px-4 py-3 text-right">Số tiền</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in customer.rentalHistory"
              :key="item.id"
              class="border-t border-champagne-dark/15 transition-colors hover:bg-cream/40"
            >
              <td class="px-4 py-3 font-medium text-slate-800">
                {{ item.date }}
              </td>
              <td class="px-4 py-3">
                <p class="font-semibold text-slate-900">{{ item.dressName }}</p>
                <p class="font-mono text-sm text-slate-600">{{ item.sku }}</p>
              </td>
              <td class="px-4 py-3 text-right font-bold text-rose-gold-dark">
                {{ item.total }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p
        v-if="!customer.rentalHistory.length"
        class="px-4 py-12 text-center text-slate-600 sm:px-6"
      >
        Chưa có lịch sử thuê.
      </p>
    </div>

    <GiveVoucherModal
      :open="giveVoucherOpen"
      :customer-name="customer.name"
      :customer-id="customer.id"
      @close="giveVoucherOpen = false"
      @sent="giveVoucherOpen = false"
    />
  </div>

  <div v-else class="rounded-2xl border border-amber-200 bg-amber-50 px-6 py-8 text-center">
    <p class="font-semibold text-amber-900">Không tìm thấy khách hàng.</p>
    <router-link
      :to="{ name: 'admin-customers' }"
      class="mt-4 inline-block cursor-pointer font-medium text-rose-gold hover:underline"
    >
      Quay lại danh sách
    </router-link>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAdminCustomersStore, getCustomerRankLabel } from '@/stores/adminCustomers'
import type { BodySpecs, CustomerItem } from '@/stores/adminCustomers'
import GiveVoucherModal from './GiveVoucherModal.vue'

const route = useRoute()
const router = useRouter()
const store = useAdminCustomersStore()

const giveVoucherOpen = ref(false)
const activeTab = ref<'info' | 'history'>('info')

const customerId = computed(() => {
  const id = route.params.id
  if (typeof id !== 'string') return null
  const n = parseInt(id, 10)
  return Number.isFinite(n) ? n : null
})

const customer = computed((): CustomerItem | undefined => {
  const id = customerId.value
  return id != null ? store.getById(id) : undefined
})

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

watch(
  () => route.query.tab,
  (tab) => {
    activeTab.value = tab === 'history' ? 'history' : 'info'
  },
  { immediate: true },
)

function setTab(tab: 'info' | 'history') {
  activeTab.value = tab
  const query = tab === 'history' ? { tab: 'history' } : {}
  if (route.query.tab === (tab === 'history' ? 'history' : undefined)) return
  router.replace({ query })
}

function getInitials(name: string) {
  return name.split(/\s+/).map((s) => s[0]).slice(0, 2).join('').toUpperCase()
}

function formatDate(yyyyMmDd: string) {
  const [y, m, d] = yyyyMmDd.split('-')
  return `${d}/${m}/${y}`
}

function zaloUrl(phone: string) {
  return `https://zalo.me/${phone.replace(/\D+/g, '')}`
}

function openGiveVoucher() {
  giveVoucherOpen.value = true
}
</script>
