import { ref, onMounted, onUnmounted } from 'vue'
import type { User, Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'

/**
 * Composable quản lý auth Supabase: user, session, signIn, signOut, onAuthStateChange.
 * Dùng trong layout/App để đồng bộ session và trong page cần auth.
 */
export function useAuth() {
  const user = ref<User | null>(null)
  const session = ref<Session | null>(null)
  const loading = ref(true)

  const setSession = (s: Session | null) => {
    session.value = s
    user.value = s?.user ?? null
  }

  onMounted(() => {
    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s)
      loading.value = false
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s)
    })

    onUnmounted(() => subscription.unsubscribe())
  })

  const signInWithPassword = (email: string, password: string) =>
    supabase.auth.signInWithPassword({ email, password })

  const signUp = (email: string, password: string, options?: { data?: Record<string, unknown> }) =>
    supabase.auth.signUp({ email, password, options })

  const signOut = () => supabase.auth.signOut()

  return {
    user,
    session,
    loading,
    signInWithPassword,
    signUp,
    signOut,
    isAuthenticated: () => !!user.value,
  }
}
