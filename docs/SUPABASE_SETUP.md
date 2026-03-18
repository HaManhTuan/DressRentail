# Supabase — DressRentail

Project Supabase: **DressRental**  
Project ID: `axszosvzxxuzciukyigq`

## 1. Biến môi trường

Copy `.env.example` → `.env` và điền key:

```bash
cp .env.example .env
```

Lấy **URL** và **anon key** tại:  
[https://supabase.com/dashboard/project/axszosvzxxuzciukyigq/settings/api](https://supabase.com/dashboard/project/axszosvzxxuzciukyigq/settings/api)

- `VITE_SUPABASE_URL`: Project URL  
- `VITE_SUPABASE_ANON_KEY`: anon public key (dùng cho client, không commit key thật vào git)

## 2. Cấu trúc code

| Path | Mục đích |
|------|----------|
| `src/lib/supabase/client.ts` | Singleton Supabase client (typed với `Database`) |
| `src/lib/supabase/index.ts` | Barrel export client + types |
| `src/types/database.types.ts` | TypeScript types từ schema (regenerate khi đổi DB) |
| `src/composables/useSupabase.ts` | Composable lấy `supabase` trong component |
| `src/composables/useAuth.ts` | Composable auth: user, session, signIn, signOut |

## 3. Dùng trong app

**Client (đọc/ghi, auth):**

```ts
import { supabase } from '@/lib/supabase'

const { data } = await supabase.from('ten_bang').select('*')
```

**Trong component (composable):**

```ts
import { useSupabase } from '@/composables/useSupabase'
import { useAuth } from '@/composables/useAuth'

const { supabase } = useSupabase()
const { user, session, signInWithPassword, signOut, isAuthenticated } = useAuth()
```

## 4. Admin auth schema (đã áp dụng)

Toàn bộ SQL cho bảng admin và RLS nằm trong **`supabase/migrations/001_admin_auth_schema.sql`**. Nội dung:

- **Enums:** `admin_role` (owner, manager, staff), `admin_status` (active, disabled).
- **Bảng:** `public.admin_profiles` (user_id, email, full_name, role, status, last_login, created_at, updated_at), FK tới `auth.users`.
- **Hàm SECURITY DEFINER:** `get_my_admin_role()`, `is_admin_owner_or_manager()`, `is_admin_owner()` — dùng trong RLS để tránh infinite recursion.
- **RLS:** đọc/sửa bản thân; owner/manager đọc-sửa-thêm; chỉ owner được xóa.

Bạn có thể mở file đó, copy toàn bộ và chạy trong SQL Editor nếu cần áp dụng lại (ví dụ project khác).

## 5. Regenerate types khi đổi schema

Sau khi tạo/sửa bảng trên Supabase:

1. Dùng Supabase MCP: `generate_typescript_types` với `project_id: axszosvzxxuzciukyigq`.
2. Ghi đè nội dung vào `src/types/database.types.ts` (hoặc script `npm run supabase:types` nếu có).

## 6. Migrations (tạo/sửa bảng)

- **Cách làm:** Mình sẽ đưa **câu lệnh SQL** để bạn tự copy và chạy trên Supabase (Dashboard → SQL Editor), không tự chạy migration qua MCP.
- Script mẫu đã áp dụng cho admin auth: `supabase/migrations/001_admin_auth_schema.sql`. Có thể dùng làm tham chiếu hoặc chạy lại trên project khác.

## 7. Quy ước

- **DDL (tạo/sửa bảng):** chạy SQL trong SQL Editor hoặc file trong `supabase/migrations/`.
- **Client:** chỉ dùng một instance từ `@/lib/supabase` (singleton).
- **Keys:** không commit `.env`; chỉ dùng anon key ở client, key service_role chỉ dùng server-side.
