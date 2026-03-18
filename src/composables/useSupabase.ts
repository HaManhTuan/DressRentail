import { supabase } from '@/lib/supabase'

/**
 * Composable trả về Supabase client (singleton).
 * Dùng trong component khi cần: const { supabase } = useSupabase()
 */
export function useSupabase() {
  return { supabase }
}
