<template>
  <section class="py-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-10 lg:grid-cols-2">
        <!-- Gallery -->
        <div class="space-y-6">
          <!-- Mobile carousel -->
          <div class="lg:hidden">
            <div class="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
              <div
                v-for="(img, idx) in selectedProduct.images"
                :key="img"
                class="snap-center shrink-0 w-[90%] rounded-3xl overflow-hidden shadow-lg"
              >
                <img
                  :src="img"
                  :alt="`${selectedProduct.name} ${idx + 1}`"
                  class="h-64 w-full object-cover transition-opacity duration-300"
                />
              </div>
            </div>
          </div>

          <!-- Desktop gallery -->
          <div class="hidden lg:grid lg:grid-cols-12 lg:gap-6">
            <div class="col-span-8">
              <div class="relative overflow-hidden rounded-3xl shadow-lg">
                <transition name="slide-fade" mode="out-in">
                  <img
                    :key="mainImage"
                    :src="mainImage"
                    :alt="selectedProduct.name"
                    class="h-[520px] w-full object-cover transition-opacity duration-300"
                  />
                </transition>
              </div>
            </div>
            <div class="col-span-4 flex flex-col gap-4">
              <button
                v-for="img in selectedProduct.images"
                :key="img"
                type="button"
                class="cursor-pointer relative overflow-hidden rounded-3xl border border-champagne-dark/40 bg-champagne-light/60 p-1 transition-colors duration-200 hover:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                :class="{ 'ring-2 ring-rose-gold': img === mainImage }"
                :aria-label="`Xem ảnh ${selectedProduct.name}`"
                @click="mainImage = img"
              >
                <img
                  :src="img"
                  :alt="selectedProduct.name"
                  class="h-28 w-full object-cover"
                />
              </button>
            </div>
          </div>

          <!-- Reviews -->
          <div class="rounded-3xl border border-champagne-dark/20 bg-white/80 p-6 shadow-sm">
            <div class="flex flex-col gap-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="flex text-rose-gold" aria-label="Đánh giá {{ avgRating.toFixed(1) }} trên 5 sao">
                    <template v-for="star in 5" :key="star">
                      <svg v-if="star <= Math.round(avgRating)" class="h-5 w-5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                      <svg v-else class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
                      </svg>
                    </template>
                  </div>
                  <p class="text-sm font-semibold text-charcoal">{{ avgRating.toFixed(1) }} • {{ reviews.length }} đánh giá</p>
                </div>
                <span class="text-xs font-semibold text-taupe">Verified</span>
              </div>

              <div class="space-y-4">
                <div
                  v-for="review in reviews"
                  :key="review.id"
                  class="rounded-2xl border border-champagne-dark/20 bg-cream/80 p-4"
                >
                  <p class="text-sm font-semibold text-charcoal">{{ review.name }}</p>
                  <p class="mt-1 text-sm text-taupe">{{ review.comment }}</p>
                  <p class="mt-2 text-xs text-taupe">{{ review.date }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Product Info -->
        <div class="space-y-10">
          <div class="space-y-4">
            <h1 class="text-4xl font-display font-bold text-charcoal">
              {{ selectedProduct.name }}
            </h1>
            <div class="flex flex-wrap items-baseline gap-4">
              <p class="text-3xl font-semibold text-charcoal">
                {{ formattedPrice }} / ngày
              </p>
              <p class="text-sm text-taupe">(Cọc: {{ formattedDeposit }})</p>
            </div>
            <p class="text-sm leading-relaxed text-taupe">{{ selectedProduct.description }}</p>
          </div>

          <!-- Size helper link -->
          <div class="text-sm text-taupe">
            <button
              type="button"
              class="cursor-pointer font-semibold text-rose-gold underline underline-offset-4 transition-colors duration-300 hover:text-rose-gold-dark focus:outline-none"
              @click="showSizeGuide = true"
            >
              Hướng dẫn chọn size chuẩn
            </button>
          </div>

          <!-- Date Range Picker -->
          <section class="space-y-6 rounded-3xl border border-champagne-dark/30 bg-white p-8 shadow-sm">
            <h2 class="text-xl font-semibold text-charcoal">Chọn lịch thuê</h2>
            <p class="text-sm text-taupe">
              Chọn ngày bắt đầu và kết thúc. Ngày đã đặt trước sẽ bị khóa.
            </p>

            <div class="grid gap-4 lg:grid-cols-2">
              <div class="space-y-2">
                <label class="text-sm font-semibold text-charcoal">Ngày bắt đầu</label>
                <input
                  type="date"
                  class="w-full rounded-xl border border-champagne-dark/40 bg-cream px-4 py-3 text-sm text-charcoal focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
                  :min="minDate"
                  :max="maxDate"
                  v-model="startDate"
                  @change="onDateChange('start')"
                />
              </div>
              <div class="space-y-2">
                <label class="text-sm font-semibold text-charcoal">Ngày kết thúc</label>
                <input
                  type="date"
                  class="w-full rounded-xl border border-champagne-dark/40 bg-cream px-4 py-3 text-sm text-charcoal focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
                  :min="startDate || minDate"
                  :max="maxDate"
                  v-model="endDate"
                  @change="onDateChange('end')"
                />
              </div>
            </div>

            <div class="rounded-2xl border border-champagne-dark/40 bg-champagne-light/50 p-6">
              <div class="flex items-center justify-between">
                <button
                  type="button"
                  class="cursor-pointer rounded-xl bg-rose-gold/10 px-4 py-2 text-sm font-semibold text-rose-gold transition-colors duration-200 hover:bg-rose-gold/20 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                  aria-label="Tháng trước"
                  @click="prevMonth"
                >
                  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                  </svg>
                </button>
                <div class="text-center">
                  <p class="text-sm font-semibold text-charcoal">{{ monthLabel }}</p>
                  <p class="text-xs text-taupe">Chọn ngày thuê</p>
                </div>
                <button
                  type="button"
                  class="cursor-pointer rounded-xl bg-rose-gold/10 px-4 py-2 text-sm font-semibold text-rose-gold transition-colors duration-200 hover:bg-rose-gold/20 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                  aria-label="Tháng sau"
                  @click="nextMonth"
                >
                  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>

              <div class="mt-4 grid gap-4 lg:grid-cols-2">
                <div v-for="month in calendarMonths" :key="month.label" class="space-y-3">
                  <p class="text-sm font-semibold text-charcoal">{{ month.label }}</p>
                  <div class="grid grid-cols-7 gap-1 text-center text-xs text-taupe">
                    <span class="font-semibold">T2</span>
                    <span class="font-semibold">T3</span>
                    <span class="font-semibold">T4</span>
                    <span class="font-semibold">T5</span>
                    <span class="font-semibold">T6</span>
                    <span class="font-semibold">T7</span>
                    <span class="font-semibold">CN</span>
                  </div>
                  <div class="grid grid-cols-7 gap-1 text-center text-sm">
                    <template v-for="dateObj in month.dates" :key="dateObj.key">
                      <button
                        v-if="dateObj.date"
                        type="button"
                        class="cursor-pointer rounded-xl px-2 py-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                        :class="calendarButtonClass(dateObj.date)"
                        :disabled="dateObj.disabled"
                        @click="selectDate(dateObj.date)"
                      >
                        {{ dateObj.date.getDate() }}
                      </button>
                      <span v-else class="px-2 py-2"></span>
                    </template>
                  </div>
                </div>
              </div>
            </div>

            <div class="rounded-2xl border border-champagne-dark/40 bg-champagne-light/50 p-4">
              <div class="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p class="text-sm font-semibold text-charcoal">Tổng thời gian</p>
                  <p class="text-base text-taupe">{{ totalDays }} ngày</p>
                </div>
                <div class="text-right">
                  <p class="text-sm font-semibold text-charcoal">Tổng tiền</p>
                  <p class="text-lg font-semibold text-rose-gold">{{ formattedTotal }}</p>
                </div>
              </div>
            </div>

            <div class="grid gap-3 lg:grid-cols-2">
              <button
                type="button"
                class="w-full cursor-pointer rounded-2xl bg-rose-gold px-6 py-4 text-lg font-semibold text-charcoal shadow-lg transition-colors duration-200 hover:bg-rose-gold-dark hover:shadow-luxury-hover focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2 focus:ring-offset-cream"
                @click="rentNow"
                :disabled="!canBook"
              >
                Thuê ngay
              </button>
              <p class="text-xs text-taupe">
                Bảo hiểm váy áo đã bao gồm
              </p>
            </div>
          </section>

          <!-- Styled with / Lookbook cross-link -->
          <section class="space-y-3 rounded-3xl border border-champagne-dark/30 bg-white p-6 shadow-sm">
            <h2 class="font-display text-xl font-bold text-charcoal">
              Styled with Lookbook
            </h2>
            <p class="text-sm text-taupe">
              Xem cách các quý cô khác đã phối chiếc váy này trong bối cảnh tiệc cưới, sự kiện và dạo phố.
            </p>
            <button
              type="button"
              class="mt-2 inline-flex cursor-pointer items-center rounded-2xl border border-rose-gold px-4 py-2 text-xs font-semibold text-rose-gold transition-all duration-300 hover:bg-rose-gold hover:text-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
              @click="goToLookbookForProduct"
            >
              Xem Lookbook cho mẫu này
            </button>
          </section>

          <!-- Accordion -->
          <section class="space-y-4">
            <div
              v-for="item in accordionItems"
              :key="item.key"
              class="rounded-3xl border border-champagne-dark/30 bg-white p-6"
            >
              <button
                type="button"
                class="flex w-full items-center justify-between text-left text-base font-semibold text-charcoal"
                @click="toggleAccordion(item.key)"
              >
                {{ item.label }}
                <span class="text-2xl text-rose-gold">{{ openAccordion === item.key ? '−' : '+' }}</span>
              </button>
              <div v-if="openAccordion === item.key" class="mt-4 text-sm text-taupe">
                {{ item.content }}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </section>
  <SizeGuideModal v-model="showSizeGuide" />
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products } from '@/constants'
import SizeGuideModal from '@/components/SizeGuideModal.vue'

