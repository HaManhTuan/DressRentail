<template>
  <section class="space-y-6">
    <header class="flex items-center justify-between">
      <div class="space-y-1">
        <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-600">Sản phẩm</p>
        <h2 class="font-display text-lg font-semibold text-slate-800">Thêm sản phẩm mới</h2>
      </div>
    </header>

    <div class="grid gap-6 lg:grid-cols-5">
      <!-- Form column (60%) -->
      <div class="space-y-5 lg:col-span-3">
        <!-- Basic info -->
        <div class="rounded-2xl bg-white p-5 shadow-sm space-y-4">
          <div class="grid gap-4 md:grid-cols-2">
            <div class="space-y-1">
              <label class="text-xs font-semibold text-slate-800">Tên váy</label>
              <input
                v-model="form.name"
                type="text"
                class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-sm text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
                placeholder="VD: Váy dạ hội pha lê đỏ"
              />
              <p v-if="fieldErrors.name" class="text-[10px] text-red-500">
                {{ fieldErrors.name }}
              </p>
            </div>
            <div class="space-y-1">
              <label class="text-xs font-semibold text-slate-800">Danh mục</label>
              <input
                v-model="form.category"
                type="text"
                class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-sm text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
                placeholder="VD: Dạ hội, Cocktail..."
              />
            </div>
          </div>

          <div class="grid gap-4 md:grid-cols-2">
            <div class="space-y-1">
              <label class="text-xs font-semibold text-slate-800">SKU (tự động)</label>
              <input
                v-model="form.sku"
                type="text"
                class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-sm text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
              />
              <p class="text-[10px] text-slate-600">Gợi ý: {{ autoSku }} (có thể chỉnh sửa).</p>
            </div>
            <div class="space-y-1">
              <label class="text-xs font-semibold text-slate-800">Màu chủ đạo</label>
              <input
                v-model="form.colorKey"
                type="text"
                class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-sm text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
                placeholder="VD: RED, GOLD..."
              />
              <div class="mt-2 flex flex-wrap gap-2 text-[11px]">
                <button
                  v-for="c in colorOptions"
                  :key="c.code"
                  type="button"
                  class="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-semibold transition-colors duration-200"
                  :class="
                    form.colors.includes(c.code)
                      ? 'border-rose-gold bg-rose-gold text-cream'
                      : 'border-champagne-dark/50 text-slate-800 hover:bg-cream'
                  "
                  @click="toggleColor(c)"
                >
                  <span class="h-2.5 w-2.5 rounded-full" :style="{ backgroundColor: c.sample }" />
                  <span>{{ c.label }}</span>
                </button>
              </div>
            </div>
          </div>

          <div class="space-y-1">
            <label class="text-xs font-semibold text-slate-800">Mô tả</label>
            <textarea
              v-model="form.description"
              rows="3"
              class="w-full resize-none rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-sm text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
              placeholder="Mô tả vibe, chất liệu, dịp sử dụng..."
            />
          </div>
        </div>

        <!-- Pricing -->
        <div class="rounded-2xl bg-white p-5 shadow-sm space-y-4">
          <div class="grid gap-4 md:grid-cols-2">
            <div class="space-y-1">
              <label class="text-xs font-semibold text-slate-800">Giá thuê</label>
              <input
                v-model="form.price"
                type="number"
                min="0"
                class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-sm text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
                placeholder="VD: 1250000"
              />
              <p class="text-[10px] text-slate-600">
                Đơn vị: VND cho kỳ thuê chuẩn (mặc định 3 ngày).
              </p>
              <p v-if="fieldErrors.price" class="text-[10px] text-red-500">
                {{ fieldErrors.price }}
              </p>
            </div>
            <div class="space-y-1">
              <label class="text-xs font-semibold text-slate-800">Tiền cọc</label>
              <div class="flex gap-2">
                <input
                  v-model="form.deposit"
                  type="number"
                  min="0"
                  class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-sm text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
                  placeholder="VD: 600000"
                />
                <div class="flex flex-col gap-1">
                  <button
                    type="button"
                    class="rounded-2xl border border-champagne-dark/60 px-2 py-1 text-[10px] font-semibold text-slate-800 hover:bg-cream focus:outline-none"
                    @click="applyDepositSuggestion(0.5)"
                  >
                    50%
                  </button>
                  <button
                    type="button"
                    class="rounded-2xl border border-champagne-dark/60 px-2 py-1 text-[10px] font-semibold text-slate-800 hover:bg-cream focus:outline-none"
                    @click="applyDepositSuggestion(1)"
                  >
                    100%
                  </button>
                </div>
              </div>
              <p class="text-[10px] text-slate-600">Gợi ý: {{ depositSuggestionsText }}</p>
            </div>
          </div>
          <div class="space-y-2 text-[11px] text-slate-600">
            <p class="font-semibold text-slate-800">Kỳ thuê &amp; giá gợi ý</p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="duration in rentalDurations"
                :key="duration"
                class="inline-flex items-center gap-1 rounded-full bg-cream px-3 py-1"
              >
                <span class="font-semibold text-slate-800"> {{ duration }} ngày </span>
                <span>- khoảng</span>
                <span class="font-semibold text-rose-gold">
                  {{ suggestedPrice(duration) }}
                </span>
              </span>
            </div>
          </div>
        </div>

        <!-- Variants -->
        <div class="rounded-2xl bg-white p-5 shadow-sm space-y-4">
          <h3 class="font-display text-sm font-semibold text-slate-800">
            Biến thể (Size &amp; Số lượng)
          </h3>
          <div class="flex flex-wrap gap-2 text-xs">
            <button
              v-for="s in sizeOptionsAll"
              :key="s"
              type="button"
              class="rounded-full border px-3 py-1 font-semibold transition-colors duration-200"
              :class="
                selectedSizes.includes(s)
                  ? 'border-rose-gold bg-rose-gold text-cream'
                  : 'border-champagne-dark/50 text-slate-800 hover:bg-cream'
              "
              @click="toggleSize(s)"
            >
              {{ s }}
            </button>
          </div>
          <div v-if="selectedSizes.length" class="mt-3 space-y-2 text-xs text-slate-600">
            <div
              v-for="s in selectedSizes"
              :key="s"
              class="flex items-center justify-between gap-3 rounded-2xl bg-cream px-3 py-2"
            >
              <span class="font-semibold text-slate-800"> Size {{ s }} </span>
              <div class="flex items-center gap-2">
                <span>Số lượng</span>
                <input
                  v-model.number="form.variants[s]"
                  type="number"
                  min="0"
                  class="w-20 rounded-2xl border border-champagne-dark/40 bg-white px-2 py-1 text-xs text-slate-800 focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/30"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- SEO & Tags -->
        <div class="rounded-2xl bg-white p-5 shadow-sm space-y-3">
          <h3 class="font-display text-sm font-semibold text-slate-800">SEO &amp; Tags</h3>
          <div class="space-y-1 text-xs">
            <label class="font-semibold text-slate-800">Tags</label>
            <input
              v-model="tagsInput"
              type="text"
              class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-3 py-2 text-sm text-slate-800 placeholder-taupe focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
              placeholder="#damtiec, #luxurious..."
              @keyup.enter.prevent="addTags"
            />
            <p class="text-[10px] text-slate-600">
              Nhấn Enter để thêm tag. Dùng tag để bộ lọc ở trang User hoạt động chính xác.
            </p>
            <div class="flex flex-wrap gap-2 pt-1">
              <span
                v-for="tag in form.tags"
                :key="tag"
                class="inline-flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-[11px] text-slate-800"
              >
                {{ tag }}
                <button
                  type="button"
                  class="text-slate-600 hover:text-slate-800"
                  @click="removeTag(tag)"
                >
                  ×
                </button>
              </span>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex justify-end rounded-2xl bg-white p-4 shadow-sm text-xs">
          <button
            type="button"
            :disabled="productsStore.saving"
            class="rounded-2xl border border-champagne-dark/70 px-4 py-2 text-xs font-semibold text-slate-800 transition-all duration-200 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40 disabled:opacity-60 disabled:cursor-not-allowed"
            @click="saveDraft"
          >
            {{
              uploadProgress
                ? `Tải ảnh ${uploadProgress.current}/${uploadProgress.total}...`
                : productsStore.saving
                  ? 'Đang lưu...'
                  : 'Lưu bản nháp'
            }}
          </button>
        </div>
      </div>

      <!-- Preview & images (40%) -->
      <div class="space-y-5 lg:col-span-2">
        <!-- Live preview card -->
        <div class="rounded-2xl bg-white p-5 shadow-sm">
          <h3 class="mb-3 font-display text-sm font-semibold text-slate-800">
            Live Preview · Card sản phẩm
          </h3>
          <div class="rounded-2xl bg-cream p-4">
            <div class="overflow-hidden rounded-2xl bg-champagne-light">
              <img
                :src="primaryImage"
                :alt="form.name || 'Xem trước sản phẩm'"
                class="h-52 w-full object-cover"
              />
            </div>
            <div class="mt-3 space-y-1 text-sm">
              <p class="font-display text-base font-semibold text-slate-800">
                {{ form.name || 'Tên váy sẽ hiển thị ở đây' }}
              </p>
              <p class="text-[11px] uppercase tracking-[0.2em] text-slate-600">
                {{ form.category || 'Danh mục · Dạ hội / Cocktail' }}
              </p>
              <p class="mt-1 text-sm font-semibold text-rose-gold">
                {{ priceDisplay }}
              </p>
            </div>
          </div>
        </div>

        <!-- Image upload / gallery -->
        <div class="rounded-2xl bg-white p-5 shadow-sm space-y-4">
          <h3 class="font-display text-sm font-semibold text-slate-800">Ảnh sản phẩm</h3>
          <label
            class="flex min-h-[140px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-champagne-dark/60 bg-cream/70 px-4 py-6 text-center text-[11px] text-slate-600 transition-colors duration-200 hover:border-rose-gold/70 hover:bg-cream"
          >
            <svg
              class="mb-2 h-6 w-6 text-slate-600"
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
            <span class="font-semibold text-slate-800">Kéo thả ảnh vào đây</span>
            <span class="mt-1 text-[10px] text-slate-600">
              Ảnh chính &amp; ảnh chi tiết · Có thể chọn nhiều ảnh
            </span>
            <input
              ref="fileInput"
              type="file"
              class="hidden"
              multiple
              accept="image/*"
              @change="(event) => onFileChange(event as any)"
            />
          </label>
          <p v-if="fieldErrors.images" class="text-[10px] text-red-500">
            {{ fieldErrors.images }}
          </p>

          <!-- Upload progress -->
          <div
            v-if="uploadProgress"
            class="space-y-1 rounded-2xl bg-cream px-4 py-3 text-[11px] text-slate-700"
          >
            <div class="flex items-center justify-between">
              <span
                >Đang tải ảnh lên... {{ uploadProgress.current }}/{{ uploadProgress.total }}</span
              >
              <span class="font-semibold text-rose-gold">
                {{ Math.round((uploadProgress.current / uploadProgress.total) * 100) }}%
              </span>
            </div>
            <div class="h-1.5 w-full overflow-hidden rounded-full bg-champagne-dark/30">
              <div
                class="h-full rounded-full bg-rose-gold transition-all duration-300"
                :style="{
                  width: `${Math.round((uploadProgress.current / uploadProgress.total) * 100)}%`,
                }"
              />
            </div>
          </div>

          <div v-if="form.images.length" class="grid gap-3 sm:grid-cols-3">
            <div
              v-for="(img, index) in form.images"
              :key="img.id"
              class="group relative overflow-hidden rounded-2xl border border-champagne-dark/30 bg-cream"
              draggable="true"
              @dragstart="onDragStart(index)"
              @dragover.prevent
              @drop="onDrop(index)"
            >
              <img :src="img.url" alt="" class="h-28 w-full object-cover" />
              <button
                type="button"
                class="absolute right-1 top-1 rounded-full bg-black/50 px-1.5 py-0.5 text-[11px] text-cream opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                @click="removeImage(img.id)"
              >
                ×
              </button>
              <span
                v-if="index === 0"
                class="absolute bottom-1 left-1 rounded-full bg-charcoal/80 px-2 py-0.5 text-[10px] text-cream"
              >
                Ảnh chính
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminProductsStore } from '@/stores/adminProducts'

