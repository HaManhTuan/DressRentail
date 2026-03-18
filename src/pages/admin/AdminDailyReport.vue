<template>
  <div
    class="daily-report-root -mx-4 -mt-2 min-h-[calc(100vh-8rem)] rounded-2xl border border-champagne-dark/15 bg-[#FFFFFF] px-4 py-6 font-admin-sans text-lg text-slate-800 shadow-sm sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
  >
    <header class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 class="font-display text-2xl font-bold text-slate-900">
          Báo cáo ngày
        </h1>
        <p class="mt-1 text-lg text-slate-600">
          {{ reportDateLabel }} · Tổng kết doanh thu & việc cần làm
        </p>
      </div>
      <div class="flex flex-col items-end gap-1">
        <span class="text-sm font-semibold text-slate-600">Xuất báo cáo PDF / Word</span>
        <div class="flex flex-wrap gap-2">
        <button
          type="button"
          class="cursor-pointer rounded-2xl border border-champagne-dark/50 px-4 py-2.5 text-base font-semibold text-slate-800 transition-colors hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
          @click="exportWord"
        >
          Xuất Word
        </button>
        <button
          type="button"
          class="cursor-pointer rounded-2xl border border-champagne-dark/50 px-4 py-2.5 text-base font-semibold text-slate-800 transition-colors hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
          @click="exportPdfPrint"
        >
          Xuất PDF
        </button>
        </div>
      </div>
    </header>

    <div
      v-if="store.isTodayLocked"
      class="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-base font-semibold text-emerald-900"
    >
      Đã chốt sổ hôm nay — dữ liệu ngày này đã khóa, tránh chỉnh sửa nhầm.
    </div>

    <!-- A. Money cards -->
    <section class="mb-10">
      <h2 class="mb-4 text-lg font-bold text-slate-900">
        Doanh thu hôm nay
      </h2>
      <div class="grid gap-4 md:grid-cols-3">
        <div class="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-6 shadow-sm">
          <p class="text-lg font-semibold text-emerald-800">
            Tổng thu hôm nay
          </p>
          <p class="mt-2 text-3xl font-bold text-emerald-900 md:text-4xl">
            {{ formatVnd(store.totalToday) }}
          </p>
        </div>
        <div class="rounded-2xl border border-champagne-dark/30 bg-white p-6 shadow-sm">
          <p class="text-lg font-semibold text-slate-700">
            Tiền mặt
          </p>
          <p class="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
            {{ formatVnd(store.totalCash) }}
          </p>
        </div>
        <div class="rounded-2xl border border-champagne-dark/30 bg-white p-6 shadow-sm">
          <p class="text-lg font-semibold text-slate-700">
            Chuyển khoản
          </p>
          <p class="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
            {{ formatVnd(store.totalTransfer) }}
          </p>
        </div>
      </div>
    </section>

    <div class="grid gap-10 lg:grid-cols-2">
      <!-- Transaction list -->
      <section>
        <h2 class="mb-4 text-lg font-bold text-slate-900">
          Giao dịch trong ngày
        </h2>
        <div class="overflow-hidden rounded-2xl border border-champagne-dark/25">
          <table class="w-full text-left text-base">
            <thead class="bg-slate-50 text-sm font-bold uppercase tracking-wide text-slate-700">
              <tr>
                <th class="px-4 py-3">
                  Khách
                </th>
                <th class="px-4 py-3">
                  Mã đơn
                </th>
                <th class="px-4 py-3 text-right">
                  Số tiền
                </th>
                <th class="hidden px-4 py-3 sm:table-cell">
                  Thanh toán
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="t in store.transactions"
                :key="t.id"
                class="border-t border-champagne-dark/15"
              >
                <td class="px-4 py-3 font-semibold text-slate-900">
                  {{ t.customerName }}
                </td>
                <td class="px-4 py-3 font-mono text-slate-800">
                  {{ t.orderCode }}
                </td>
                <td class="px-4 py-3 text-right font-bold text-slate-900">
                  {{ formatVnd(t.amount) }}
                </td>
                <td class="hidden px-4 py-3 text-slate-700 sm:table-cell">
                  {{ t.method }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Discount + export note -->
      <section class="space-y-6">
        <div class="rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <h2 class="text-lg font-bold text-amber-950">
            Tổng giảm giá / bớt cho khách hôm nay
          </h2>
          <p class="mt-2 text-sm text-amber-900/90">
            Kiểm soát lợi nhuận — số tiền đã chiết khấu trực tiếp.
          </p>
          <p class="mt-4 text-3xl font-bold text-amber-950">
            {{ formatVnd(store.discountToday) }}
          </p>
        </div>
        <p class="text-base text-slate-600">
          Nút <strong>Xuất Word / PDF</strong> giúp lưu báo cáo hoặc gửi qua Zalo cá nhân. PDF dùng in / Lưu thành PDF từ trình duyệt.
        </p>
      </section>
    </div>

    <!-- B. Việc cần làm ngày mai -->
    <section class="mt-12 border-t border-champagne-dark/20 pt-10">
      <h2 class="mb-6 text-xl font-bold text-slate-900">
        Việc cần làm ngày mai
      </h2>
      <div class="grid gap-8 lg:grid-cols-3">
        <div class="rounded-2xl border border-champagne-dark/25 bg-white p-5 shadow-sm">
          <h3 class="mb-3 text-lg font-bold text-slate-900">
            Trả đồ (nhắc lịch)
          </h3>
          <ul class="space-y-3 text-base">
            <li
              v-for="(r, i) in store.tomorrowReturns"
              :key="i"
              class="rounded-xl border border-champagne-dark/20 bg-slate-50/80 px-3 py-2"
            >
              <p class="font-bold text-slate-900">
                {{ r.customerName }}
              </p>
              <p class="mt-0.5 font-mono text-slate-700">
                {{ formatPhone(r.phone) }}
              </p>
              <p class="mt-1 text-sm text-slate-600">
                {{ r.dressName }} · {{ r.orderCode }}
              </p>
              <a
                :href="`https://zalo.me/${r.phone.replace(/\D+/g, '')}`"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-2 inline-flex cursor-pointer text-sm font-semibold text-[#0068FF] hover:underline"
              >
                Nhắn Zalo
              </a>
            </li>
          </ul>
        </div>
        <div class="rounded-2xl border border-violet-200 bg-violet-50/50 p-5 shadow-sm">
          <h3 class="mb-3 text-lg font-bold text-violet-950">
            Laundry — cần giặt ngay
          </h3>
          <p class="mb-3 text-sm text-violet-900/90">
            Váy vừa nhận lại hôm nay, trạng thái <strong>Cleaning</strong>.
          </p>
          <ul class="space-y-2 text-base">
            <li
              v-for="(l, i) in store.laundryCleaning"
              :key="i"
              class="flex justify-between gap-2 border-b border-violet-200/60 py-2 last:border-0"
            >
              <span class="font-semibold text-slate-900">{{ l.dressName }}</span>
              <span class="shrink-0 text-sm text-violet-800">{{ l.returnedAt }}</span>
            </li>
          </ul>
        </div>
        <div class="rounded-2xl border border-rose-gold/30 bg-cream/40 p-5 shadow-sm">
          <h3 class="mb-3 text-lg font-bold text-slate-900">
            Hẹn thử đồ
          </h3>
          <ul v-if="store.trialAppointments.length" class="space-y-3 text-base">
            <li
              v-for="(a, i) in store.trialAppointments"
              :key="i"
              class="rounded-xl border border-champagne-dark/25 bg-white px-3 py-2"
            >
              <p class="font-bold text-rose-gold">
                {{ a.time }}
              </p>
              <p class="font-semibold text-slate-900">
                {{ a.customerName }}
              </p>
              <p class="font-mono text-sm text-slate-700">
                {{ formatPhone(a.phone) }}
              </p>
              <p class="mt-1 text-sm text-slate-600">
                {{ a.note }}
              </p>
            </li>
          </ul>
          <p v-else class="text-slate-600">
            Chưa có lịch thử đồ.
          </p>
        </div>
      </div>
    </section>

    <!-- C. Chart + top dresses + customer stats -->
    <section class="mt-12 border-t border-champagne-dark/20 pt-10">
      <h2 class="mb-6 text-xl font-bold text-slate-900">
        Biểu đồ & phân tích
      </h2>
      <div class="grid gap-8 lg:grid-cols-2">
        <div class="rounded-2xl border border-champagne-dark/25 bg-white p-5 shadow-sm">
          <h3 class="mb-4 text-lg font-bold text-slate-900">
            Doanh thu 7 ngày gần nhất
          </h3>
          <div class="h-72 w-full">
            <canvas ref="chartCanvas" />
          </div>
        </div>
        <div class="space-y-6">
          <div class="rounded-2xl border border-champagne-dark/25 bg-white p-5 shadow-sm">
            <h3 class="mb-4 text-lg font-bold text-slate-900">
              Top 3 váy tháng này
            </h3>
            <ul class="space-y-4">
              <li
                v-for="(d, i) in store.topDressesMonth"
                :key="d.sku"
                class="flex items-center gap-4"
              >
                <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-gold/20 text-sm font-bold text-rose-gold-dark">
                  {{ i + 1 }}
                </span>
                <img
                  :src="d.image"
                  :alt="d.name"
                  class="h-16 w-12 shrink-0 rounded-lg object-cover"
                >
                <div class="min-w-0 flex-1">
                  <p class="font-bold text-slate-900">
                    {{ d.name }}
                  </p>
                  <p class="text-sm text-slate-600">
                    {{ d.sku }}
                  </p>
                  <p class="text-lg font-bold text-rose-gold-dark">
                    {{ formatVnd(d.revenue) }}
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div class="rounded-2xl border border-champagne-dark/25 bg-white p-5 shadow-sm">
            <h3 class="mb-4 text-lg font-bold text-slate-900">
              Khách mới vs khách quay lại
            </h3>
            <div class="flex h-10 overflow-hidden rounded-full">
              <div
                class="flex items-center justify-center bg-slate-200 font-bold text-slate-800"
                :style="{ width: `${store.customerNewPercent}%` }"
              >
                {{ store.customerNewPercent }}%
              </div>
              <div
                class="flex items-center justify-center bg-rose-gold font-bold text-cream"
                :style="{ width: `${store.customerReturningPercent}%` }"
              >
                {{ store.customerReturningPercent }}%
              </div>
            </div>
            <div class="mt-3 flex justify-between text-base font-semibold">
              <span class="text-slate-700">Khách mới</span>
              <span class="text-rose-gold-dark">Khách quay lại</span>
            </div>
            <p class="mt-2 text-sm text-slate-600">
              Tỷ lệ quay lại cao cho thấy khách hài lòng với dịch vụ.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- D. Chốt sổ -->
    <section class="mt-12 border-t border-champagne-dark/20 pt-10 pb-4">
      <button
        type="button"
        class="w-full cursor-pointer rounded-2xl bg-charcoal px-6 py-5 text-xl font-bold text-cream shadow-lg transition-colors hover:bg-charcoal-light focus:outline-none focus:ring-4 focus:ring-rose-gold/30 disabled:cursor-not-allowed disabled:opacity-50"
        :disabled="store.isTodayLocked"
        @click="onCloseDay"
      >
        {{ store.isTodayLocked ? 'Đã chốt sổ hôm nay' : 'Chốt sổ hôm nay' }}
      </button>
    </section>

    <!-- Toast chúc mừng -->
    <Teleport to="body">
      <Transition name="toast">
        <div
          v-if="showCongrats"
          class="fixed bottom-8 left-1/2 z-[100] max-w-md -translate-x-1/2 rounded-2xl border border-rose-gold/40 bg-white px-6 py-4 text-center text-lg font-bold text-slate-900 shadow-2xl"
          role="status"
        >
          Chúc mừng nàng đã hoàn thành một ngày tuyệt vời!
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { Chart, registerables } from 'chart.js'
import { useAdminDailyReportStore, formatVnd } from '@/stores/adminDailyReport'

Chart.register(...registerables)

const store = useAdminDailyReportStore()
const chartCanvas = ref<HTMLCanvasElement | null>(null)
let chartInstance: Chart | null = null
const showCongrats = ref(false)

const reportDateLabel = computed(() => {
  const [y, m, d] = store.today.split('-')
  return `${d}/${m}/${y}`
})

function formatPhone(phone: string) {
  const digits = phone.replace(/\D+/g, '')
  if (digits.length <= 4) return digits
  if (digits.length <= 7) return `${digits.slice(0, 3)} ${digits.slice(3)}`
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`
}

function buildChart() {
  if (!chartCanvas.value) return
  chartInstance?.destroy()
  const { labels, values } = store.revenue7Days
  chartInstance = new Chart(chartCanvas.value, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Doanh thu',
          data: values,
          borderColor: '#d4a574',
          backgroundColor: 'rgba(212, 165, 116, 0.12)',
          borderWidth: 4,
          fill: true,
          tension: 0.35,
          pointRadius: 5,
          pointBackgroundColor: '#d4a574',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: (v) => `${Number(v) / 1_000_000}tr`,
            font: { size: 13, family: "'Be Vietnam Pro', Inter, sans-serif" },
          },
          grid: { color: 'rgba(0,0,0,0.06)' },
        },
        x: {
          ticks: {
            font: { size: 13, family: "'Be Vietnam Pro', Inter, sans-serif" },
          },
          grid: { display: false },
        },
      },
    },
  })
}

onMounted(() => {
  nextTick(() => {
    requestAnimationFrame(() => buildChart())
  })
})

onBeforeUnmount(() => {
  chartInstance?.destroy()
  chartInstance = null
})

function exportWord() {
  const rows = store.transactions
    .map(
      (t) =>
        `<tr><td>${t.customerName}</td><td>${t.orderCode}</td><td>${formatVnd(t.amount)}</td><td>${t.method}</td></tr>`,
    )
    .join('')
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Báo cáo ${store.today}</title></head><body>
    <h1>Báo cáo ngày ${reportDateLabel.value}</h1>
    <p><strong>Tổng thu:</strong> ${formatVnd(store.totalToday)}</p>
    <p><strong>Tiền mặt:</strong> ${formatVnd(store.totalCash)} | <strong>CK:</strong> ${formatVnd(store.totalTransfer)}</p>
    <p><strong>Giảm giá hôm nay:</strong> ${formatVnd(store.discountToday)}</p>
    <table border="1" cellpadding="6"><tr><th>Khách</th><th>Mã đơn</th><th>Số tiền</th><th>HTTT</th></tr>${rows}</table>
    </body></html>`
  const blob = new Blob(['\ufeff', html], { type: 'application/msword' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `Bao-cao-${store.today}.doc`
  a.click()
  URL.revokeObjectURL(url)
}

function exportPdfPrint() {
  const w = window.open('', '_blank')
  if (!w) return
  w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>PDF ${store.today}</title>
    <style>body{font-family:system-ui;padding:24px;} table{border-collapse:collapse;width:100%;} th,td{border:1px solid #ccc;padding:8px;}</style></head><body>
    <h1>Báo cáo ${reportDateLabel.value}</h1>
    <p>Tổng thu: ${formatVnd(store.totalToday)} · Tiền mặt: ${formatVnd(store.totalCash)} · CK: ${formatVnd(store.totalTransfer)}</p>
    <p>Giảm giá: ${formatVnd(store.discountToday)}</p>
    <table><tr><th>Khách</th><th>Mã đơn</th><th>Số tiền</th><th>HTTT</th></tr>
    ${store.transactions.map((t) => `<tr><td>${t.customerName}</td><td>${t.orderCode}</td><td>${formatVnd(t.amount)}</td><td>${t.method}</td></tr>`).join('')}
    </table><p style="margin-top:24px;color:#666;">Dùng Ctrl+P → Lưu thành PDF</p></body></html>`)
  w.document.close()
  w.focus()
  setTimeout(() => w.print(), 300)
}

function onCloseDay() {
  if (store.isTodayLocked) return
  store.lockToday()
  showCongrats.value = true
  setTimeout(() => {
    showCongrats.value = false
  }, 4000)
}
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.35s ease,
    transform 0.35s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 12px);
}
@media (prefers-reduced-motion: reduce) {
  .toast-enter-active,
  .toast-leave-active {
    transition-duration: 0.01ms;
  }
}
</style>
