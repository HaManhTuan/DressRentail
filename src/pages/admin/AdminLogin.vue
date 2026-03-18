<template>
  <div
    class="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 font-admin-sans antialiased"
  >
    <div class="w-full max-w-md">
      <div
        class="rounded-2xl border border-champagne-dark/10 bg-white p-8 shadow-xl sm:p-10"
      >
        <h1 class="text-3xl font-bold text-slate-900">
          Chào Nàng 👋
        </h1>
        <p class="mt-2 text-lg text-slate-600">
          Đăng nhập để quản lý tiệm váy
        </p>

        <p
          v-if="errorMessage"
          class="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {{ errorMessage }}
        </p>

        <form class="mt-8 space-y-5" @submit.prevent="handleSubmit">
          <div>
            <label for="admin-login-email" class="mb-2 block text-sm font-semibold text-slate-800">
              Email
            </label>
            <input
              id="admin-login-email"
              v-model="email"
              type="email"
              autocomplete="email"
              required
              placeholder="admin@example.com"
              class="h-14 w-full rounded-2xl border border-champagne-dark/30 bg-cream/50 px-4 text-lg text-slate-800 placeholder-slate-500 transition-colors focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
            >
          </div>
          <div>
            <label for="admin-login-password" class="mb-2 block text-sm font-semibold text-slate-800">
              Mật khẩu
            </label>
            <input
              id="admin-login-password"
              v-model="password"
              type="password"
              autocomplete="current-password"
              required
              placeholder="••••••••"
              class="h-14 w-full rounded-2xl border border-champagne-dark/30 bg-cream/50 px-4 text-lg text-slate-800 placeholder-slate-500 transition-colors focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
            >
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="flex h-14 w-full cursor-pointer items-center justify-center rounded-2xl bg-charcoal px-4 text-lg font-bold text-white shadow-md transition-colors duration-200 hover:bg-charcoal-light focus:outline-none focus:ring-2 focus:ring-charcoal focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {{ loading ? 'Đang đăng nhập...' : 'Đăng nhập' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { supabase } from '@/lib/supabase'

const router = useRouter()
const { signInWithPassword, signOut } = useAuth()

const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')

const VALID_ADMIN_ROLES = ['owner', 'manager', 'staff'] as const

async function handleSubmit() {
  errorMessage.value = ''
  loading.value = true
  try {
    const { data, error } = await signInWithPassword(email.value, password.value)
    if (error) {
      errorMessage.value = error.message === 'Invalid login credentials'
        ? 'Email hoặc mật khẩu không đúng.'
        : error.message
      return
    }
    if (!data.user?.id) {
      errorMessage.value = 'Đăng nhập thất bại.'
      return
    }

    const { data: profile, error: profileError } = await supabase
      .from('admin_profiles')
      .select('role, status')
      .eq('user_id', data.user.id)
      .single()

    if (profileError || !profile) {
      await signOut()
      errorMessage.value = 'Tài khoản không có quyền truy cập admin.'
      return
    }

    if (profile.status !== 'active') {
      await signOut()
      errorMessage.value = 'Tài khoản admin đã bị vô hiệu hóa.'
      return
    }

    if (!VALID_ADMIN_ROLES.includes(profile.role)) {
      await signOut()
      errorMessage.value = 'Tài khoản không có quyền truy cập admin.'
      return
    }

    await supabase
      .from('admin_profiles')
      .update({ last_login: new Date().toISOString() })
      .eq('user_id', data.user.id)

    router.push({ name: 'admin-dashboard' })
  } finally {
    loading.value = false
  }
}
</script>
