<template>
  <section class="space-y-4">
    <header>
      <h2 class="font-display text-lg font-semibold text-slate-800">
        Báo cáo
      </h2>
      <p class="text-xs text-slate-600">
        Ảnh tổng thể hiệu suất thuê đồ theo tháng.
      </p>
    </header>

    <div class="grid gap-4 lg:grid-cols-2">
      <article class="rounded-2xl bg-white p-5 shadow-sm">
        <h3 class="mb-3 font-display text-base font-semibold text-slate-800">
          Doanh thu theo tháng
        </h3>
        <div class="h-40 rounded-xl bg-cream/80" />
        <p class="mt-2 text-xs text-slate-600">
          Placeholder cho biểu đồ (sau này có thể dùng Chart.js / ECharts).
        </p>
      </article>

      <article class="rounded-2xl bg-white p-5 shadow-sm">
        <h3 class="mb-3 font-display text-base font-semibold text-slate-800">
          Tỷ lệ sử dụng kho
        </h3>
        <div class="h-40 rounded-xl bg-cream/80" />
        <p class="mt-2 text-xs text-slate-600">
          Placeholder cho biểu đồ occupancy / utilisation.
        </p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

