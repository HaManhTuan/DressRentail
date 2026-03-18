-- =============================================================================
-- Admin Auth Schema — DressRental
-- Chạy toàn bộ script này trong Supabase SQL Editor (Dashboard → SQL Editor).
-- Project: DressRental (axszosvzxxuzciukyigq)
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. Enums
-- -----------------------------------------------------------------------------
CREATE TYPE public.admin_role AS ENUM ('owner', 'manager', 'staff');
CREATE TYPE public.admin_status AS ENUM ('active', 'disabled');

-- -----------------------------------------------------------------------------
-- 2. Bảng admin_profiles
-- -----------------------------------------------------------------------------
CREATE TABLE public.admin_profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL UNIQUE,
  full_name text,
  role public.admin_role NOT NULL DEFAULT 'staff',
  status public.admin_status NOT NULL DEFAULT 'active',
  last_login timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX admin_profiles_email_idx ON public.admin_profiles (email);

-- -----------------------------------------------------------------------------
-- 3. Trigger updated_at
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_admin_profiles_updated_at
  BEFORE UPDATE ON public.admin_profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 4. Hàm helper (SECURITY DEFINER = bypass RLS, tránh infinite recursion)
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.get_my_admin_role()
RETURNS public.admin_role
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.admin_profiles WHERE user_id = auth.uid();
$$;

CREATE OR REPLACE FUNCTION public.is_admin_owner_or_manager()
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_profiles
    WHERE user_id = auth.uid() AND role IN ('owner', 'manager')
  );
$$;

CREATE OR REPLACE FUNCTION public.is_admin_owner()
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_profiles
    WHERE user_id = auth.uid() AND role = 'owner'
  );
$$;

-- -----------------------------------------------------------------------------
-- 5. Bật RLS và tạo policies
-- -----------------------------------------------------------------------------
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;

-- SELECT: đọc được bản thân HOẶC (owner/manager đọc tất cả)
CREATE POLICY "admin_select_own"
  ON public.admin_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "admin_select_owner_manager"
  ON public.admin_profiles FOR SELECT
  USING (public.is_admin_owner_or_manager());

-- UPDATE: tự sửa bản thân HOẶC owner/manager sửa bất kỳ
CREATE POLICY "admin_update_own"
  ON public.admin_profiles FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "admin_update_owner_manager"
  ON public.admin_profiles FOR UPDATE
  USING (public.is_admin_owner_or_manager())
  WITH CHECK (true);

-- INSERT: chỉ owner/manager
CREATE POLICY "admin_insert_owner_manager"
  ON public.admin_profiles FOR INSERT
  WITH CHECK (public.is_admin_owner_or_manager());

-- DELETE: chỉ owner
CREATE POLICY "admin_delete_owner"
  ON public.admin_profiles FOR DELETE
  USING (public.is_admin_owner());

-- -----------------------------------------------------------------------------
-- 6. (Tùy chọn) Tạo admin đầu tiên
-- Tạo user trong Authentication (Dashboard → Authentication → Users) trước,
-- sau đó chạy (thay USER_ID và EMAIL bằng giá trị thật):
--
-- INSERT INTO public.admin_profiles (user_id, email, full_name, role, status)
-- VALUES (
--   'USER_UUID_TỪ_AUTH'::uuid,
--   'admin@example.com',
--   'Admin',
--   'owner',
--   'active'
-- );
-- -----------------------------------------------------------------------------
