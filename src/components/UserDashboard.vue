<template>
  <div class="space-y-8">
    <!-- Stat cards -->
    <div class="grid gap-4 sm:grid-cols-3">
      <div
        v-for="stat in stats"
        :key="stat.key"
        class="rounded-2xl px-4 py-5 shadow-md"
        :class="stat.bgClass"
      >
        <p class="text-xs font-semibold uppercase tracking-widest text-taupe mb-1">
          {{ stat.label }}
        </p>
        <p class="font-display text-2xl font-bold text-charcoal">
          {{ stat.value }}
        </p>
        <p class="mt-1 text-xs text-taupe">
          {{ stat.caption }}
        </p>
      </div>
    </div>

    <!-- Current rentals -->
    <section>
      <h2 class="mb-4 font-display text-2xl font-bold text-charcoal">
        Đơn thuê hiện tại
      </h2>

      <div v-if="currentRentals.length" class="space-y-4">
        <article
          v-for="rental in currentRentals"
          :key="rental.id"
          class="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-md sm:flex-row sm:items-stretch"
        >
          <!-- Thumbnail -->
          <div class="w-full overflow-hidden rounded-xl bg-champagne-light sm:w-40">
            <img
              :src="rental.image"
              :alt="rental.title"
              class="h-40 w-full object-cover"
            />
          </div>

          <!-- Content -->
          <div class="flex-1 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-display text-lg font-semibold text-charcoal">
                  {{ rental.title }}
                </h3>
                <p class="text-xs uppercase tracking-widest text-taupe">
                  {{ rental.category }}
                </p>
              </div>

              <!-- Countdown badge -->
              <span
                class="inline-flex items-center rounded-full bg-warning/10 px-3 py-1 text-xs font-semibold text-warning"
              >
                Còn {{ rental.daysLeft }} ngày
              </span>
            </div>

            <!-- Dates -->
            <p class="text-sm text-taupe">
              {{ rental.startDate }} → {{ rental.endDate }}
            </p>

            <!-- Timeline -->
            <div class="mt-3 space-y-2">
              <div class="flex items-center justify-between text-[11px] font-medium text-taupe">
                <span v-for="step in steps" :key="step.key">
                  {{ step.label }}
                </span>
              </div>
              <div class="relative mt-1 h-1 rounded-full bg-champagne-dark/30">
                <div
                  class="absolute left-0 top-0 h-1 rounded-full bg-rose-gold"
                  :style="{ width: rental.progress + '%' }"
                />
                <div
                  v-for="(step, index) in steps"
                  :key="step.key"
                  class="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border border-white"
                  :class="index <= rental.activeIndex ? 'bg-rose-gold' : 'bg-champagne-dark/40'"
                  :style="{ left: `${(index / (steps.length - 1)) * 100}%` }"
                />
              </div>
            </div>

            <!-- Actions -->
            <div class="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                class="cursor-pointer rounded-2xl border border-rose-gold/60 px-4 py-2 text-sm font-semibold text-rose-gold transition-colors duration-200 hover:bg-rose-gold/5 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
              >
                Yêu cầu trả đồ sớm
              </button>
              <button
                type="button"
                class="cursor-pointer rounded-2xl border border-champagne-dark/60 px-4 py-2 text-sm font-semibold text-charcoal transition-colors duration-200 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
              >
                Gia hạn thêm
              </button>
            </div>
          </div>
        </article>
      </div>

      <!-- Empty state -->
      <div
        v-else
        class="flex flex-col items-center justify-center gap-4 rounded-2xl bg-white p-10 text-center shadow-md"
      >
        <div class="flex h-24 w-24 items-center justify-center rounded-full bg-champagne-light">
          <div class="h-14 w-14 rounded-full border border-dashed border-rose-gold/60" />
        </div>
        <h3 class="font-display text-xl font-bold text-charcoal">
          Bạn chưa có đơn thuê nào
        </h3>
        <p class="max-w-sm text-sm text-taupe">
          Khám phá bộ sưu tập váy dạ hội, áo dài và các thiết kế sang trọng cho sự kiện sắp tới.
        </p>
        <button
          type="button"
          class="cursor-pointer rounded-2xl border border-rose-gold px-6 py-3 text-sm font-semibold text-rose-gold transition-colors duration-200 hover:bg-rose-gold hover:text-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
        >
          Khám phá bộ sưu tập ngay
        </button>
      </div>
    </section>

    <!-- Rental history empty state -->
    <section>
      <h2 class="mb-4 font-display text-2xl font-bold text-charcoal">
        Lịch sử thuê của bạn
      </h2>
      <div
        class="flex flex-col items-center justify-center gap-4 rounded-2xl bg-white p-10 text-center shadow-md"
      >
        <div class="flex h-24 w-24 items-center justify-center rounded-full bg-sage-light/40">
          <div class="h-16 w-16 rounded-3xl border border-dashed border-rose-gold/60" />
        </div>
        <h3 class="font-display text-xl font-bold text-charcoal">
          Chưa có lịch sử thuê
        </h3>
        <p class="max-w-sm text-sm text-taupe">
          Khi nàng hoàn tất những lần thuê đầu tiên, toàn bộ hành trình sẽ được lưu lại tại đây để tiện theo dõi.
        </p>
        <button
          type="button"
          class="cursor-pointer rounded-2xl border border-champagne-dark/70 px-6 py-3 text-sm font-semibold text-charcoal transition-colors duration-200 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
        >
          Khám phá bộ sưu tập ngay
        </button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
interface StatItem {
  key: string
  label: string
  value: string
  caption: string
  bgClass: string
}

interface RentalItem {
  id: number
  title: string
  category: string
  image: string
  startDate: string
  endDate: string
  daysLeft: number
  progress: number
  activeIndex: number
}

const stats: StatItem[] = [
  {
    key: 'active',
    label: 'Đang thuê',
    value: '02',
    caption: 'Đơn đang trong quá trình thuê',
    bgClass: 'bg-blush/20',
  },
  {
    key: 'history',
    label: 'Lịch sử',
    value: '08',
    caption: 'Đơn đã hoàn thành',
    bgClass: 'bg-sage-light/25',
  },
  {
    key: 'voucher',
    label: 'Voucher của bạn',
    value: '03',
    caption: 'Ưu đãi đang có hiệu lực',
    bgClass: 'bg-champagne/40',
  },
]

const steps = [
  { key: 'preparing', label: 'Đang chuẩn bị' },
  { key: 'shipping', label: 'Đang giao' },
  { key: 'wearing', label: 'Đang mặc' },
  { key: 'return', label: 'Ngày trả đồ' },
]

const currentRentals: RentalItem[] = [
  {
    id: 1,
    title: 'Váy dạ hội pha lê',
    category: 'Váy dạ hội',
    image:
      'https://images.unsplash.com/photo-1542068829-1115f7259450?auto=format&fit=crop&w=600&q=80',
    startDate: '10/04/2026',
    endDate: '14/04/2026',
    daysLeft: 2,
    progress: 70,
    activeIndex: 2,
  },
]
</script>