const route = useRoute()
const router = useRouter()

const productId = Number(route.params.id)

const selectedProduct = computed(() => {
  return products.find(p => p.id === productId) ?? products[0]
})

const mainImage = ref(selectedProduct.value.images[0])
const showSizeGuide = ref(false)

watch(
  () => selectedProduct.value,
  newProduct => {
    mainImage.value = newProduct.images[0]
  }
)

const startDate = ref('')
const endDate = ref('')

const minDate = computed(() => {
  const now = new Date()
  return now.toISOString().slice(0, 10)
})
const maxDate = computed(() => {
  const next = new Date()
  next.setMonth(next.getMonth() + 6)
  return next.toISOString().slice(0, 10)
})

const calendarMonth = ref(new Date())

const monthLabel = computed(() => {
  const current = calendarMonth.value.toLocaleString('vi-VN', { month: 'long', year: 'numeric' })
  const next = new Date(calendarMonth.value)
  next.setMonth(next.getMonth() + 1)
  const nextLabel = next.toLocaleString('vi-VN', { month: 'long', year: 'numeric' })
  return `${current} • ${nextLabel}`
})

const dateKey = (date: Date) => date.toISOString().slice(0, 10)

const buildMonthCells = (monthDate: Date) => {
  const year = monthDate.getFullYear()
  const monthIndex = monthDate.getMonth()
  const firstOfMonth = new Date(year, monthIndex, 1)
  const startOffset = (firstOfMonth.getDay() + 6) % 7 // Monday = 0
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()

  const cells: Array<{ key: string; date: Date | null; disabled: boolean }> = []

  // Leading blanks
  for (let i = 0; i < startOffset; i++) {
    cells.push({ key: `empty-${year}-${monthIndex}-${i}`, date: null, disabled: true })
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, monthIndex, day)
    const iso = dateKey(date)
    const disabled =
      date < new Date(minDate.value) ||
      date > new Date(maxDate.value) ||
      blockedDates.value.has(iso)

    cells.push({ key: iso, date, disabled })
  }

  // Trailing blanks to fill 6 weeks
  while (cells.length < 42) {
    const idx = cells.length
    cells.push({ key: `empty-${year}-${monthIndex}-${idx}`, date: null, disabled: true })
  }

  return cells
}

