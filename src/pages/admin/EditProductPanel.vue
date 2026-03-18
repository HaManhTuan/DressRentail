<template>
  <Teleport to="body">
    <Transition name="inventory-panel">
      <div
        v-if="modelValue && item"
        class="fixed inset-0 z-[55] flex justify-end bg-black/20 backdrop-blur-[1px]"
        @click.self="close"
      >
        <aside class="flex h-full w-full max-w-xl flex-col bg-white shadow-luxury transition-all duration-300">
          <header class="flex items-center justify-between border-b border-champagne-dark/20 px-5 py-4">
            <div>
              <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-600">
                Chỉnh sửa sản phẩm
              </p>
              <h3 class="font-display text-lg font-semibold text-slate-800">
                {{ localForm.name }}
              </h3>
            </div>
            <button
              type="button"
              class="rounded-full p-1.5 text-slate-600 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
              @click="close"
              aria-label="Đóng"
            >
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </header>

          <div class="flex-1 overflow-y-auto px-5 py-4 text-sm">
            <!-- Tabs -->
            <div class="mb-4 flex gap-2 border-b border-champagne-dark/20 text-xs">
              <button
                type="button"
                class="relative px-3 py-2 font-semibold"
                :class="activeTab === 'edit' ? 'text-slate-800' : 'text-slate-600'"
                @click="activeTab = 'edit'"
              >
                Thông tin
                <span
                  v-if="activeTab === 'edit'"
                  class="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-rose-gold"
                />
              </button>
              <button
                type="button"
                class="relative px-3 py-2 font-semibold"
                :class="activeTab === 'history' ? 'text-slate-800' : 'text-slate-600'"
                @click="activeTab = 'history'"
              >
                Lịch sử
                <span
                  v-if="activeTab === 'history'"
                  class="absolute inset-x-1 bottom-0 h-0.5 rounded-full bg-rose-gold"
                />
              </button>
            </div>

            <div v-if="activeTab === 'edit'" class="space-y-4">
              <div class="flex items-center gap-3">
                <div class="h-16 w-16 overflow-hidden rounded-xl bg-champagne-light">
                  <img
                    :src="item.image ?? 'https://images.unsplash.com/photo-1542060748-10c28b62716f?auto=format&fit=crop&w=400&q=80'"
                    :alt="item.name"
                    class="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p class="font-medium text-slate-800">
                    {{ item.name }}
                  </p>
                  <p class="text-xs text-slate-600">
                    SKU: {{ item.sku }} · Size {{ item.size }}
                  </p>
                </div>
              </div>

              <div class="space-y-1">
                <label class="text-xs font-semibold text-slate-800">Tên váy</label>
                <input
                  v-model="localForm.name"
                  type="text"
                  class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-sm text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
                />
              </div>

              <div class="space-y-1">
                <label class="text-xs font-semibold text-slate-800">Giá thuê</label>
                <input
                  v-model="localForm.price"
                  type="text"
                  class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-sm text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
                />
              </div>

              <div class="space-y-1">
                <label class="text-xs font-semibold text-slate-800">Tiền cọc</label>
                <input
                  v-model="localForm.deposit"
                  type="text"
                  class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-sm text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
                />
              </div>

              <div class="space-y-1">
                <label class="text-xs font-semibold text-slate-800">Trạng thái</label>
                <select
                  v-model="localForm.status"
                  class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-sm text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
                >
                  <option
                    v-for="[val, label] in statusOptions"
                    :key="val"
                    :value="val"
                  >
                    {{ label }}
                  </option>
                </select>
              </div>

              <!-- Dropzone -->
              <div class="space-y-1">
                <label class="text-xs font-semibold text-slate-800">Ảnh sản phẩm</label>
                <label
                  class="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-champagne-dark/50 bg-cream/70 px-4 py-6 text-center text-[11px] text-slate-600 transition-colors duration-200 hover:border-rose-gold/70 hover:bg-cream"
                >
                  <svg
                    class="mb-2 h-5 w-5 text-slate-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 16l3.5-4.5a1 1 0 011.6 0L13 16m-2-2l1.5-2a1 1 0 011.6 0L21 16M7 4h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2z"
                    />
                  </svg>
                  <span class="font-semibold text-slate-800">Kéo thả hoặc chọn ảnh mới</span>
                  <span class="mt-1 text-[10px] text-slate-600">
                    JPG, PNG, tối đa 5MB
                  </span>
                  <input
                    type="file"
                    class="hidden"
                    accept="image/*"
                  />
                </label>
              </div>
            </div>

            <div v-else class="space-y-3 text-sm text-slate-600">
              <p>
                Chiếc váy này đã được thuê
                <span class="font-semibold text-slate-800">15 lần</span>, mang về
                <span class="font-semibold text-rose-gold">20.000.000₫</span> doanh thu.
              </p>
              <ul class="space-y-1 text-[11px]">
                <li>- Tỷ lệ trả đúng hạn: 92%</li>
                <li>- Lần thuê gần nhất: 02/04/2026</li>
                <li>- Khách thuê thường xuyên: 3 khách VIP</li>
              </ul>
            </div>
          </div>

          <footer class="flex items-center justify-between gap-3 border-t border-champagne-dark/20 px-5 py-4">
            <button
              type="button"
              class="rounded-2xl border border-champagne-dark/60 px-4 py-2 text-xs font-semibold text-slate-800 transition-colors duration-200 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
              @click="close"
            >
              Hủy
            </button>
            <button
              type="button"
              class="rounded-2xl bg-rose-gold px-5 py-2 text-xs font-semibold text-cream shadow-sm transition-all duration-300 hover:bg-rose-gold-dark hover:shadow-luxury-hover focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
              @click="save"
            >
              Lưu thay đổi
            </button>
          </footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import { type InventoryRow, type InventoryStatus, STATUS_LABEL } from '@/stores/adminInventory'

const props = defineProps<{
  modelValue: boolean
  item: InventoryRow | null
}>()

const emit = defineEmits<{
  (e: 'update:model-value', value: boolean): void
  (e: 'save', payload: { price: string; status: InventoryStatus; name: string; deposit: string }): void
}>()

const statusOptions = Object.entries(STATUS_LABEL) as [InventoryStatus, string][]

const activeTab = ref<'edit' | 'history'>('edit')

const localForm = reactive<{
  name: string
  price: string
  deposit: string
  status: InventoryStatus
}>({
  name: '',
  price: '',
  deposit: '',
  status: 'available',
})

watch(
  () => props.item,
  (item) => {
    if (!item) return
    localForm.name = item.name
    localForm.price = item.price_per_period
      ? item.price_per_period.toLocaleString('vi-VN') + '₫'
      : ''
    localForm.status = item.status
    localForm.deposit = item.deposit
      ? item.deposit.toLocaleString('vi-VN') + '₫'
      : ''
  },
  { immediate: true },
)

function close() {
  emit('update:model-value', false)
}

function save() {
  emit('save', {
    name: localForm.name,
    price: localForm.price,
    status: localForm.status,
    deposit: localForm.deposit,
  })
}
</script>

<style scoped>
.inventory-panel-enter-active,
.inventory-panel-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.inventory-panel-enter-from,
.inventory-panel-leave-to {
  opacity: 0;
}

.inventory-panel-enter-from aside,
.inventory-panel-leave-to aside {
  transform: translateX(100%);
}
</style>

