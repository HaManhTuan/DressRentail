import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase } from '@/lib/supabase'
import type { Enums } from '@/types/database.types'

export type InventoryStatus = Enums<'inventory_status'>
export type ItemSize = Enums<'item_size'>

export interface InventoryRow {
  id: string
  sku: string
  size: ItemSize
  status: InventoryStatus
  notes: string | null
  product_id: string
  // joined from products
  name: string
  category: string | null
  color: string | null
  price_per_period: number
  base_period_days: number
  deposit: number
  // joined from product_images (position=0)
  image: string | null
}

export const STATUS_LABEL: Record<InventoryStatus, string> = {
  available:   'Sẵn sàng',
  rented:      'Đang được thuê',
  washing:     'Đang giặt',
  maintenance: 'Bảo trì',
  overdue:     'Đang quá hạn trả',
}

export const STATUS_ORDER: InventoryStatus[] = [
  'available',
  'rented',
  'overdue',
  'washing',
  'maintenance',
]

export const useAdminInventoryStore = defineStore('adminInventory', () => {
  const items = ref<InventoryRow[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // ── selectors ──────────────────────────────────────────────────────────────
  const totalCount   = computed(() => items.value.length)
  const rentedCount  = computed(() => items.value.filter(i => i.status === 'rented' || i.status === 'overdue').length)
  const careCount    = computed(() => items.value.filter(i => i.status === 'washing' || i.status === 'maintenance').length)
  const readyCount   = computed(() => items.value.filter(i => i.status === 'available').length)

  const sizeOptions  = computed(() => Array.from(new Set(items.value.map(i => i.size))).sort())
  const colorOptions = computed(() => Array.from(new Set(items.value.map(i => i.color).filter(Boolean))) as string[])

  // ── fetch ───────────────────────────────────────────────────────────────────
  async function fetchAll() {
    loading.value = true
    error.value = null
    try {
      const { data, error: err } = await supabase
        .from('inventory_items')
        .select(`
          id, sku, size, status, notes, product_id,
          products (
            name, category, color_key,
            price_per_period, base_period_days, deposit,
            product_images ( url, position )
          )
        `)
        .order('created_at', { ascending: false })

      if (err) throw err

      items.value = (data ?? []).map((row) => {
        const p = row.products as {
          name: string
          category: string | null
          color_key: string | null
          price_per_period: number
          base_period_days: number
          deposit: number
          product_images: { url: string; position: number }[]
        }
        const cover = p.product_images?.find(img => img.position === 0)
        return {
          id: row.id,
          sku: row.sku,
          size: row.size,
          status: row.status,
          notes: row.notes,
          product_id: row.product_id,
          name: p.name,
          category: p.category,
          color: p.color_key,
          price_per_period: p.price_per_period,
          base_period_days: p.base_period_days,
          deposit: p.deposit,
          image: cover?.url ?? null,
        }
      })
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Không tải được dữ liệu kho.'
    } finally {
      loading.value = false
    }
  }

  // ── update status ───────────────────────────────────────────────────────────
  async function updateStatus(id: string, status: InventoryStatus) {
    const { error: err } = await supabase
      .from('inventory_items')
      .update({ status })
      .eq('id', id)
    if (err) throw err
    const idx = items.value.findIndex(i => i.id === id)
    if (idx !== -1) items.value[idx].status = status
  }

  // ── update product info (name / price / deposit) ────────────────────────────
  async function updateProductInfo(
    productId: string,
    payload: { name?: string; price_per_period?: number; deposit?: number },
  ) {
    const { error: err } = await supabase
      .from('products')
      .update(payload)
      .eq('id', productId)
    if (err) throw err
    items.value = items.value.map(i =>
      i.product_id === productId ? { ...i, ...payload } : i,
    )
  }

  // ── advance status (cycle) ──────────────────────────────────────────────────
  async function advanceStatus(item: InventoryRow) {
    const idx = STATUS_ORDER.indexOf(item.status)
    const next = STATUS_ORDER[(idx + 1) % STATUS_ORDER.length]
    await updateStatus(item.id, next)
    return next
  }

  // ── quick return (washing) ──────────────────────────────────────────────────
  async function quickReturn(id: string) {
    await updateStatus(id, 'washing')
  }

  return {
    items, loading, error,
    totalCount, rentedCount, careCount, readyCount,
    sizeOptions, colorOptions,
    fetchAll, updateStatus, updateProductInfo, advanceStatus, quickReturn,
  }
})
