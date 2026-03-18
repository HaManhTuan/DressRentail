<template>
  <div class="min-h-screen bg-cream py-12">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <h1 class="mb-8 font-display text-4xl font-bold text-charcoal">Thanh toán thuê đồ</h1>

      <!-- Thông báo đăng nhập để nhận ưu đãi (chỉ khi chưa login) -->
      <div
        v-if="!userStore.isAuthenticated"
        class="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-gold/30 bg-rose-gold/5 px-4 py-3"
      >
        <p class="text-sm text-charcoal">
          Đăng nhập để nhận ưu đãi giảm 10% cho lần thuê đầu tiên.
        </p>
        <button
          type="button"
          class="cursor-pointer shrink-0 rounded-xl border border-rose-gold bg-white px-4 py-2 text-sm font-semibold text-rose-gold transition-colors duration-200 hover:bg-rose-gold hover:text-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
          @click="appStore.openAuthOverlay('checkout')"
        >
          Đăng nhập
        </button>
      </div>

      <div class="grid gap-10 lg:grid-cols-10">
        <!-- Customer + Payment Info -->
        <section class="lg:col-span-6">
          <div class="rounded-2xl bg-white p-8 shadow-md">
            <h2 class="mb-4 text-xl font-semibold text-charcoal">Thông tin nhận hàng</h2>

            <form class="space-y-6" @submit.prevent="handleSubmit">
              <div class="grid gap-6 sm:grid-cols-2">
                <FloatingInput
                  v-model="form.name"
                  label="Họ và tên"
                  placeholder=""
                  required
                />

                <FloatingInput
                  v-model="form.phone"
                  label="Số điện thoại"
                  placeholder=""
                  type="tel"
                  required
                />
              </div>

              <FloatingInput
                v-model="form.address"
                label="Địa chỉ nhận đồ"
                placeholder=""
                required
              />

              <FloatingInput
                v-model="form.note"
                label="Ghi chú cho chủ shop (không bắt buộc)"
                placeholder=""
                textarea
              />

              <div class="rounded-2xl border border-champagne-dark/20 bg-cream p-6">
                <h3 class="mb-3 text-base font-semibold text-charcoal">Phương thức thanh toán</h3>
                <div class="grid gap-4 sm:grid-cols-3">
                  <PaymentOption
                    v-for="method in paymentMethods"
                    :key="method.key"
                    :method="method"
                    :selected="selectedPayment === method.key"
                    @select="selectedPayment = method.key"
                  />
                </div>
              </div>

              <button
                type="submit"
                class="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-rose-gold px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-gold/30 transition hover:brightness-110"
                :disabled="isLoading || success"
              >
                <svg
                  v-if="isLoading"
                  class="h-5 w-5 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <circle cx="12" cy="12" r="10" stroke-opacity="0.25" />
                  <path d="M22 12a10 10 0 0 1-10 10" />
                </svg>
                <span v-if="!success">Xác nhận thuê</span>
                <span v-else>Đã đặt thuê!</span>
              </button>

              <p v-if="success" class="mt-4 rounded-lg bg-sage/20 px-4 py-3 text-sm text-sage">
                Cảm ơn bạn! Đơn hàng của bạn đã được gửi. Chúng tôi sẽ liên hệ để xác nhận chi tiết giao nhận.
              </p>
            </form>
          </div>
        </section>

        <!-- Order Summary -->
        <aside class="lg:col-span-4">
          <div class="sticky top-24 space-y-6">
            <div class="rounded-2xl bg-white p-6 shadow-md">
              <h2 class="mb-4 text-xl font-semibold text-charcoal">Tóm tắt đơn hàng</h2>

              <div class="flex gap-4">
                <img
                  :src="product.image"
                  :alt="product.name"
                  class="h-20 w-20 rounded-xl object-cover"
                />

                <div>
                  <p class="font-display text-lg font-semibold text-charcoal">{{ product.name }}</p>
                  <p class="text-sm text-taupe">{{ product.category }}</p>
                </div>
              </div>

              <div class="mt-5 space-y-3">
                <div class="flex items-center justify-between border-b border-dashed border-champagne-dark/20 pb-3">
                  <span class="text-xs font-medium text-taupe">Thời gian thuê</span>
                  <span class="text-sm font-semibold text-charcoal">
                    {{ formattedDate(startDate) }}
                    <svg class="mx-1 inline h-4 w-4 shrink-0 text-taupe" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                    </svg>
                    {{ formattedDate(endDate) }}
                  </span>
                </div>
                <div class="flex items-center justify-between border-b border-dashed border-champagne-dark/20 pb-3">
                  <span class="text-xs font-medium text-taupe">Số ngày</span>
                  <span class="text-sm font-semibold text-charcoal">{{ days }} ngày</span>
                </div>
                <div class="flex items-center justify-between border-b border-dashed border-champagne-dark/20 pb-3">
                  <span class="text-xs font-medium text-taupe">Giá thuê (ngày)</span>
                  <span class="text-sm font-semibold text-charcoal">{{ formatVnd(product.pricePerDay) }}</span>
                </div>
                <div class="flex items-center justify-between border-b border-dashed border-champagne-dark/20 pb-3">
                  <span class="text-xs font-medium text-taupe">Tổng tiền thuê</span>
                  <span class="text-sm font-semibold text-charcoal">{{ formatVnd(subtotal) }}</span>
                </div>
                <div class="flex items-center justify-between border-b border-dashed border-champagne-dark/20 pb-3">
                  <span class="text-xs font-medium text-taupe">Tiền cọc</span>
                  <span class="text-sm font-semibold text-charcoal">{{ formatVnd(product.deposit) }}</span>
                </div>
                <div class="flex items-center justify-between border-b border-dashed border-champagne-dark/20 pb-3">
                  <span class="text-xs font-medium text-taupe">Khuyến mãi</span>
                  <span class="text-sm font-semibold text-rose-gold">-{{ formatVnd(discount) }}</span>
                </div>

                <div class="border-b border-dashed border-champagne-dark/20 pb-3 pt-2">
                  <p class="mb-2 text-xs font-medium text-taupe">Mã khuyến mãi</p>
                  <div class="flex gap-2">
                    <input
                      v-model="couponCode"
                      type="text"
                      placeholder="Nhập mã"
                      class="flex-1 rounded-xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs font-mono uppercase text-charcoal placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/40"
                      @keyup.enter="applyCoupon"
                    />
                    <button
                      type="button"
                      class="cursor-pointer rounded-xl border border-rose-gold px-3 py-2 text-xs font-semibold text-rose-gold transition-colors duration-200 hover:bg-rose-gold hover:text-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                      @click="applyCoupon"
                    >
                      Áp dụng
                    </button>
                  </div>
                  <p v-if="couponError" class="mt-1 text-[11px] text-red-500">
                    {{ couponError }}
                  </p>
                  <p v-else-if="couponDiscount > 0" class="mt-1 text-[11px] font-medium text-emerald-600">
                    Đã giảm: -{{ formatVnd(couponDiscount) }}
                  </p>
                </div>
              </div>

              <div class="mt-4 rounded-xl bg-champagne-dark/5 p-4">
                <div class="flex items-center justify-between">
                  <span class="text-sm font-semibold text-charcoal">Tổng cộng</span>
                  <template v-if="couponDiscount > 0">
                    <span class="text-sm font-medium text-taupe line-through">{{ formatVnd(baseTotal) }}</span>
                    <span class="text-xl font-bold text-emerald-600">{{ formatVnd(total) }}</span>
                  </template>
                  <span v-else class="text-xl font-bold text-rose-gold">{{ formatVnd(total) }}</span>
                </div>
                <p class="mt-2 text-xs text-taupe">
                  Bao gồm tiền thuê + cọc, đã trừ khuyến mãi.
                </p>
              </div>
            </div>

            <Transition name="checkout-toast">
              <div
                v-if="couponToast"
                class="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                {{ couponToast }}
              </div>
            </Transition>

            <div class="rounded-2xl bg-white p-6 shadow-md">
              <h3 class="mb-3 text-base font-semibold text-charcoal">Phiếu thông tin nhanh</h3>
              <p class="text-sm text-taupe leading-relaxed">
                Nhập chính xác thông tin để chúng tôi có thể giao hàng đến đúng nơi và đúng thời điểm. Chúng tôi sẽ liên hệ xác nhận trước khi gửi.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineComponent, onMounted, PropType, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useUserStore } from '@/stores/user'
