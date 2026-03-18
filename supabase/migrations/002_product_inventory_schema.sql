-- =============================================================================
-- Product Catalog & Inventory — DressRental
-- Chạy trong Supabase Dashboard → SQL Editor
-- Yêu cầu: migration 001_admin_auth_schema.sql đã chạy trước
--           (cần hàm set_updated_at, is_any_admin)
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 0. Helper: is_any_admin
--    Admin staff bất kỳ role (owner/manager/staff), status active → true
--    SECURITY DEFINER để tránh infinite recursion tương tự migration 001
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_any_admin()
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_profiles
    WHERE user_id = auth.uid() AND status = 'active'
  );
$$;

-- -----------------------------------------------------------------------------
-- 1. Enums
-- -----------------------------------------------------------------------------
CREATE TYPE public.product_status AS ENUM (
  'draft',     -- Bản nháp (AdminAddProduct → "Lưu bản nháp")
  'active',    -- Đang kinh doanh
  'archived'   -- Đã ngừng
);

CREATE TYPE public.item_size AS ENUM ('S', 'M', 'L', 'XL', 'Freesize');

-- Giá trị DB (tiếng Anh) → nhãn hiển thị UI (tiếng Việt):
-- available   → Sẵn sàng
-- rented      → Đang được thuê
-- washing     → Đang giặt
-- maintenance → Bảo trì
-- overdue     → Đang quá hạn trả
CREATE TYPE public.inventory_status AS ENUM (
  'available',
  'rented',
  'washing',
  'maintenance',
  'overdue'
);

-- -----------------------------------------------------------------------------
-- 2. Bảng products — thông tin catalog của 1 mẫu váy
-- -----------------------------------------------------------------------------
CREATE TABLE public.products (
  id                 uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name               text NOT NULL,
  sku_prefix         text,                          -- tiền tố SKU (VD: EV-PL)
  category           text,                          -- Dạ hội, Cocktail, Dạo phố...
  description        text,
  color_key          text,                          -- màu chủ đạo (VD: RED, GOLD)
  price_per_period   integer NOT NULL DEFAULT 0,    -- VND / kỳ thuê chuẩn
  base_period_days   integer NOT NULL DEFAULT 3,    -- kỳ thuê chuẩn (ngày)
  deposit            integer NOT NULL DEFAULT 0,    -- tiền cọc VND
  status             public.product_status NOT NULL DEFAULT 'draft',
  created_at         timestamptz NOT NULL DEFAULT now(),
  updated_at         timestamptz NOT NULL DEFAULT now()
);

-- full-text search theo tên + category
CREATE INDEX products_fts_idx   ON public.products USING gin(to_tsvector('simple', name || ' ' || coalesce(category, '')));
CREATE INDEX products_status_idx ON public.products (status);

