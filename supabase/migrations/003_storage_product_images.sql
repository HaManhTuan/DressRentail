-- =====================================================================
-- Storage bucket: product-images — DressRental
-- Chạy trong Supabase Dashboard → SQL Editor
-- Yêu cầu: migration 002 đã chạy (cần hàm is_any_admin)
-- =====================================================================

-- Tạo bucket public (conflict-safe nếu chạy lại)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'product-images',
  'product-images',
  true,
  5242880,  -- 5 MB per file
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO NOTHING;

-- Chỉ admin (mọi role, status active) mới được upload
CREATE POLICY "admin upload product images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'product-images'
    AND public.is_any_admin()
  );

-- Chỉ admin mới được xóa / update file
CREATE POLICY "admin delete product images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'product-images'
    AND public.is_any_admin()
  );

CREATE POLICY "admin update product images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'product-images'
    AND public.is_any_admin()
  )
  WITH CHECK (
    bucket_id = 'product-images'
    AND public.is_any_admin()
  );

-- Tất cả mọi người đọc được (bucket public)
CREATE POLICY "public read product images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'product-images');