import { useCouponsStore } from '@/stores/coupons'
import { products } from '@/constants'

const product = products[0]
const userStore = useUserStore()
const appStore = useAppStore()
const couponsStore = useCouponsStore()

onMounted(() => {
  couponsStore.initIfEmpty()
  if (!userStore.isAuthenticated) {
    appStore.openAuthOverlay('checkout')
  }
})

function formatVnd(value: number) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value)
}

function formattedDate(dateStr: string) {
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(dateStr))
}

const today = new Date()
const defaultStart = new Date(today.setDate(today.getDate() + 1))
const defaultEnd = new Date(today.setDate(today.getDate() + 4))

const startDate = ref(defaultStart.toISOString().slice(0, 10))
const endDate = ref(defaultEnd.toISOString().slice(0, 10))

const days = computed(() => {
  const start = new Date(startDate.value)
  const end = new Date(endDate.value)
  const diff = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)))
  return diff
})

const subtotal = computed(() => product.pricePerDay * days.value)
const discount = computed(() => {
  return days.value > 3 ? Math.round(subtotal.value * 0.05) : 0
})

const couponCode = ref('')
const couponError = ref('')
const couponDiscount = ref(0)
const couponToast = ref('')

const baseTotal = computed(
  () => subtotal.value + product.deposit - discount.value,
)
const total = computed(() => baseTotal.value - couponDiscount.value)

