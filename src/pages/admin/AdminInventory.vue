<template>
  <section class="space-y-6">
    <!-- Status summary bar -->
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <article class="rounded-2xl bg-white p-4 shadow-sm">
        <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-600">
          Tổng váy
        </p>
        <p class="mt-2 font-display text-2xl font-bold text-slate-800">
          {{ store.totalCount }}
        </p>
        <p class="mt-1 text-xs text-slate-600">
          Toàn bộ item đang có trong kho.
        </p>
      </article>
      <article class="rounded-2xl bg-sky-50 p-4 shadow-sm">
        <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-700">
          Đang cho thuê
        </p>
        <p class="mt-2 font-display text-2xl font-bold text-sky-700">
          {{ store.rentedCount }}
        </p>
        <p class="mt-1 text-xs text-sky-700/80">
          Váy hiện đang ở với khách.
        </p>
      </article>
      <article class="rounded-2xl bg-orange-50 p-4 shadow-sm">
        <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-orange-700">
          Cần giặt / sửa
        </p>
        <p class="mt-2 font-display text-2xl font-bold text-orange-700">
          {{ store.careCount }}
        </p>
        <p class="mt-1 text-xs text-orange-700/80">
          Đang giặt hoặc bảo trì trước khi quay lại kho.
        </p>
      </article>
      <article class="rounded-2xl bg-emerald-50 p-4 shadow-sm">
        <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-700">
          Sẵn sàng
        </p>
        <p class="mt-2 font-display text-2xl font-bold text-emerald-700">
          {{ store.readyCount }}
        </p>
        <p class="mt-1 text-xs text-emerald-700/80">
          Có thể cho thuê ngay.
        </p>
      </article>
    </div>

    <!-- Quick operations + search/filter -->
    <div class="flex items-start justify-between gap-4">
      <div class="flex-1 grid gap-4 lg:grid-cols-3">
        <!-- Quick operation -->
        <div class="rounded-2xl bg-white p-4 shadow-sm lg:col-span-1">
        <h3 class="mb-2 font-display text-sm font-semibold text-slate-800">
          Xử lý nhanh (Check-in / Check-out)
        </h3>
        <p class="mb-3 text-[11px] text-slate-600">
          Nhập hoặc quét mã SKU để xử lý nhanh trạng thái.
        </p>
        <div v-if="store.loading" class="text-[11px] text-slate-500 italic">Đang tải dữ liệu kho...</div>
        <div v-else-if="store.error" class="text-[11px] text-red-500">{{ store.error }}</div>
        <div class="flex gap-2">
          <input
            v-model="quickSku"
            type="text"
            placeholder="Nhập SKU..."
            class="flex-1 rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
            @keyup.enter="handleQuickSku"
          />
          <button
            type="button"
            class="rounded-2xl bg-rose-gold px-4 py-2 text-xs font-semibold text-cream shadow-sm transition-all duration-200 hover:bg-rose-gold-dark hover:shadow-luxury-hover focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
            @click="handleQuickSku"
          >
            Xử lý
          </button>
        </div>
        <div
          v-if="quickTarget"
          class="mt-3 rounded-2xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-800"
        >
          <p class="font-semibold">
            Váy {{ quickTarget.name }} ({{ quickTarget.sku }}) vừa được khách trả?
          </p>
          <div class="mt-2 flex gap-2">
            <button
              type="button"
              class="rounded-2xl bg-rose-gold px-3 py-1 text-[11px] font-semibold text-cream transition-all duration-200 hover:bg-rose-gold-dark focus:outline-none focus:ring-2 focus:ring-rose-gold/50"
              @click="confirmQuickReturn"
            >
              Xác nhận · chuyển sang Đang giặt
            </button>
            <button
              type="button"
              class="rounded-2xl border border-champagne-dark/60 px-3 py-1 text-[11px] font-semibold text-slate-800 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
              @click="cancelQuick"
            >
              Hủy
            </button>
          </div>
        </div>
      </div>

        <!-- Search & filter -->
        <div class="rounded-2xl bg-white p-4 shadow-sm lg:col-span-2">
        <h3 class="mb-2 font-display text-sm font-semibold text-slate-800">
          Tìm kiếm & Lọc nhanh
        </h3>
        <div class="flex flex-col gap-3 md:flex-row md:items-center">
          <div class="flex-1">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Tìm theo SKU hoặc tên váy..."
              class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
            />
          </div>
          <div class="flex flex-1 flex-wrap gap-3 md:justify-end">
            <select
              v-model="filterSize"
              class="w-28 rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
            >
              <option value="">Size bất kỳ</option>
              <option
                v-for="size in store.sizeOptions"
                :key="size"
                :value="size"
              >
                Size {{ size }}
              </option>
            </select>
            <select
              v-model="filterColor"
              class="w-32 rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-xs text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
            >
              <option value="">Màu bất kỳ</option>
              <option
                v-for="color in store.colorOptions"
                :key="color"
                :value="color"
              >
                {{ color }}
              </option>
            </select>
          </div>
        </div>
        </div>
      </div>
      <div class="flex shrink-0 flex-col items-end gap-2">
        <div class="inline-flex items-center gap-2 text-[11px] text-slate-600">
          <div class="relative group">
            <button
              type="button"
              class="inline-flex items-center gap-1 rounded-2xl border border-champagne-dark/50 bg-transparent px-3 py-1.5 text-[11px] font-semibold text-slate-800 transition-colors duration-200 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
            >
              <svg
                class="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.6"
                  d="M4 16v2a2 2 0 002 2h12M4 8h16M4 12h16M10 4l2-2 2 2"
                />
              </svg>
              <span>Import</span>
            </button>
            <span
              class="pointer-events-none absolute -left-8 -top-8 z-10 hidden rounded-xl bg-charcoal px-2 py-1 text-[10px] text-cream shadow-md group-hover:block"
            >
              Nhập dữ liệu từ Excel
            </span>
          </div>
          <div class="relative group">
            <button
              type="button"
              class="inline-flex items-center gap-1 rounded-2xl border border-champagne-dark/50 bg-transparent px-3 py-1.5 text-[11px] font-semibold text-slate-800 transition-colors duration-200 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
            >
              <svg
                class="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.6"
                  d="M4 4h12a2 2 0 012 2v2M4 20h12a2 2 0 002-2v-2M10 8l2 2 2-2M12 10V2"
                />
              </svg>
              <span>Export</span>
            </button>
            <span
              class="pointer-events-none absolute -left-12 -top-8 z-10 hidden rounded-xl bg-charcoal px-2 py-1 text-[10px] text-cream shadow-md group-hover:block"
            >
              Xuất danh sách sản phẩm
            </span>
          </div>
        </div>

        <button
          type="button"
          class="hidden items-center gap-2 rounded-2xl bg-rose-gold px-4 py-2 text-xs font-semibold text-cream shadow-sm transition-all duration-200 hover:bg-rose-gold-dark hover:shadow-luxury-hover focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2 md:inline-flex"
          @click="goToAddProduct"
        >
          <span class="text-sm">+</span>
          Thêm sản phẩm mới
        </button>
      </div>
    </div>

    <!-- Data table -->
    <div class="overflow-hidden rounded-2xl bg-white shadow-sm">
      <table class="min-w-full divide-y divide-champagne-dark/20 text-left text-sm">
        <thead class="bg-cream/70 text-xs uppercase tracking-[0.22em] text-slate-600">
          <tr>
            <th class="px-4 py-3">Ảnh</th>
            <th class="px-4 py-3">Mã SKU</th>
            <th class="px-4 py-3">Tên váy</th>
            <th class="px-4 py-3">Size</th>
            <th class="px-4 py-3">Trạng thái</th>
            <th class="px-4 py-3 text-right">Hành động</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-champagne-dark/10 bg-white">
          <tr
            v-for="item in filteredItems"
            :key="(item as InventoryRow).id"
            class="transition-colors duration-150 hover:bg-cream/60"
          >
            <td class="px-4 py-3">
              <div class="h-12 w-12 overflow-hidden rounded-xl bg-champagne-light">
                <img
                  :src="(item as InventoryRow).image ?? 'https://images.unsplash.com/photo-1542060748-10c28b62716f?auto=format&fit=crop&w=400&q=80'"
                  :alt="(item as InventoryRow).name"
                  class="h-full w-full object-cover"
                />
              </div>
            </td>
            <td class="px-4 py-3 text-xs text-slate-600">
              {{ item.sku }}
            </td>
            <td class="px-4 py-3">
              <button
                type="button"
                class="text-left text-sm font-medium text-slate-800 hover:text-rose-gold focus:outline-none"
                @click="openPanel(item)"
              >
                {{ item.name }}
              </button>
              <p class="text-[11px] text-slate-600">
                {{ (item as InventoryRow).color }} · {{ (item as InventoryRow).category }}
              </p>
            </td>
            <td class="px-4 py-3 text-xs text-slate-800">
              {{ item.size }}
            </td>
            <td class="px-4 py-3">
              <span
                class="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold"
                :class="statusBadgeClass((item as InventoryRow).status)"
              >
                <span
                  class="h-1.5 w-1.5 rounded-full"
                  :class="statusDotClass((item as InventoryRow).status)"
                />
                <span
                  :class="(item as InventoryRow).status === 'overdue' ? 'status-pulse' : ''"
                >
                  {{ statusLabel((item as InventoryRow).status) }}
                </span>
              </span>
            </td>
            <td class="px-4 py-3 text-right">
              <button
                type="button"
                class="rounded-2xl border border-champagne-dark/60 px-3 py-1 text-[11px] font-semibold text-slate-800 transition-all duration-200 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                @click="advanceStatus(item)"
              >
                Cập nhật trạng thái
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Edit panel -->
    <EditProductPanel
      :model-value="panelOpen"
      :item="selectedItem"
      @update:model-value="panelOpen = $event"
      @save="applyPanelSave"
    />

    <!-- Toast -->
    <transition name="inventory-toast">
      <div
        v-if="toastMessage"
        class="fixed bottom-6 right-6 z-[60] rounded-2xl bg-charcoal px-4 py-3 text-xs text-cream shadow-luxury"
      >
        {{ toastMessage }}
      </div>
    </transition>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import EditProductPanel from './EditProductPanel.vue'