const calendarMonths = computed(() => {
  const base = calendarMonth.value
  const next = new Date(base)
  next.setMonth(next.getMonth() + 1)

  return [
    {
      label: base.toLocaleString('vi-VN', { month: 'long', year: 'numeric' }),
      dates: buildMonthCells(base),
    },
    {
      label: next.toLocaleString('vi-VN', { month: 'long', year: 'numeric' }),
      dates: buildMonthCells(next),
    },
  ]
})

const selectDate = (date: Date) => {
  const iso = dateKey(date)
  if (blockedDates.value.has(iso)) return

  if (!startDate.value || (startDate.value && endDate.value)) {
    startDate.value = iso
    endDate.value = ''
    return
  }

  const start = new Date(startDate.value)
  if (date < start) {
    endDate.value = startDate.value
    startDate.value = iso
    return
  }

  endDate.value = iso
}

const calendarButtonClass = (date: Date) => {
  const iso = dateKey(date)
  const isStart = startDate.value === iso
  const isEnd = endDate.value === iso
  const inRange = startDate.value && endDate.value && iso >= startDate.value && iso <= endDate.value
  const disabled = blockedDates.value.has(iso) || date < new Date(minDate.value) || date > new Date(maxDate.value)

  if (disabled) {
    return 'text-taupe/50 opacity-60 line-through cursor-not-allowed'
  }

  if (isStart || isEnd) {
    return 'bg-rose-gold text-charcoal font-semibold'
  }

  if (inRange) {
    return 'bg-rose-gold/30 text-charcoal'
  }

  return 'hover:bg-rose-gold/10 hover:text-charcoal'
}

