<template>
  <section class="space-y-4">
    <header class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="font-display text-lg font-semibold text-slate-800">
          Mã khuyến mãi
        </h2>
        <p class="text-xs text-slate-600">
          Quản lý voucher dạng thẻ, bật/tắt nhanh khi cần.
        </p>
      </div>
      <router-link
        :to="{ name: 'admin-add-coupon' }"
        class="inline-flex items-center gap-2 rounded-2xl bg-rose-gold px-4 py-2 text-xs font-semibold text-cream shadow-sm transition-all duration-200 hover:bg-rose-gold-dark hover:shadow-luxury-hover focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
      >
        <span class="text-sm">+</span>
        Tạo mã mới
      </router-link>
    </header>

    <div class="flex flex-wrap items-center gap-3">
      <div class="relative flex-1 min-w-[200px] max-w-xs">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Tìm theo mã hoặc tên..."
          class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 pr-9 text-xs text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
        />
        <svg
          class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" />
        </svg>
      </div>
      <select
        v-model="campaignFilter"
        class="rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
      >
        <option value="">Tất cả chương trình</option>
        <option value="Khuyến mãi khai trương">Khuyến mãi khai trương</option>
        <option value="Tri ân khách VIP">Tri ân khách VIP</option>
      </select>
    </div>

    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <article
        v-for="coupon in filteredCoupons"
        :key="coupon.id"
        class="flex flex-col rounded-2xl bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md"
      >
        <div class="mb-3 flex items-start justify-between gap-2">
          <div>
            <p class="font-mono text-sm font-bold text-slate-800">
              {{ coupon.code }}
            </p>
            <p class="mt-0.5 text-[11px] text-slate-600">
              {{ coupon.name }}
            </p>
          </div>
          <span
            class="shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
            :class="coupon.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'"
          >
            {{ coupon.status === 'active' ? 'Active' : 'Expired' }}
          </span>
        </div>

        <div class="mb-2 flex flex-wrap gap-1">
          <span
            class="rounded-full px-2 py-0.5 text-[10px] font-medium"
            :class="typeBadgeClass(coupon.type)"
          >
            {{ typeLabel(coupon.type) }}
          </span>
          <span class="rounded-full bg-champagne/60 px-2 py-0.5 text-[10px] text-slate-800">
            {{ coupon.campaign }}
          </span>
        </div>

        <p class="mb-3 text-[11px] text-slate-600">
          Đã dùng: <span class="font-semibold text-slate-800">{{ coupon.used }}/{{ coupon.limit }}</span>
        </p>
        <div class="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-cream">
          <div
            class="h-full rounded-full bg-rose-gold/80 transition-all duration-300"
            :style="{ width: `${Math.min(100, (coupon.used / coupon.limit) * 100)}%` }"
          />
        </div>

        <div class="mt-auto flex items-center justify-between border-t border-champagne-dark/20 pt-3">
          <p class="text-[10px] text-slate-600">
            Bật/tắt nhanh nếu thấy lỗ
          </p>
          <button
            type="button"
            class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
            :class="coupon.active ? 'bg-emerald-500' : 'bg-slate-300'"
            :aria-pressed="coupon.active"
            @click="toggleCoupon(coupon.id)"
          >
            <span
              class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200"
              :class="coupon.active ? 'translate-x-5' : 'translate-x-0.5'"
            />
          </button>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useCouponsStore, type CouponType } from '@/stores/coupons'

const store = useCouponsStore()
const { coupons } = storeToRefs(store)

onMounted(() => store.initIfEmpty())

const searchQuery = ref('')
const campaignFilter = ref('')

const filteredCoupons = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  const camp = campaignFilter.value
  return coupons.value.filter((c) => {
    const matchSearch =
      !q ||
      c.code.toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q)
    const matchCamp = !camp || c.campaign === camp
    return matchSearch && matchCamp
  })
})

function typeLabel(type: CouponType) {
  if (type === 'percent') return 'Giảm %'
  if (type === 'fixed') return 'Giảm tiền mặt'
  return 'Free cọc'
}

function typeBadgeClass(type: CouponType) {
  if (type === 'percent') return 'bg-amber-50 text-amber-700'
  if (type === 'fixed') return 'bg-sky-50 text-sky-700'
  return 'bg-emerald-50 text-emerald-700'
}

function toggleCoupon(id: number) {
  store.toggleActive(id)
}
</script>
