<template>
  <section class="space-y-6">
    <header class="space-y-1">
      <h2 class="font-display text-lg font-semibold text-slate-800">
        Phân tích & Hiệu suất
      </h2>
      <p class="text-xs text-slate-600">
        Toàn cảnh doanh thu, sản phẩm được yêu thích và hành vi khách hàng.
      </p>
    </header>

    <div class="grid gap-6 lg:grid-cols-3">
      <!-- Revenue charts -->
      <article class="rounded-2xl bg-white p-5 shadow-sm lg:col-span-2">
        <h3 class="mb-3 font-display text-base font-semibold text-slate-800">
          Doanh thu theo tháng
        </h3>
        <p class="mb-2 text-[11px] text-slate-600">
          Placeholder cho biểu đồ cột (Chart.js / Vue-Chartjs) với tông pastel.
        </p>
        <div class="flex h-52 items-end justify-between rounded-xl bg-cream/80 px-4 pb-4">
          <div
            v-for="bar in revenueBars"
            :key="bar.label"
            class="flex flex-1 flex-col items-center gap-2"
          >
            <div
              class="w-5 rounded-t-full bg-rose-gold/60"
              :style="{ height: `${bar.height}%` }"
            />
            <span class="text-[10px] text-slate-600">
              {{ bar.label }}
            </span>
          </div>
        </div>
      </article>

      <!-- Customer stats pie placeholder -->
      <article class="rounded-2xl bg-white p-5 shadow-sm">
        <h3 class="mb-3 font-display text-base font-semibold text-slate-800">
          Khách mới vs khách quay lại
        </h3>
        <p class="mb-2 text-[11px] text-slate-600">
          Placeholder cho biểu đồ tròn pastel (Pie chart).
        </p>
        <div class="flex h-52 items-center justify-center rounded-xl bg-cream/80">
          <div class="relative h-28 w-28 rounded-full bg-blush/60">
            <div class="absolute inset-2 rounded-full bg-sage-light/60" />
          </div>
        </div>
        <div class="mt-3 space-y-1 text-[11px] text-slate-600">
          <p>
            <span class="mr-2 inline-block h-2 w-2 rounded-full bg-blush" />
            Khách quay lại · 65%
          </p>
          <p>
            <span class="mr-2 inline-block h-2 w-2 rounded-full bg-sage-light" />
            Khách mới · 35%
          </p>
        </div>
      </article>
    </div>

    <!-- Top rented items -->
    <article class="rounded-2xl bg-white p-5 shadow-sm">
      <h3 class="mb-3 font-display text-base font-semibold text-slate-800">
        Top mẫu váy được thuê nhiều nhất
      </h3>
      <ul class="divide-y divide-champagne-dark/20 text-sm">
        <li
          v-for="item in topItems"
          :key="item.id"
          class="flex items-center justify-between py-3"
        >
          <div class="flex items-center gap-3">
            <div class="h-12 w-12 overflow-hidden rounded-xl bg-champagne-light">
              <img
                :src="item.image"
                :alt="item.name"
                class="h-full w-full object-cover"
              />
            </div>
            <div>
              <p class="font-medium text-slate-800">
                {{ item.name }}
              </p>
              <p class="text-[11px] text-slate-600">
                SKU: {{ item.sku }} · Size {{ item.size }}
              </p>
            </div>
          </div>
          <div class="text-right text-xs text-slate-600">
            <p>
              Đã thuê:
              <span class="font-semibold text-slate-800">
                {{ item.rentCount }} lần
              </span>
            </p>
            <p>
              Doanh thu:
              <span class="font-semibold text-rose-gold">
                {{ item.revenue }}
              </span>
            </p>
          </div>
        </li>
      </ul>
    </article>
  </section>
</template>

<script setup lang="ts">
const revenueBars = [
  { label: 'T1', height: 40 },
  { label: 'T2', height: 55 },
  { label: 'T3', height: 72 },
  { label: 'T4', height: 65 },
  { label: 'T5', height: 80 },
  { label: 'T6', height: 68 },
]

const topItems = [
  {
    id: 1,
    name: 'Váy dạ hội pha lê',
    sku: 'EV-PL-001',
    size: 'S',
    rentCount: 15,
    revenue: '20.000.000₫',
    image:
      'https://images.unsplash.com/photo-1542060748-10c28b62716f?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    name: 'Đầm cocktail satin',
    sku: 'CT-ST-009',
    size: 'M',
    rentCount: 12,
    revenue: '15.500.000₫',
    image:
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    name: 'Váy satin cổ V',
    sku: 'EV-ST-008',
    size: 'L',
    rentCount: 9,
    revenue: '11.800.000₫',
    image:
      'https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 4,
    name: 'Đầm sequin ôm body',
    sku: 'EV-SQ-012',
    size: 'M',
    rentCount: 7,
    revenue: '10.200.000₫',
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 5,
    name: 'Đầm midi hoa',
    sku: 'MD-FL-014',
    size: 'M',
    rentCount: 6,
    revenue: '7.600.000₫',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80',
  },
]
</script>

