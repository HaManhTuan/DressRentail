<template>
  <section class="mx-auto max-w-3xl space-y-6">
    <header class="flex items-center justify-between">
      <div>
        <h2 class="font-display text-lg font-semibold text-slate-800">
          Tạo mã khuyến mãi
        </h2>
        <p class="text-xs text-slate-600">
          Thiết lập chi tiết voucher: loại giảm, giới hạn, thời hạn, đối tượng.
        </p>
      </div>
      <router-link
        :to="{ name: 'admin-coupons' }"
        class="text-xs font-semibold text-slate-600 underline-offset-2 hover:text-slate-800"
      >
        ← Quay lại danh sách
      </router-link>
    </header>

    <form class="space-y-6 rounded-2xl bg-white p-6 shadow-sm" @submit.prevent="handleSubmit">
      <!-- Basic Info -->
      <div class="space-y-3">
        <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
          Thông tin cơ bản
        </h3>
        <div>
          <label class="mb-1 block text-xs text-slate-800">Tên mã</label>
          <input
            v-model="form.name"
            type="text"
            class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
            placeholder="VD: Giảm 20% đơn đầu"
          />
          <p v-if="errors.name" class="mt-1 text-[11px] text-red-500">{{ errors.name }}</p>
        </div>
        <div>
          <label class="mb-1 block text-xs text-slate-800">Mã code (khách nhập)</label>
          <input
            v-model="form.code"
            type="text"
            class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 font-mono text-xs uppercase text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
            placeholder="SUMMER2026"
            @input="form.code = (form.code as string).toUpperCase()"
          />
          <p v-if="errors.code" class="mt-1 text-[11px] text-red-500">{{ errors.code }}</p>
        </div>
        <div>
          <label class="mb-1 block text-xs text-slate-800">Mô tả</label>
          <textarea
            v-model="form.description"
            rows="2"
            class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
            placeholder="Giảm 20% cho đơn hàng đầu tiên"
          />
        </div>
      </div>

      <!-- Discount Logic -->
      <div class="space-y-3">
        <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
          Loại giảm giá
        </h3>
        <div class="flex flex-wrap gap-4">
          <label class="flex cursor-pointer items-center gap-2 text-xs">
            <input v-model="form.type" type="radio" value="percent" class="text-rose-gold focus:ring-rose-gold/40" />
            <span>Giảm theo %</span>
          </label>
          <label class="flex cursor-pointer items-center gap-2 text-xs">
            <input v-model="form.type" type="radio" value="fixed" class="text-rose-gold focus:ring-rose-gold/40" />
            <span>Giảm tiền cố định</span>
          </label>
          <label class="flex cursor-pointer items-center gap-2 text-xs">
            <input v-model="form.type" type="radio" value="free-deposit" class="text-rose-gold focus:ring-rose-gold/40" />
            <span>Free cọc</span>
          </label>
        </div>
        <div v-if="form.type === 'percent'" class="grid gap-3 sm:grid-cols-2">
          <div>
            <label class="mb-1 block text-[11px] text-slate-600">Phần trăm (%)</label>
            <input
              v-model.number="form.value"
              type="number"
              min="1"
              max="100"
              class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
            />
          </div>
          <div>
            <label class="mb-1 block text-[11px] text-slate-600">Giảm tối đa (₫)</label>
            <input
              v-model.number="form.maxDiscount"
              type="number"
              min="0"
              class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
            />
          </div>
        </div>
        <div v-else-if="form.type === 'fixed'">
          <label class="mb-1 block text-[11px] text-slate-600">Số tiền giảm (₫)</label>
          <input
            v-model.number="form.value"
            type="number"
            min="0"
            class="w-full max-w-xs rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
          />
        </div>
        <div>
          <label class="mb-1 block text-[11px] text-slate-600">Đơn hàng tối thiểu (₫)</label>
          <input
            v-model.number="form.minOrder"
            type="number"
            min="0"
            class="w-full max-w-xs rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
          />
          <p v-if="errors.minOrder" class="mt-1 text-[11px] text-red-500">{{ errors.minOrder }}</p>
        </div>
      </div>

      <!-- Usage Limit -->
      <div class="space-y-3">
        <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
          Giới hạn sử dụng
        </h3>
        <div class="grid gap-3 sm:grid-cols-2">
          <div>
            <label class="mb-1 block text-[11px] text-slate-600">Mỗi khách dùng tối đa (lần)</label>
            <input
              v-model.number="form.perUserLimit"
              type="number"
              min="1"
              class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
            />
          </div>
          <div>
            <label class="mb-1 block text-[11px] text-slate-600">Tổng lượt dùng (cả shop)</label>
            <input
              v-model.number="form.limit"
              type="number"
              min="1"
              class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
            />
            <p class="mt-1 text-[10px] text-slate-600">Đã dùng: 0 / {{ form.limit }}</p>
          </div>
        </div>
      </div>

      <!-- Date Range -->
      <div class="space-y-3">
        <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
          Thời hạn
        </h3>
        <div class="grid gap-3 sm:grid-cols-2">
          <div>
            <label class="mb-1 block text-[11px] text-slate-600">Ngày bắt đầu</label>
            <input
              v-model="form.startDate"
              type="date"
              class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
            />
          </div>
          <div>
            <label class="mb-1 block text-[11px] text-slate-600">Ngày kết thúc</label>
            <input
              v-model="form.endDate"
              type="date"
              class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
            />
            <p v-if="errors.endDate" class="mt-1 text-[11px] text-red-500">{{ errors.endDate }}</p>
          </div>
        </div>
        <p class="text-[10px] text-slate-600">Múi giờ mặc định của hệ thống.</p>
      </div>

      <!-- Specific Target -->
      <div class="space-y-3">
        <h3 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
          Áp dụng cho
        </h3>
        <div class="flex flex-wrap gap-4">
          <label class="flex cursor-pointer items-center gap-2 text-xs">
            <input v-model="form.targetAll" type="radio" :value="true" class="text-rose-gold focus:ring-rose-gold/40" />
            <span>Tất cả váy</span>
          </label>
          <label class="flex cursor-pointer items-center gap-2 text-xs">
            <input v-model="form.targetAll" type="radio" :value="false" class="text-rose-gold focus:ring-rose-gold/40" />
            <span>Chỉ một số danh mục</span>
          </label>
        </div>
        <div v-if="!form.targetAll" class="flex flex-wrap gap-2">
          <label
            v-for="cat in categoryOptions"
            :key="cat"
            class="flex cursor-pointer items-center gap-1 rounded-full border border-champagne-dark/50 px-3 py-1.5 text-[11px] transition-colors duration-200 hover:bg-cream"
            :class="form.categories.includes(cat) ? 'border-rose-gold bg-rose-gold/10 text-slate-800' : 'text-slate-600'"
          >
            <input
              v-model="form.categories"
              type="checkbox"
              :value="cat"
              class="sr-only"
            />
            <span>{{ cat }}</span>
          </label>
        </div>
      </div>

      <div class="flex gap-3 border-t border-champagne-dark/20 pt-4">
        <button
          type="submit"
          class="rounded-2xl bg-rose-gold px-4 py-2 text-xs font-semibold text-cream shadow-sm transition-all duration-200 hover:bg-rose-gold-dark focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
        >
          Lưu & kích hoạt
        </button>
        <button
          type="button"
          class="rounded-2xl border border-champagne-dark/60 px-4 py-2 text-xs font-semibold text-slate-800 transition-colors duration-200 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
          @click="saveDraft"
        >
          Lưu nháp
        </button>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCouponsStore } from '@/stores/coupons'
