<template>
  <section class="grid gap-6 lg:grid-cols-5">
    <!-- Left: sản phẩm nhanh -->
    <div class="lg:col-span-3 space-y-4">
      <header class="flex items-center justify-between gap-3">
        <div>
          <h2 class="font-display text-lg font-semibold text-slate-800">
            Thuê nhanh tại quầy
          </h2>
          <p class="text-xs text-slate-600">
            Tìm váy và chốt đơn walk-in chỉ trong vài bước.
          </p>
        </div>
        <div class="hidden text-[11px] text-slate-600 md:block">
          <span class="font-semibold text-slate-800">{{ adminCart.length }}</span>
          <span> sản phẩm trong giỏ</span>
        </div>
      </header>

      <div class="rounded-2xl bg-white p-4 shadow-sm">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div class="flex-1">
            <div class="relative">
              <input
                v-model="productSearch"
                type="text"
                placeholder="Nhập tên váy hoặc mã SKU để tìm nhanh..."
                class="w-full rounded-2xl border border-champagne-dark/50 bg-cream px-3 py-2 text-xs text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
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
          </div>
          <p class="text-[11px] text-slate-600">
            Gợi ý: Admin có thể nhập **SKU** mà không cần barcode.
          </p>
        </div>

        <div class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <button
            v-for="product in filteredProducts"
            :key="product.sku"
            type="button"
            class="group flex flex-col overflow-hidden rounded-2xl border border-champagne-dark/40 bg-cream text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-rose-gold/70 hover:shadow-luxury-hover"
            @click="addToCart(product)"
          >
            <div class="relative h-32 w-full overflow-hidden bg-champagne-light">
              <img
                :src="product.image"
                :alt="product.name"
                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span
                class="absolute left-2 top-2 rounded-full bg-charcoal/80 px-2 py-0.5 text-[10px] font-mono text-cream"
              >
                {{ product.sku }}
              </span>
            </div>
            <div class="flex flex-1 flex-col gap-1 px-3 py-2 text-[11px]">
              <p class="line-clamp-2 font-medium text-slate-800">
                {{ product.name }}
              </p>
              <p class="text-[10px] text-slate-600">
                Size: {{ product.size }} · Màu: {{ product.color }}
              </p>
              <div class="mt-auto flex items-center justify-between">
                <p class="text-[11px] font-semibold text-slate-800">
                  {{ product.price }}
                </p>
                <span class="text-[10px] text-emerald-700">
                  Cọc: {{ product.deposit }}
                </span>
              </div>
            </div>
          </button>
        </div>
      </div>

      <!-- Giỏ hàng Admin -->
      <div class="rounded-2xl bg-white p-4 shadow-sm">
        <div class="mb-2 flex items-center justify-between text-xs">
          <p class="font-semibold text-slate-800">
            Giỏ hàng tại quầy
          </p>
          <button
            v-if="adminCart.length"
            type="button"
            class="text-[10px] text-slate-600 underline-offset-2 hover:underline"
            @click="adminCart = []"
          >
            Xóa hết
          </button>
        </div>
        <div v-if="!adminCart.length" class="rounded-xl bg-cream px-3 py-4 text-[11px] text-slate-600">
          Chưa có sản phẩm nào. Hãy click vào váy ở danh sách bên trên để thêm nhanh vào giỏ.
        </div>
        <div
          v-else-if="measurements && sizeWarningProduct"
          class="mb-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-800"
        >
          <span class="font-semibold">Lưu ý size:</span> Số đo khách hơi lớn so với váy <strong>{{ sizeWarningProduct.name }}</strong> (Size {{ sizeWarningProduct.size }}), nàng kiểm tra lại nhé!
        </div>
        <ul v-if="adminCart.length" class="space-y-2 text-[11px]">
          <li
            v-for="item in adminCart"
            :key="item.sku"
            class="flex items-center justify-between gap-2 rounded-xl border border-champagne-dark/40 bg-cream px-3 py-2"
          >
            <div class="flex items-center gap-2">
              <div class="h-10 w-8 overflow-hidden rounded-lg bg-champagne-light">
                <img :src="item.image" :alt="item.name" class="h-full w-full object-cover" />
              </div>
              <div>
                <p class="line-clamp-1 font-medium text-slate-800">
                  {{ item.name }}
                </p>
                <p class="text-[10px] text-slate-600">
                  {{ item.sku }} · Size {{ item.size }}
                </p>
              </div>
            </div>
            <button
              type="button"
              class="rounded-full p-1 text-slate-600 transition-colors duration-150 hover:bg-champagne-light hover:text-slate-800"
              @click="removeFromCart(item.sku)"
            >
              <svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </li>
        </ul>
      </div>
    </div>

    <!-- Right: khách + cấu hình thuê -->
    <div class="lg:col-span-2 space-y-4">
      <!-- Khách hàng -->
      <div class="rounded-2xl bg-white p-4 shadow-sm">
        <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
          Khách hàng tại quầy
        </p>

        <div class="mt-3 space-y-3 text-xs">
          <div>
            <label class="mb-1 block text-[11px] text-slate-600">
              Số điện thoại
            </label>
            <div class="flex gap-2">
              <input
                v-model="customerPhone"
                type="tel"
                placeholder="Nhập SĐT khách..."
                class="flex-1 rounded-2xl border border-champagne-dark/50 bg-cream px-3 py-2 text-xs text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
              />
              <button
                type="button"
                class="rounded-2xl border border-champagne-dark/60 px-3 py-2 text-[11px] font-semibold text-slate-800 transition-all duration-200 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                @click="lookupCustomer"
              >
                Tìm
              </button>
            </div>
            <p v-if="customerSource === 'existing'" class="mt-1 text-[10px] text-emerald-700">
              Đã tìm thấy khách quen trong hệ thống.
            </p>
            <p v-else-if="customerSource === 'new'" class="mt-1 text-[10px] text-slate-600">
              Khách mới · Nhập nhanh tên bên dưới.
            </p>
          </div>

          <div>
            <label class="mb-1 block text-[11px] text-slate-600">
              Tên khách hàng
            </label>
            <input
              v-model="customerName"
              type="text"
              placeholder="Ví dụ: Nguyễn Thu Lan"
              class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
            />
          </div>

          <div v-if="measurements" class="grid grid-cols-3 gap-2 text-[10px]">
            <div class="rounded-xl bg-cream px-2 py-1.5">
              <p class="text-slate-600">Vòng 1</p>
              <p class="font-semibold text-slate-800">{{ measurements.bust }} cm</p>
            </div>
            <div class="rounded-xl bg-cream px-2 py-1.5">
              <p class="text-slate-600">Vòng 2</p>
              <p class="font-semibold text-slate-800">{{ measurements.waist }} cm</p>
            </div>
            <div class="rounded-xl bg-cream px-2 py-1.5">
              <p class="text-slate-600">Vòng 3</p>
              <p class="font-semibold text-slate-800">{{ measurements.hip }} cm</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Cấu hình thuê nhanh -->
      <div class="rounded-2xl bg-white p-4 shadow-sm">
        <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
          Cấu hình thuê nhanh
        </p>

        <div class="mt-3 space-y-3 text-xs">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="mb-1 block text-[11px] text-slate-600">
                Ngày trả dự kiến
              </label>
              <input
                v-model="returnDate"
                type="date"
                class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-[11px] text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/30"
              />
              <p class="mt-1 text-[10px] text-slate-600">
                Mặc định +3 ngày từ hôm nay (có thể chỉnh).
              </p>
            </div>
            <div>
              <label class="mb-1 block text-[11px] text-slate-600">
                Giảm giá trực tiếp (₫)
              </label>
              <input
                v-model.number="discount"
                type="number"
                min="0"
                class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-[11px] text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/30"
                placeholder="0"
              />
              <p class="mt-1 text-[10px] text-slate-600">
                Dùng khi khách quen hoặc voucher đặc biệt.
              </p>
            </div>
          </div>

          <div class="mt-3">
            <label class="mb-1 block text-[11px] text-slate-600">
              Mã giảm giá
            </label>
            <div class="flex gap-2">
              <input
                v-model="couponCode"
                type="text"
                placeholder="Nhập mã (VD: SUMMER2026)"
                class="flex-1 rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 font-mono text-[11px] uppercase text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/30"
                @keyup.enter="applyCoupon"
              />
              <button
                type="button"
                class="cursor-pointer shrink-0 rounded-2xl border border-rose-gold px-3 py-2 text-[11px] font-semibold text-rose-gold transition-colors duration-200 hover:bg-rose-gold hover:text-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                @click="applyCoupon"
              >
                Áp dụng
              </button>
            </div>
            <p v-if="couponError" class="mt-1 text-[10px] text-red-500">
              {{ couponError }}
            </p>
            <p v-else-if="couponDiscount > 0" class="mt-1 text-[10px] font-medium text-emerald-600">
              Đã áp mã: -{{ formattedCouponDiscount }}
            </p>
          </div>

          <div class="mt-2 rounded-2xl bg-cream px-3 py-3 text-[11px]">
            <div class="flex items-center justify-between">
              <span class="text-slate-600">Tổng giá thuê</span>
              <span class="font-semibold text-slate-800">
                {{ formattedTotalRent }}
              </span>
            </div>
            <div class="mt-1 flex items-center justify-between">
              <span class="text-slate-600">Tổng tiền cọc</span>
              <span class="font-semibold text-slate-800">
                {{ formattedTotalDeposit }}
              </span>
            </div>
            <div class="mt-1 flex items-center justify-between">
              <span class="text-slate-600">Giảm giá trực tiếp</span>
              <span class="font-semibold text-rose-gold">
                -{{ formattedDiscount }}
              </span>
            </div>
            <div v-if="couponDiscount > 0" class="mt-1 flex items-center justify-between">
              <span class="text-slate-600">Mã giảm giá</span>
              <span class="font-semibold text-emerald-600">
                -{{ formattedCouponDiscount }}
              </span>
            </div>
            <div class="mt-2 border-t border-champagne-dark/40 pt-2">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-semibold text-slate-800">
                  Khách thanh toán tại quầy
                </span>
                <span class="text-sm font-semibold text-emerald-700">
                  {{ formattedPayable }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- One-click action -->
      <div class="rounded-2xl bg-white p-4 shadow-sm">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p class="text-[11px] text-slate-600">
            Khi bấm,
            <span class="font-semibold text-slate-800">
              hệ thống sẽ tạo đơn "Đang thuê" nguồn Walk-in
            </span>
            và trừ kho tạm thời.
          </p>
          <button
            type="button"
            class="inline-flex items-center justify-center gap-2 rounded-2xl bg-charcoal px-4 py-2 text-xs font-semibold text-cream shadow-sm transition-all duration-200 hover:bg-black focus:outline-none focus:ring-2 focus:ring-rose-gold/60"
            :disabled="!canConfirm"
            :class="!canConfirm ? 'cursor-not-allowed opacity-60' : ''"
            @click="handleConfirm"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M5 13l4 4L19 7" />
            </svg>
            Xác nhận &amp; Giao đồ ngay
          </button>
        </div>
        <p v-if="!canConfirm" class="mt-1 text-[10px] text-red-500">
          Cần ít nhất 1 sản phẩm, SĐT và tên khách để chốt đơn.
        </p>
      </div>
    </div>

    <InStoreHandover
      :open="handoverOpen"
      @close="handoverOpen = false"
      @confirm="finalizeHandover"
    />

    <!-- Toast -->
    <Transition name="quick-toast">
      <div
        v-if="toastMessage"
        class="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-2xl bg-charcoal px-4 py-2 text-xs font-medium text-cream shadow-lg"
      >
        {{ toastMessage }}
      </div>
    </Transition>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import InStoreHandover from './InStoreHandover.vue'
import { useAdminBookingsStore } from '@/stores/adminBookings'
import { useCouponsStore } from '@/stores/coupons'
import { useAdminCustomersStore } from '@/stores/adminCustomers'
import type { CustomerMeasurement } from '@/stores/adminCustomers'

interface QuickProduct {
  sku: string
  name: string
  size: string
  color: string
  price: number
  deposit: number
  image: string
}

type CustomerSource = 'none' | 'existing' | 'new'

const productSearch = ref('')
const customerPhone = ref('')
const customerName = ref('')
const measurements = ref<CustomerMeasurement | null>(null)
const customerSource = ref<CustomerSource>('none')
const returnDate = ref('')
const discount = ref(0)
const handoverOpen = ref(false)
const toastMessage = ref('')

const route = useRoute()
const router = useRouter()
const adminBookingsStore = useAdminBookingsStore()
const couponsStore = useCouponsStore()
const adminCustomersStore = useAdminCustomersStore()

const couponCode = ref('')
const couponError = ref('')
const couponDiscount = ref(0)

const products = ref<QuickProduct[]>([
  {
    sku: 'EV-PL-001',
    name: 'Váy dạ hội pha lê',
    size: 'S',
    color: 'Bạc',
    price: 1200000,
    deposit: 1000000,
    image:
      'https://images.unsplash.com/photo-1544133782-15a116b45c25?auto=format&fit=crop&w=500&q=80',
  },
  {
    sku: 'CT-ST-009',
    name: 'Đầm cocktail satin vai lệch',
    size: 'M',
    color: 'Đỏ',
    price: 900000,
    deposit: 800000,
    image:
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=500&q=80',
  },
  {
    sku: 'EV-ST-008',
    name: 'Váy satin cổ V xẻ tà',
    size: 'L',
    color: 'Xanh ngọc',
    price: 1000000,
    deposit: 900000,
    image:
      'https://images.unsplash.com/photo-1541930722-5d1b1c2ddfc0?auto=format&fit=crop&w=500&q=80',
  },
])

const adminCart = ref<QuickProduct[]>([])

/** Ngưỡng size (cm): khách vượt ngưỡng thì váy size đó có thể chật. S: bust<=86, waist<=66, hip<=92; M: bust<=92, waist<=72, hip<=98 */
function sizeMightBeTight(size: string, m: CustomerMeasurement): boolean {
  if (size === 'S') return m.bust > 86 || m.waist > 66 || m.hip > 92
  if (size === 'M') return m.bust > 92 || m.waist > 72 || m.hip > 98
  return false
}

const sizeWarningProduct = computed(() => {
  const m = measurements.value
  if (!m || !adminCart.value.length) return null
  return adminCart.value.find((p) => sizeMightBeTight(p.size, m)) ?? null
})

const filteredProducts = computed(() => {
  const q = productSearch.value.trim().toLowerCase()
  if (!q) return products.value
  return products.value.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q),
  )
})