import {
  useAdminInventoryStore,
  STATUS_LABEL,
  type InventoryRow,
  type InventoryStatus,
} from '@/stores/adminInventory'

const router = useRouter()
const store = useAdminInventoryStore()

onMounted(() => store.fetchAll())

const searchQuery = ref('')
const filterSize = ref('')
const filterColor = ref('')
const quickSku = ref('')
const quickTarget = ref<InventoryRow | null>(null)
const panelOpen = ref(false)
const selectedItem = ref<InventoryRow | null>(null)
const toastMessage = ref('')
let toastTimeout: number | undefined

const filteredItems = computed(() => {
  return store.items.filter((item) => {
    const q = searchQuery.value.trim().toLowerCase()
    const matchQuery = !q || item.sku.toLowerCase().includes(q) || item.name.toLowerCase().includes(q)
    const matchSize = !filterSize.value || item.size === filterSize.value
    const matchColor = !filterColor.value || item.color === filterColor.value
    return matchQuery && matchSize && matchColor
  })
})

function statusLabel(status: InventoryStatus) {
  return STATUS_LABEL[status]
}

function statusBadgeClass(status: InventoryStatus) {
  switch (status) {
    case 'available':   return 'bg-emerald-50 text-emerald-700'
    case 'rented':      return 'bg-sky-50 text-sky-700'
    case 'washing':     return 'bg-amber-50 text-amber-700'
    case 'maintenance': return 'bg-orange-50 text-orange-700'
    case 'overdue':     return 'bg-red-50 text-red-600'
    default:            return 'bg-cream text-slate-800'
  }
}