function applyCoupon() {
  couponError.value = ''
  couponToast.value = ''
  const result = couponsStore.validateForCheckout(
    couponCode.value,
    subtotal.value - discount.value,
    product.deposit,
    [product.category],
  )
  if (result.ok) {
    couponDiscount.value = result.discount
  } else {
    couponDiscount.value = 0
    couponError.value = result.error || 'Mã không hợp lệ'
    couponToast.value = result.error || 'Mã không hợp lệ'
    setTimeout(() => {
      couponToast.value = ''
    }, 4000)
  }
}

const form = reactive({
  name: '',
  phone: '',
  address: '',
  note: '',
})

const paymentMethods = [
  {
    key: 'cash',
    label: 'Tiền mặt',
    subtitle: 'Thanh toán khi nhận đồ',
    icon: 'cash',
  },
  {
    key: 'momo',
    label: 'MoMo',
    subtitle: 'Thanh toán qua ví MoMo',
    icon: 'wallet',
  },
  {
    key: 'vnpay',
    label: 'VNPay',
    subtitle: 'Quét QR / thẻ nội địa',
    icon: 'card',
  },
]

const selectedPayment = ref(paymentMethods[0].key)
const isLoading = ref(false)
const success = ref(false)

const router = useRouter()
function goHome() {
  router.push({ name: 'home' })
}
function viewOrder() {
  router.push({ name: 'account' })
}

function handleSubmit() {
  if (success.value) return
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
    success.value = true
  }, 1200)
}

const FloatingInput = defineComponent({
  name: 'FloatingInput',
  props: {
    modelValue: {
      type: [String, Number] as PropType<string | number>,
      default: '',
    },
    label: {
      type: String,
      required: true,
    },
    placeholder: {
      type: String,
      default: '',
    },
    textarea: {
      type: Boolean,
      default: false,
    },
    type: {
      type: String,
      default: 'text',
    },
    required: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const update = (value: string) => emit('update:modelValue', value)
    return { update }
  },
  template: `
    <div class="relative">
      <component
        :is="textarea ? 'textarea' : 'input'"
        :type="type"
        :placeholder="placeholder || ' '"
        :required="required"
        :value="modelValue"
        @input="(e) => update(e.target.value)"
        class="peer w-full resize-none border-b border-champagne-dark/30 bg-transparent pb-2 pt-5 text-sm text-charcoal focus:border-rose-gold focus:border-b-2 focus:outline-none"
        rows="textarea ? 4 : 1"
      />
      <label
        class="pointer-events-none absolute left-0 top-3 text-sm text-taupe transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-1 peer-focus:text-xs peer-focus:text-rose-gold"
      >
        {{ label }}
      </label>
    </div>
  `,
})

const PaymentOption = defineComponent({
  name: 'PaymentOption',
  props: {
    method: {
      type: Object as PropType<{ key: string; label: string; subtitle: string; icon: string }>,
      required: true,
    },
    selected: {
      type: Boolean,
      required: true,
    },
  },
  emits: ['select'],
  setup(props, { emit }) {
    const handleClick = () => emit('select')
    return { handleClick }
  },
  template: `
    <button
      type="button"
      class="group flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
      :class="selected ? 'border-rose-gold bg-rose-gold/10 shadow-sm' : 'border-champagne-dark/20 bg-white hover:border-rose-gold/30'"
      @click="handleClick"
    >
      <span
        class="flex h-10 w-10 items-center justify-center rounded-xl bg-champagne-dark/20 text-rose-gold"
        aria-hidden="true"
      >
        <!-- Tiền mặt -->
        <svg v-if="method.icon === 'cash'" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
        <!-- Ví (MoMo) -->
        <svg v-else-if="method.icon === 'wallet'" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M3 7h18v10H3z" />
          <path d="M7 7V5a2 2 0 0 1 2-2h10" />
        </svg>
        <!-- Thẻ / VNPay (mặc định) -->
        <svg v-else class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="2" y="7" width="20" height="12" rx="2" />
          <path d="M2 11h20" />
        </svg>
      </span>

      <div class="flex-1">
        <div class="flex items-center justify-between">
          <p class="font-semibold text-charcoal">{{ method.label }}</p>
          <span
            class="inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-gold text-white transition-opacity"
            :class="selected ? 'opacity-100' : 'opacity-0'"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </div>
        <p class="text-xs text-taupe">{{ method.subtitle }}</p>
      </div>
    </button>
  `,
})
</script>

<style scoped>
.checkout-toast-enter-active,
.checkout-toast-leave-active {
  transition: opacity 0.25s ease;
}
.checkout-toast-enter-from,
.checkout-toast-leave-to {
  opacity: 0;
}
</style>
