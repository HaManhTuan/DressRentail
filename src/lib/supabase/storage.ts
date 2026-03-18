import { supabase } from './client'

const BUCKET = 'product-images'

/**
 * Upload một file ảnh lên Supabase Storage bucket "product-images".
 * Path: products/{productId}/{timestamp}_{filename}
 * Trả về public URL để lưu vào product_images.url
 */
export async function uploadProductImage(file: File, productId: string): Promise<{ url: string; storagePath: string }> {
  const ext = file.name.split('.').pop() ?? 'jpg'
  const storagePath = `products/${productId}/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(storagePath, file, {
      cacheControl: '31536000',
      upsert: false,
      contentType: file.type,
    })

  if (error) throw new Error(`Upload ảnh thất bại: ${error.message}`)

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(storagePath)

  return { url: data.publicUrl, storagePath }
}

/**
 * Xóa file ảnh khỏi Storage theo storage_path.
 */
export async function deleteProductImage(storagePath: string): Promise<void> {
  const { error } = await supabase.storage.from(BUCKET).remove([storagePath])
  if (error) throw new Error(`Xóa ảnh thất bại: ${error.message}`)
}
