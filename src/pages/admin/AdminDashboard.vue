<template>
  <section class="grid gap-4 lg:grid-cols-6">
    <!-- Stat cards: Bento row -->
    <article
      v-for="card in statCards"
      :key="card.key"
      class="flex flex-col justify-between rounded-2xl bg-white p-4 shadow-sm lg:col-span-1"
      :class="card.accentClass"
    >
      <div class="space-y-1">
        <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-600">
          {{ card.label }}
        </p>
        <p
          class="font-display text-2xl font-bold"
          :class="card.valueClass"
        >
          {{ card.value }}
        </p>
      </div>
      <p class="mt-2 text-[11px] text-slate-600">
        {{ card.caption }}
      </p>
    </article>

    <!-- Chart + recent activity + quick actions: Bento grid -->
    <article class="rounded-2xl bg-white p-5 shadow-sm lg:col-span-4">
      <header class="mb-4 flex items-center justify-between">
        <div>
          <h2 class="font-display text-lg font-semibold text-slate-800">
            Xu hướng thuê trong tuần
          </h2>
          <p class="text-xs text-slate-600">
            Số đơn thuê mỗi ngày (placeholder cho line chart thực tế).
          </p>
        </div>
        <span class="rounded-full bg-cream px-3 py-1 text-[11px] text-slate-600">
          Tuần này
        </span>
      </header>
      <div class="relative h-40 rounded-xl bg-cream/80">
        <div class="absolute inset-x-6 inset-y-4">
          <div class="flex h-full flex-col justify-between text-[10px] text-slate-600">
            <span>40</span>
            <span>30</span>
            <span>20</span>
            <span>10</span>
            <span>0</span>
          </div>
          <div class="absolute inset-y-2 left-10 right-0">
            <div class="h-full rounded-xl bg-gradient-to-tr from-rose-gold/25 via-rose-gold/10 to-transparent" />
          </div>
        </div>
      </div>
    </article>

    <article class="rounded-2xl bg-white p-5 shadow-sm lg:col-span-2">
      <h2 class="mb-3 font-display text-lg font-semibold text-slate-800">
        Hoạt động gần đây
      </h2>
      <ul class="space-y-3 text-sm">
        <li
          v-for="activity in recentActivity"
          :key="activity.id"
          class="flex items-start justify-between gap-3"
        >
          <div>
            <p class="font-medium text-slate-800">
              {{ activity.text }}
            </p>
            <p class="text-[11px] text-slate-600">
              {{ activity.time }}
            </p>
          </div>
        </li>
      </ul>
    </article>

    <article class="rounded-2xl bg-white p-5 shadow-sm lg:col-span-2">
      <h2 class="mb-3 font-display text-lg font-semibold text-slate-800">
        Thao tác nhanh
      </h2>
      <div class="flex flex-col gap-3 text-sm">
        <button
          type="button"
          class="inline-flex items-center justify-between rounded-2xl bg-rose-gold px-4 py-3 font-semibold text-cream shadow-sm transition-all duration-300 hover:bg-rose-gold-dark hover:shadow-luxury-hover focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
        >
          <span>Thêm mẫu váy mới</span>
        </button>
        <button
          type="button"
          class="inline-flex items-center justify-between rounded-2xl border border-rose-gold px-4 py-3 font-semibold text-rose-gold transition-all duration-300 hover:bg-rose-gold hover:text-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/50"
        >
          <span>Tạo mã giảm giá</span>
        </button>
      </div>
    </article>
  </section>
</template>

<script setup lang="ts">
const statCards = [
  {
    key: 'revenue',
    label: 'Tổng doanh thu',
    value: '128.5M',
    valueClass: 'text-slate-800',
    caption: 'Tính đến tháng này (VND)',
    accentClass: 'lg:col-span-2',
  },
  {
    key: 'new-orders',
    label: 'Đơn hàng mới',
    value: '32',
    valueClass: 'text-slate-800',
    caption: 'Trong 24 giờ qua',
    accentClass: '',
  },
  {
    key: 'active-rentals',
    label: 'Váy đang cho thuê',
    value: '47',
    valueClass: 'text-slate-800',
    caption: 'Đang trong kỳ thuê',
    accentClass: '',
  },
  {
    key: 'laundry',
    label: 'Váy cần giặt ủi',
    value: '6',
    valueClass: 'text-red-500',
    caption: 'Ưu tiên xử lý hôm nay',
    accentClass: 'bg-rose-50',
  },
]

const recentActivity = [
  {
    id: 1,
    text: 'Khách A vừa trả váy “Váy dạ hội pha lê”',
    time: '3 phút trước',
  },
  {
    id: 2,
    text: 'Khách B vừa đặt cọc “Đầm satin lệch vai”',
    time: '15 phút trước',
  },
  {
    id: 3,
    text: 'Khách C đã xác nhận lịch giao ngày mai',
    time: '1 giờ trước',
  },
]
</script>

