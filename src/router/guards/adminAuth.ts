import { supabase } from '@/lib/supabase'

const VALID_ADMIN_ROLES = ['owner', 'manager', 'staff'] as const

/**
 * Nếu đã đăng nhập và có quyền admin hợp lệ thì không cho vào trang /admin/login.
 * Dùng như beforeEnter cho route admin-login.
 */
export async function redirectIfAdminAuthed() {
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session?.user?.id) return

  const { data: profile } = await supabase
    .from('admin_profiles')
    .select('role, status')
    .eq('user_id', session.user.id)
    .single()

  const isAdmin =
    profile &&
    profile.status === 'active' &&
    VALID_ADMIN_ROLES.includes(profile.role)

  if (isAdmin) {
    return { name: 'admin-dashboard' }
  }
}