const router = useRouter()
const productsStore = useAdminProductsStore()

interface ImageItem {
  id: number
  file?: File // File thật để upload lên Storage
  url: string // blob URL (preview) hoặc public URL sau khi upload
  uploading?: boolean
  error?: string
}

type VariantSize = 'S' | 'M' | 'L' | 'XL' | 'Freesize'

const fileInput = ref(null)

interface ProductForm {
  name: string
  sku: string
  category: string
  colorKey: string
  description: string
  price: number | string
  deposit: number | string
  variants: Record<VariantSize, number>
  images: ImageItem[]
  tags: string[]
  colors: string[]
}

const form = reactive<ProductForm>({
  name: '',
  sku: '',
  category: '',
  colorKey: '',
  description: '',
  price: '',
  deposit: '',
  variants: {
    S: 0,
    M: 0,
    L: 0,
    XL: 0,
    Freesize: 0,
  },
  images: [],
  tags: [],
  colors: [],
})

const sizeOptionsAll: VariantSize[] = ['S', 'M', 'L', 'XL', 'Freesize']
const selectedSizes = ref<VariantSize[]>([])
const tagsInput = ref('')
const fieldErrors = reactive<{
  name?: string
  price?: string
  images?: string
}>({})

const colorOptions = [
  { label: 'Đỏ', code: 'RED', sample: '#ef4444' },
  { label: 'Vàng gold', code: 'GOLD', sample: '#eab308' },
  { label: 'Đen', code: 'BLACK', sample: '#111827' },
  { label: 'Trắng', code: 'WHITE', sample: '#f9fafb' },
  { label: 'Tím', code: 'PURPLE', sample: '#8b5cf6' },
]
const rentalDurations = [3, 7, 14]