function statusDotClass(status: InventoryStatus) {
  switch (status) {
    case 'available':   return 'bg-emerald-500'
    case 'rented':      return 'bg-sky-500'
    case 'washing':     return 'bg-amber-400'
    case 'maintenance': return 'bg-orange-500'
    case 'overdue':     return 'bg-red-500'
    default:            return 'bg-charcoal'
  }
}

function openPanel(item: InventoryRow) {
  selectedItem.value = { ...item }
  panelOpen.value = true
}

async function applyPanelSave(payload: {
  name: string
  price: string
  status: InventoryStatus
  deposit: string
}) {
  if (!selectedItem.value) return
  try {
    if (payload.status !== selectedItem.value.status) {
      await store.updateStatus(selectedItem.value.id, payload.status)
    }
    const priceNum = parseInt(payload.price.replace(/\D/g, ''), 10)
    const depositNum = parseInt(payload.deposit.replace(/\D/g, ''), 10)
    await store.updateProductInfo(selectedItem.value.product_id, {
      name: payload.name,
      ...(isNaN(priceNum) ? {} : { price_per_period: priceNum }),
      ...(isNaN(depositNum) ? {} : { deposit: depositNum }),
    })
    panelOpen.value = false
    showToast('Đã lưu thay đổi.')
  } catch {
    showToast('Lưu thất bại, vui lòng thử lại.')
  }
}

async function advanceStatus(item: InventoryRow) {
  try {
    const next = await store.advanceStatus(item)
    showToast(`"${item.name}" → ${STATUS_LABEL[next]}`)
  } catch {
    showToast('Cập nhật thất bại.')
  }
}

function handleQuickSku() {
  const sku = quickSku.value.trim()
  if (!sku) return
  const found = store.items.find((i) => i.sku.toLowerCase() === sku.toLowerCase())
  if (!found) {
    showToast('Không tìm thấy váy với SKU này.')
    quickTarget.value = null
    return
  }
  quickTarget.value = found
}

async function confirmQuickReturn() {
  if (!quickTarget.value) return
  try {
    await store.quickReturn(quickTarget.value.id)
    showToast('Đã xác nhận trả đồ · Váy chuyển sang "Đang giặt".')
  } catch {
    showToast('Lỗi cập nhật, vui lòng thử lại.')
  }
  quickTarget.value = null
  quickSku.value = ''
}

function cancelQuick() {
  quickTarget.value = null
}

function showToast(message: string) {
  toastMessage.value = message
  if (toastTimeout) window.clearTimeout(toastTimeout)
  toastTimeout = window.setTimeout(() => { toastMessage.value = '' }, 2500)
}

function goToAddProduct() {
  router.push({ name: 'admin-add-product' })
}
</script>

<style scoped>
.status-pulse {
  position: relative;
}

.status-pulse::after {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: 9999px;
  border: 1px solid rgba(248, 113, 113, 0.5);
  opacity: 0;
  transform: scale(0.9);
  animation: status-pulse 1.4s ease-out infinite;
}

@keyframes status-pulse {
  0% {
    opacity: 0.8;
    transform: scale(0.9);
  }
  100% {
    opacity: 0;
    transform: scale(1.15);
  }
}

.inventory-toast-enter-active,
.inventory-toast-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.inventory-toast-enter-from,
.inventory-toast-leave-to {
  opacity: 0;
  transform: translateY(6px);
}
</style>