const totalRent = computed(() =>
  adminCart.value.reduce((sum, p) => sum + p.price, 0),
)

const totalDeposit = computed(() =>
  adminCart.value.reduce((sum, p) => sum + p.deposit, 0),
)

const effectiveDiscount = computed(() => {
  const maxDiscount = totalRent.value + totalDeposit.value - couponDiscount.value
  return Math.min(Math.max(discount.value || 0, 0), Math.max(0, maxDiscount))
})

const payable = computed(
  () =>
    totalRent.value +
    totalDeposit.value -
    effectiveDiscount.value -
    couponDiscount.value,
)

const formattedTotalRent = computed(() =>
  totalRent.value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' }),
)
const formattedTotalDeposit = computed(() =>
  totalDeposit.value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' }),
)
const formattedDiscount = computed(() =>
  effectiveDiscount.value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' }),
)
const formattedPayable = computed(() =>
  payable.value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' }),
)
const formattedCouponDiscount = computed(() =>
  couponDiscount.value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' }),
)

const canConfirm = computed(() => {
  return (
    adminCart.value.length > 0 &&
    !!customerPhone.value.trim() &&
    !!customerName.value.trim() &&
    !!returnDate.value
  )
})

onMounted(() => {
  couponsStore.initIfEmpty()
  const today = new Date()
  const target = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() + 3,
  )
  const yyyy = target.getFullYear()
  const mm = String(target.getMonth() + 1).padStart(2, '0')
  const dd = String(target.getDate()).padStart(2, '0')
  returnDate.value = `${yyyy}-${mm}-${dd}`

  const prefillId = route.query.prefillCustomerId
  if (prefillId) {
    const id = Number(prefillId)
    if (Number.isFinite(id)) {
      const c = adminCustomersStore.getById(id)
      if (c) {
        customerPhone.value = c.phone
        customerName.value = c.name
        measurements.value = { ...c.measurements }
        customerSource.value = 'existing'
      }
    }
  }
})