import type { CouponType } from '@/stores/coupons'

const router = useRouter()
const store = useCouponsStore()

const categoryOptions = ['Váy cưới', 'Váy dạ hội', 'Đầm cocktail', 'Áo dài']

const form = reactive({
  name: '',
  code: '',
  description: '',
  type: 'percent' as CouponType,
  value: 20,
  maxDiscount: 500000,
  minOrder: 1000000,
  limit: 100,
  perUserLimit: 1,
  startDate: new Date().toISOString().slice(0, 10),
  endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  campaign: 'Khuyến mãi khai trương',
  targetAll: true,
  categories: [] as string[],
})

const errors = reactive<Record<string, string>>({})

function validate(): boolean {
  Object.keys(errors).forEach((k) => delete (errors as Record<string, unknown>)[k])
  if (!form.name.trim()) errors.name = 'Vui lòng nhập tên mã.'
  if (!form.code.trim()) errors.code = 'Vui lòng nhập mã code.'
  if (form.minOrder < 0) errors.minOrder = 'Đơn tối thiểu không hợp lệ.'
  if (form.startDate && form.endDate && form.endDate < form.startDate) {
    errors.endDate = 'Ngày kết thúc phải sau ngày bắt đầu.'
  }
  return Object.keys(errors).length === 0
}

function buildCoupon() {
  const maxDiscount =
    form.type === 'percent'
      ? form.maxDiscount
      : form.type === 'fixed'
        ? form.value
        : 0
  return {
    name: form.name.trim(),
    code: form.code.trim().toUpperCase(),
    description: form.description.trim(),
    type: form.type,
    value: form.type === 'free-deposit' ? 0 : form.value,
    maxDiscount,
    minOrder: form.minOrder,
    limit: form.limit,
    perUserLimit: form.perUserLimit,
    startDate: form.startDate,
    endDate: form.endDate,
    campaign: form.campaign,
    status: 'active' as const,
    active: true,
    categories: form.targetAll ? [] : [...form.categories],
  }
}

function handleSubmit() {
  if (!validate()) return
  store.addCoupon(buildCoupon())
  router.push({ name: 'admin-coupons' })
}

function saveDraft() {
  if (!form.name.trim() || !form.code.trim()) {
    errors.name = !form.name.trim() ? 'Vui lòng nhập tên mã.' : ''
    errors.code = !form.code.trim() ? 'Vui lòng nhập mã code.' : ''
    return
  }
  store.addCoupon({ ...buildCoupon(), status: 'expired', active: false })
  router.push({ name: 'admin-coupons' })
}
</script>