const autoSku = computed(() => {
  if (!form.name && !form.category) return 'VDH-RED-001'
  const namePart = form.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 3)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('')
  const catPart = form.category
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('')
  const color = (form.colorKey || 'GEN').toUpperCase()
  return `${namePart || 'SP'}-${catPart || 'CT'}-${color}-001`
})

watch(
  () => [form.name, form.category, form.colorKey],
  () => {
    if (!form.sku) {
      form.sku = autoSku.value
    }
  }
)

const priceNumber = computed(() => Number(form.price) || 0)
const depositSuggestionsText = computed(() => {
  if (!priceNumber.value) return 'Nhập giá thuê để gợi ý tiền cọc.'
  const half = Math.round(priceNumber.value * 0.5)
  const full = priceNumber.value
  return `Gợi ý: 50% ≈ ${half.toLocaleString('vi-VN')}₫ · 100% ≈ ${full.toLocaleString('vi-VN')}₫`
})

const primaryImage = computed(
  () =>
    form.images[0]?.url ||
    'https://images.unsplash.com/photo-1542068829-1115f7259450?auto=format&fit=crop&w=600&q=80'
)

const priceDisplay = computed(() => {
  if (!priceNumber.value) return 'Giá thuê sẽ hiển thị tại đây'
  return `${priceNumber.value.toLocaleString('vi-VN')}₫ / ${rentalDurations[0]} ngày`
})