function applyCoupon() {
  couponError.value = ''
  if (!adminCart.value.length) {
    couponError.value = 'Thêm ít nhất 1 sản phẩm trước khi áp mã.'
    couponDiscount.value = 0
    return
  }
  const result = couponsStore.validateForCheckout(
    couponCode.value,
    totalRent.value,
    totalDeposit.value,
    [],
  )
  if (result.ok) {
    couponDiscount.value = result.discount
  } else {
    couponDiscount.value = 0
    couponError.value = result.error || 'Mã không hợp lệ'
  }
}

function addToCart(product: QuickProduct) {
  if (!adminCart.value.some((p) => p.sku === product.sku)) {
    adminCart.value.push(product)
  }
}

function removeFromCart(sku: string) {
  adminCart.value = adminCart.value.filter((p) => p.sku !== sku)
}

function lookupCustomer() {
  const raw = customerPhone.value.trim()
  if (!raw) return
  const found = adminCustomersStore.getByPhone(raw)
  if (found) {
    customerSource.value = 'existing'
    customerName.value = found.name
    measurements.value = { ...found.measurements }
  } else {
    customerSource.value = 'new'
    measurements.value = null
  }
}

function handleConfirm() {
  if (!canConfirm.value) return
  handoverOpen.value = true
}

function finalizeHandover() {
  handoverOpen.value = false

  adminBookingsStore.addWalkInOrder({
    customer: customerName.value.trim(),
    phone: customerPhone.value.trim(),
    items: adminCart.value.map((p) => ({
      name: p.name,
      sku: p.sku,
      size: p.size,
      image: p.image,
      price: p.price,
      deposit: p.deposit,
    })),
    returnDateYyyyMmDd: returnDate.value,
    discount: effectiveDiscount.value + couponDiscount.value,
  })

  adminCart.value = []
  customerPhone.value = ''
  customerName.value = ''
  customerSource.value = 'none'
  measurements.value = null
  couponCode.value = ''
  couponError.value = ''
  couponDiscount.value = 0

  toastMessage.value = 'Đã tạo đơn walk-in · Chuyển đến danh sách đơn thuê.'
  // eslint-disable-next-line no-undef
  setTimeout(() => {
    toastMessage.value = ''
    router.push({ name: 'admin-bookings' })
  }, 1800)
}
</script>

<style scoped>
.quick-toast-enter-active,
.quick-toast-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.quick-toast-enter-from,
.quick-toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px);
}
</style>

