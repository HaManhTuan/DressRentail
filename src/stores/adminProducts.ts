import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '@/lib/supabase'
import { uploadProductImage } from '@/lib/supabase/storage'
import type { Enums } from '@/types/database.types'

export type ItemSize = Enums<'item_size'>

export interface CreateProductPayload {
  name: string
  sku_prefix: string
  category: string
  color_key: string
  description: string
  price_per_period: number
  deposit: number
  base_period_days: number
  colors: string[]
  tags: string[]
  variants: Partial<Record<ItemSize, number>>
  /** Không dùng trực tiếp khi truyền files — để tương thích ngược */
  imageUrls: string[]
}

export const useAdminProductsStore = defineStore('adminProducts', () => {
  const saving = ref(false)
  const error = ref<string | null>(null)

  /**
   * Tạo sản phẩm đầy đủ:
   * 1. INSERT products
   * 2. Upload từng file ảnh lên Storage, gọi onProgress(i) sau mỗi ảnh
   * 3. INSERT product_images với public URL + storage_path
   * 4. INSERT product_colors, product_tags
   * 5. INSERT inventory_items (SKU auto-gen theo size/qty)
   */
  async function createProduct(
    payload: CreateProductPayload,
    imageFiles: (File | null)[],
    onProgress?: (uploadedCount: number) => void,
  ): Promise<string> {
    saving.value = true
    error.value = null
    try {
      // ── 1. INSERT product ────────────────────────────────────────────────────
      const { data: product, error: pErr } = await supabase
        .from('products')
        .insert({
          name: payload.name,
          sku_prefix: payload.sku_prefix || null,
          category: payload.category || null,
          color_key: payload.color_key || null,
          description: payload.description || null,
          price_per_period: payload.price_per_period,
          deposit: payload.deposit,
          base_period_days: payload.base_period_days,
          status: 'draft',
        })
        .select('id')
        .single()
      if (pErr || !product) throw pErr ?? new Error('Không tạo được sản phẩm.')
      const productId = product.id

      // ── 2. Upload ảnh lên Storage ────────────────────────────────────────────
      const uploadedImages: { url: string; storage_path: string; position: number }[] = []
      for (let i = 0; i < imageFiles.length; i++) {
        const file = imageFiles[i]
        if (!file) continue
        const { url, storagePath } = await uploadProductImage(file, productId)
        uploadedImages.push({ url, storage_path: storagePath, position: i })
        onProgress?.(i + 1)
      }

      // ── 3. INSERT product_images ─────────────────────────────────────────────
      if (uploadedImages.length) {
        const imageRows = uploadedImages.map((img) => ({
          product_id: productId,
          url: img.url,
          storage_path: img.storage_path,
          position: img.position,
        }))
        const { error: imgErr } = await supabase.from('product_images').insert(imageRows)
        if (imgErr) throw imgErr
      }

      // ── 4a. INSERT product_colors ────────────────────────────────────────────
      if (payload.colors.length) {
        const colorRows = payload.colors.map((c) => ({ product_id: productId, color_code: c }))
        const { error: colorErr } = await supabase.from('product_colors').insert(colorRows)
        if (colorErr) throw colorErr
      }

      // ── 4b. INSERT product_tags ──────────────────────────────────────────────
      if (payload.tags.length) {
        const tagRows = payload.tags.map((t) => ({ product_id: productId, tag: t }))
        const { error: tagErr } = await supabase.from('product_tags').insert(tagRows)
        if (tagErr) throw tagErr
      }

      // ── 5. INSERT inventory_items ────────────────────────────────────────────
      const inventoryRows: { product_id: string; sku: string; size: ItemSize }[] = []
      for (const [size, qty] of Object.entries(payload.variants) as [ItemSize, number][]) {
        if (!qty || qty <= 0) continue
        const prefix = payload.sku_prefix || payload.name.substring(0, 4).toUpperCase()
        for (let seq = 1; seq <= qty; seq++) {
          inventoryRows.push({
            product_id: productId,
            sku: `${prefix}-${size}-${String(seq).padStart(3, '0')}`,
            size,
          })
        }
      }
      if (inventoryRows.length) {
        const { error: invErr } = await supabase.from('inventory_items').insert(inventoryRows)
        if (invErr) throw invErr
      }

      return productId
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Lỗi tạo sản phẩm.'
      throw e
    } finally {
      saving.value = false
    }
  }

  async function saveDraft(
    payload: CreateProductPayload,
    imageFiles: (File | null)[] = [],
    onProgress?: (uploadedCount: number) => void,
  ): Promise<string> {
    return createProduct(payload, imageFiles, onProgress)
  }

  async function publishProduct(productId: string) {
    const { error: err } = await supabase
      .from('products')
      .update({ status: 'active' })
      .eq('id', productId)
    if (err) throw err
  }

  return { saving, error, createProduct, saveDraft, publishProduct }
})