function applyDepositSuggestion(ratio: number) {
  if (!priceNumber.value) return
  const val = Math.round(priceNumber.value * ratio)
  form.deposit = String(val)
}

function suggestedPrice(duration: number) {
  if (!priceNumber.value) return '—'
  const base = priceNumber.value
  const factor = duration / rentalDurations[0]
  let raw = base * factor

  // Ưu đãi: 7 ngày giảm 5%, 14 ngày giảm 7%
  if (duration === 7) {
    raw = raw * 0.95
  } else if (duration === 14) {
    raw = raw * 0.93
  }

  // Làm tròn xuống cho số tiền chẵn (nghìn)
  const rounded = Math.floor(raw / 1000) * 1000
  return `${rounded.toLocaleString('vi-VN')}₫`
}

function toggleSize(size: VariantSize) {
  if (selectedSizes.value.includes(size)) {
    selectedSizes.value = selectedSizes.value.filter((s) => s !== size)
  } else {
    selectedSizes.value.push(size)
  }
}

function toggleColor(c: { label: string; code: string }) {
  const tag = `#${c.code.toLowerCase()}`
  if (form.colors.includes(c.code)) {
    form.colors = form.colors.filter((x: string) => x !== c.code)
    form.tags = form.tags.filter((t) => t !== tag)
  } else {
    form.colors.push(c.code)
    if (!form.tags.includes(tag)) {
      form.tags.push(tag)
    }
    if (!form.colorKey) {
      form.colorKey = c.code
    }
  }
}

