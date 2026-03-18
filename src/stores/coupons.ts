import { defineStore } from 'pinia'
import { ref } from 'vue'

export type CouponType = 'percent' | 'fixed' | 'free-deposit'
export type CouponStatus = 'active' | 'expired'

export interface CouponItem {
  id: number
  code: string
  name: string
  description: string
  type: CouponType
  status: CouponStatus
  /** percent: 1-100, fixed: amount VND, free-deposit: 0 */
  value: number
  /** max discount VND (for percent), 0 = no cap */
  maxDiscount: number
  minOrder: number
  used: number
  limit: number
  perUserLimit: number
  startDate: string
  endDate: string
  campaign: string
  active: boolean
  categories: string[]
}

const now = new Date()
const future = new Date(now.getFullYear(), now.getMonth() + 2, 1)
const past = new Date(now.getFullYear(), now.getMonth() - 1, 15)

function yyyyMmDd(d: Date) {
  return d.toISOString().slice(0, 10)
}

const INITIAL: CouponItem[] = [
  {
    id: 1,
    code: 'SUMMER2026',
    name: 'Giảm mùa hè',
    description: 'Giảm 20% cho đơn hàng đầu tiên',
    type: 'percent',
    status: 'active',
    value: 20,
    maxDiscount: 500000,
    minOrder: 1000000,
    used: 45,
    limit: 100,
    perUserLimit: 1,
    startDate: yyyyMmDd(now),
    endDate: yyyyMmDd(future),
    campaign: 'Khuyến mãi khai trương',
    active: true,
    categories: [],
  },
  {
    id: 2,
    code: 'VIP100K',
    name: 'Tri ân VIP',
    description: 'Giảm 100.000đ cho khách VIP',
    type: 'fixed',
    status: 'active',
    value: 100000,
    maxDiscount: 100000,
    minOrder: 500000,
    used: 12,
    limit: 50,
    perUserLimit: 2,
    startDate: yyyyMmDd(now),
    endDate: yyyyMmDd(future),
    campaign: 'Tri ân khách VIP',
    active: true,
    categories: [],
  },
  {
    id: 3,
    code: 'FREEDEPOSIT',
    name: 'Free cọc lần đầu',
    description: 'Miễn cọc cho đơn đầu tiên (áp dụng theo chính sách)',
    type: 'free-deposit',
    status: 'active',
    value: 0,
    maxDiscount: 0,
    minOrder: 2000000,
    used: 8,
    limit: 30,
    perUserLimit: 1,
    startDate: yyyyMmDd(now),
    endDate: yyyyMmDd(future),
    campaign: 'Khuyến mãi khai trương',
    active: true,
    categories: [],
  },
  {
    id: 4,
    code: 'OLD2025',
    name: 'Mã cũ hết hạn',
    description: 'Mã đã hết hạn',
    type: 'percent',
    status: 'expired',
    value: 10,
    maxDiscount: 200000,
    minOrder: 500000,
    used: 20,
    limit: 20,
    perUserLimit: 1,
    startDate: yyyyMmDd(past),
    endDate: yyyyMmDd(past),
    campaign: 'Khuyến mãi khai trương',
    active: false,
    categories: [],
  },
]

export const useCouponsStore = defineStore('coupons', () => {
  const coupons = ref<CouponItem[]>([])

  function initIfEmpty() {
    if (coupons.value.length === 0) {
      coupons.value = INITIAL.map((c) => ({ ...c }))
    }
  }

  function addCoupon(coupon: Omit<CouponItem, 'id' | 'used'>) {
    const id = Math.max(0, ...coupons.value.map((c) => c.id)) + 1
    coupons.value.push({
      ...coupon,
      id,
      used: 0,
    })
  }

  function toggleActive(id: number) {
    const c = coupons.value.find((x) => x.id === id)
    if (c) c.active = !c.active
  }

  /** Validate and compute discount for checkout. Returns { ok, discount, error } */
  function validateForCheckout(
    code: string,
    orderSubtotal: number,
    deposit: number,
    categories: string[]
  ): { ok: boolean; discount: number; error?: string } {
    const normalized = code.trim().toUpperCase()
    if (!normalized) return { ok: false, discount: 0, error: 'Vui lòng nhập mã' }
    const c = coupons.value.find((x) => x.code.toUpperCase() === normalized)
    if (!c) return { ok: false, discount: 0, error: 'Mã không tồn tại' }
    if (!c.active) return { ok: false, discount: 0, error: 'Mã đã bị tạm dừng' }
    if (c.status === 'expired') return { ok: false, discount: 0, error: 'Mã đã hết hạn' }
    const today = yyyyMmDd(new Date())
    if (today < c.startDate) return { ok: false, discount: 0, error: 'Mã chưa đến ngày áp dụng' }
    if (today > c.endDate) return { ok: false, discount: 0, error: 'Mã đã hết hạn' }
    if (c.used >= c.limit) return { ok: false, discount: 0, error: 'Mã đã hết lượt sử dụng' }
    const orderTotal = orderSubtotal + deposit
    if (orderTotal < c.minOrder) {
      return {
        ok: false,
        discount: 0,
        error: `Đơn hàng chưa đủ ${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(c.minOrder)}`,
      }
    }
    if (c.categories.length > 0) {
      const match = categories.some((cat) => c.categories.includes(cat))
      if (!match) return { ok: false, discount: 0, error: 'Mã không áp dụng cho danh mục này' }
    }
    let discount = 0
    if (c.type === 'percent') {
      discount = Math.min(Math.round((orderSubtotal * c.value) / 100), c.maxDiscount || orderSubtotal)
    } else if (c.type === 'fixed') {
      discount = Math.min(c.value, orderSubtotal)
    } else if (c.type === 'free-deposit') {
      discount = Math.min(deposit, orderSubtotal)
    }
    return { ok: true, discount }
  }

  function formatVnd(n: number) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n)
  }

  return {
    coupons,
    initIfEmpty,
    addCoupon,
    toggleActive,
    validateForCheckout,
    formatVnd,
  }
})