-- -----------------------------------------------------------------------------
-- 3. Bảng product_images — ảnh sản phẩm (nhiều ảnh/product)
--    position = 0 → ảnh chính (cover), tăng dần theo thứ tự drag-and-drop
-- -----------------------------------------------------------------------------
CREATE TABLE public.product_images (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id   uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  url          text NOT NULL,
  storage_path text,                -- đường dẫn Supabase Storage (để xoá file sau)
  position     integer NOT NULL DEFAULT 0,
  created_at   timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX product_images_product_pos_idx ON public.product_images (product_id, position);

-- -----------------------------------------------------------------------------
-- 4. Bảng product_colors — màu sắc sản phẩm (multi-color)
--    color_code: RED, GOLD, BLACK, WHITE... (dùng toggleColor trong AddProduct)
-- -----------------------------------------------------------------------------
CREATE TABLE public.product_colors (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id   uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  color_code   text NOT NULL
);

CREATE UNIQUE INDEX product_colors_unique_idx ON public.product_colors (product_id, color_code);

-- -----------------------------------------------------------------------------
-- 5. Bảng product_tags — SEO & filter tags (#damtiec, #luxurious...)
-- -----------------------------------------------------------------------------
CREATE TABLE public.product_tags (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id   uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  tag          text NOT NULL
);

CREATE UNIQUE INDEX product_tags_unique_idx ON public.product_tags (product_id, tag);
CREATE INDEX product_tags_tag_idx ON public.product_tags (tag);

-- -----------------------------------------------------------------------------
-- 6. Bảng inventory_items — mỗi chiếc váy vật lý riêng lẻ (1 SKU = 1 item)
--    AdminAddProduct variants: size S qty 2 → INSERT 2 rows với sku EV-PL-S-001, EV-PL-S-002
--    AdminInventory: SELECT inventory_items JOIN products
-- -----------------------------------------------------------------------------
CREATE TABLE public.inventory_items (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id   uuid NOT NULL REFERENCES public.products(id) ON DELETE RESTRICT,
  sku          text NOT NULL UNIQUE,
  size         public.item_size NOT NULL,
  status       public.inventory_status NOT NULL DEFAULT 'available',
  notes        text,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX inventory_items_product_idx ON public.inventory_items (product_id);
CREATE INDEX inventory_items_status_idx  ON public.inventory_items (status);

-- -----------------------------------------------------------------------------
-- 7. Triggers updated_at
--    (reuse hàm set_updated_at() từ migration 001)
-- -----------------------------------------------------------------------------
CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER trg_inventory_items_updated_at
  BEFORE UPDATE ON public.inventory_items
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 8. Row Level Security
-- -----------------------------------------------------------------------------
ALTER TABLE public.products         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_colors   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_tags     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_items  ENABLE ROW LEVEL SECURITY;

-- ── products ─────────────────────────────────────────────────────────────────
-- Khách/user (anon): chỉ đọc các sản phẩm active
CREATE POLICY "products_public_read"
  ON public.products FOR SELECT
  USING (status = 'active');

-- Admin (mọi role, status active): toàn quyền
CREATE POLICY "products_admin_all"
  ON public.products FOR ALL
  USING (public.is_any_admin())
  WITH CHECK (public.is_any_admin());

-- ── product_images ───────────────────────────────────────────────────────────
-- Khách đọc ảnh của sản phẩm active
CREATE POLICY "product_images_public_read"
  ON public.product_images FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.products p
      WHERE p.id = product_id AND p.status = 'active'
    )
  );

CREATE POLICY "product_images_admin_all"
  ON public.product_images FOR ALL
  USING (public.is_any_admin())
  WITH CHECK (public.is_any_admin());

-- ── product_colors ───────────────────────────────────────────────────────────
CREATE POLICY "product_colors_public_read"
  ON public.product_colors FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.products p
      WHERE p.id = product_id AND p.status = 'active'
    )
  );

CREATE POLICY "product_colors_admin_all"
  ON public.product_colors FOR ALL
  USING (public.is_any_admin())
  WITH CHECK (public.is_any_admin());

-- ── product_tags ─────────────────────────────────────────────────────────────
CREATE POLICY "product_tags_public_read"
  ON public.product_tags FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.products p
      WHERE p.id = product_id AND p.status = 'active'
    )
  );

CREATE POLICY "product_tags_admin_all"
  ON public.product_tags FOR ALL
  USING (public.is_any_admin())
  WITH CHECK (public.is_any_admin());

-- ── inventory_items ──────────────────────────────────────────────────────────
-- Khách đọc items available của sản phẩm active (kiểm tra tồn kho trên trang User)
CREATE POLICY "inventory_public_read"
  ON public.inventory_items FOR SELECT
  USING (
    status = 'available'
    AND EXISTS (
      SELECT 1 FROM public.products p
      WHERE p.id = product_id AND p.status = 'active'
    )
  );

-- Admin toàn quyền (bao gồm cập nhật trạng thái, check-in/out nhanh)
CREATE POLICY "inventory_admin_all"
  ON public.inventory_items FOR ALL
  USING (public.is_any_admin())
  WITH CHECK (public.is_any_admin());

-- =============================================================================
-- Sơ đồ quan hệ (tham khảo):
--
--  products (1) ──── (N) product_images
--           (1) ──── (N) product_colors
--           (1) ──── (N) product_tags
--           (1) ──── (N) inventory_items
--
-- Flow AdminAddProduct:
--   INSERT products → INSERT product_images / product_colors / product_tags
--   → foreach (size, qty) → INSERT qty dòng vào inventory_items
--      với sku = sku_prefix + '-' + size + '-' + zero-padded-seq
--
-- Flow AdminInventory:
--   SELECT inventory_items
--     JOIN products ON products.id = inventory_items.product_id
--     LEFT JOIN product_images ON ... AND position = 0
--   WHERE sku ILIKE '%query%' OR products.name ILIKE '%query%'
--   [AND inventory_items.size = ?]
--   [AND products.color_key = ?]
-- =============================================================================