const prevMonth = () => {
  const next = new Date(calendarMonth.value)
  next.setMonth(next.getMonth() - 1)
  calendarMonth.value = next
}

const nextMonth = () => {
  const next = new Date(calendarMonth.value)
  next.setMonth(next.getMonth() + 1)
  calendarMonth.value = next
}

const blockedDates = computed(() => {
  return new Set(selectedProduct.value.bookedDates)
})

const goToLookbookForProduct = () => {
  router.push({ name: 'lookbook', query: { productId: String(selectedProduct.value.id) } })
}

const reviews = ref([
  {
    id: 1,
    name: 'Mai An',
    date: '12/02/2026',
    rating: 5,
    comment: 'Váy rất vừa vặn, chất vải mềm mịn và lên hình đẹp. Dịch vụ giao hàng nhanh, đóng gói sang trọng.',
  },
  {
    id: 2,
    name: 'Hà My',
    date: '08/03/2026',
    rating: 4.5,
    comment: 'Rất hài lòng, giá trị so với chất lượng. Chỉ mong có nhiều mẫu mới hơn nữa.',
  },
])

const avgRating = computed(() => {
  const total = reviews.value.reduce((sum, r) => sum + r.rating, 0)
  return reviews.value.length ? total / reviews.value.length : 0
})

const pricePerDay = computed(() => selectedProduct.value.pricePerDay)

const totalDays = computed(() => {
  if (!startDate.value || !endDate.value) return 0
  const start = new Date(startDate.value)
  const end = new Date(endDate.value)
  const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
  return diff > 0 ? diff : 0
})

const totalPrice = computed(() => {
  return totalDays.value * pricePerDay.value
})

const formattedPrice = computed(() => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(pricePerDay.value)
})

const formattedDeposit = computed(() => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(
    selectedProduct.value.deposit
  )
})

const formattedTotal = computed(() => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalPrice.value)
})

const canBook = computed(() => {
  return totalDays.value > 0 && !isRangeBlocked()
})

const isRangeBlocked = () => {
  if (!startDate.value || !endDate.value) return false
  const start = new Date(startDate.value)
  const end = new Date(endDate.value)
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    if (blockedDates.value.has(d.toISOString().slice(0, 10))) return true
  }
  return false
}

const onDateChange = () => {
  if (!startDate.value || !endDate.value) return
  const start = new Date(startDate.value)
  const end = new Date(endDate.value)

  // swap if inverted
  if (end < start) {
    const temp = startDate.value
    startDate.value = endDate.value
    endDate.value = temp
  }
}

const rentNow = () => {
  if (!canBook.value) return
  router.push({ name: 'cart' })
}

const accordionItems = computed(() => {
  const d = selectedProduct.value.details
  return [
    { key: 'material', label: 'Chất liệu', content: d.material },
    { key: 'measurements', label: 'Số đo', content: d.measurements },
    { key: 'care', label: 'Chính sách giặt ủi', content: d.care },
  ]
})

const openAccordion = ref('material')
const toggleAccordion = (key: string) => {
  openAccordion.value = openAccordion.value === key ? '' : key
}
</script>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: transform 0.35s ease, opacity 0.35s ease;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateX(16px);
  opacity: 0;
}

.slide-fade-enter-to,
.slide-fade-leave-from {
  transform: translateX(0);
  opacity: 1;
}
</style>