function addTags() {
  const raw = tagsInput.value.trim()
  if (!raw) return
  const parts = raw
    .split(/[,\s]+/)
    .map((p) => p.trim())
    .filter(Boolean)
  for (const t of parts) {
    if (!form.tags.includes(t)) {
      form.tags.push(t)
    }
  }
  tagsInput.value = ''
}

function removeTag(tag: string) {
  form.tags = form.tags.filter((t) => t !== tag)
}

let imageIdCounter = 1

function onFileChange(event: { target: { files: FileList | null } }) {
  const files = event.target.files ? Array.from(event.target.files) : []
  if (!files.length) return
  files.forEach((file) => {
    const url = URL.createObjectURL(file)
    form.images.push({ id: imageIdCounter++, file, url })
  })
  if (fileInput.value) {
    const el = fileInput.value as unknown as { value: string }
    el.value = ''
  }
}

function removeImage(id: number) {
  form.images = form.images.filter((img) => img.id !== id)
}

const dragIndex = ref<number | null>(null)

function onDragStart(index: number) {
  dragIndex.value = index
}

function onDrop(index: number) {
  if (dragIndex.value === null || dragIndex.value === index) return
  const moved = form.images.splice(dragIndex.value, 1)[0]
  form.images.splice(index, 0, moved)
  dragIndex.value = null
}

function validate() {
  fieldErrors.name = !String(form.name).trim() ? 'Chưa nhập tên váy.' : undefined
  fieldErrors.price = !form.price && form.price !== 0 ? 'Chưa nhập giá thuê.' : undefined
  fieldErrors.images = form.images.length < 3 ? 'Cần tối thiểu 3 ảnh sản phẩm.' : undefined
  return !fieldErrors.name && !fieldErrors.price && !fieldErrors.images
}

const uploadProgress = ref<{ current: number; total: number } | null>(null)

async function saveDraft() {
  if (!validate()) return
  try {
    uploadProgress.value = { current: 0, total: form.images.length }
    await productsStore.saveDraft(
      {
        name: form.name,
        sku_prefix: form.sku,
        category: form.category,
        color_key: form.colorKey,
        description: form.description,
        price_per_period: Number(form.price) || 0,
        deposit: Number(form.deposit) || 0,
        base_period_days: rentalDurations[0],
        colors: form.colors,
        tags: form.tags,
        variants: form.variants as Partial<Record<VariantSize, number>>,
        imageUrls: [],
      },
      form.images.map((img) => img.file ?? null),
      (current) => {
        uploadProgress.value = { current, total: form.images.length }
      }
    )
    uploadProgress.value = null
    router.push({ name: 'admin-inventory' })
  } catch {
    uploadProgress.value = null
    fieldErrors.name = productsStore.error ?? 'Lưu thất bại, vui lòng thử lại.'
  }
}
</script>

<style scoped></style>
