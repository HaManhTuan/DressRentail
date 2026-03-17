<template>
  <Teleport to="body">
    <Transition name="auth-overlay">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-modal flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-overlay-title"
        @click.self="close"
      >
        <!-- Backdrop: Clean & Soft blur -->
        <div
          class="absolute inset-0 bg-charcoal/25 backdrop-blur-sm transition-opacity duration-300"
          aria-hidden="true"
        />

        <!-- Form panel: white porcelain -->
        <div
          ref="panelRef"
          class="auth-panel relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-xl"
          @click.stop
        >
          <!-- Close -->
          <button
            type="button"
            class="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-taupe transition-colors duration-200 hover:bg-champagne-dark/20 hover:text-charcoal focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
            aria-label="Đóng"
            @click="close"
          >
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Tabs: Đăng nhập | Đăng ký -->
          <div class="flex border-b border-champagne-dark/20">
            <button
              type="button"
              class="flex-1 cursor-pointer py-4 text-center font-body text-sm font-semibold uppercase tracking-wider transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-rose-gold/40 focus:ring-inset"
              :class="mode === 'login' ? 'border-b-2 border-rose-gold text-rose-gold' : 'text-taupe hover:text-charcoal'"
              @click="mode = 'login'"
            >
              Đăng nhập
            </button>
            <button
              type="button"
              class="flex-1 cursor-pointer py-4 text-center font-body text-sm font-semibold uppercase tracking-wider transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-rose-gold/40 focus:ring-inset"
              :class="mode === 'register' ? 'border-b-2 border-rose-gold text-rose-gold' : 'text-taupe hover:text-charcoal'"
              @click="mode = 'register'"
            >
              Đăng ký
            </button>
          </div>

          <!-- Discount message (when context is checkout) -->
          <div
            v-if="context === 'checkout'"
            class="mx-6 mt-4 rounded-xl bg-rose-gold/10 px-4 py-3 text-center text-sm text-charcoal"
          >
            Đăng nhập để nhận ưu đãi giảm 10% cho lần thuê đầu tiên.
          </div>

          <!-- Forms container: slide horizontal -->
          <div class="relative overflow-hidden">
            <div
              class="flex transition-transform duration-300 ease-out"
              :style="{ transform: `translateX(${mode === 'login' ? 0 : -100}%)` }"
            >
              <!-- Login form -->
              <form
                class="w-full shrink-0 px-8 py-6"
                @submit.prevent="handleLogin"
              >
                <h2 id="auth-overlay-title" class="sr-only">Đăng nhập</h2>
                <div class="space-y-5">
                  <AuthFloatingField
                    v-model="login.email"
                    label="Email"
                    type="email"
                    autocomplete="email"
                    required
                  />
                  <AuthFloatingField
                    v-model="login.password"
                    label="Mật khẩu"
                    type="password"
                    autocomplete="current-password"
                    required
                  />
                </div>
                <button
                  type="submit"
                  class="mt-6 w-full cursor-pointer rounded-2xl bg-rose-gold py-3 font-semibold text-white transition-colors duration-200 hover:bg-rose-gold-dark focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
                  :disabled="isSubmitting"
                >
                  {{ isSubmitting ? 'Đang xử lý...' : 'Đăng nhập' }}
                </button>
              </form>

              <!-- Register form -->
              <form
                class="w-full shrink-0 px-8 py-6"
                @submit.prevent="handleRegister"
              >
                <h2 class="sr-only">Đăng ký</h2>
                <div class="space-y-5">
                  <AuthFloatingField
                    v-model="register.name"
                    label="Họ và tên"
                    type="text"
                    autocomplete="name"
                    required
                  />
                  <AuthFloatingField
                    v-model="register.email"
                    label="Email"
                    type="email"
                    autocomplete="email"
                    required
                  />
                  <AuthFloatingField
                    v-model="register.password"
                    label="Mật khẩu"
                    type="password"
                    autocomplete="new-password"
                    required
                  />
                </div>
                <button
                  type="submit"
                  class="mt-6 w-full cursor-pointer rounded-2xl bg-rose-gold py-3 font-semibold text-white transition-colors duration-200 hover:bg-rose-gold-dark focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
                  :disabled="isSubmitting"
                >
                  {{ isSubmitting ? 'Đang xử lý...' : 'Đăng ký' }}
                </button>
              </form>
            </div>
          </div>

          <!-- Social login -->
          <div class="border-t border-champagne-dark/20 px-8 py-5">
            <p class="mb-3 text-center text-xs font-medium uppercase tracking-wider text-taupe">
              Hoặc đăng nhập nhanh
            </p>
            <div class="flex gap-3">
              <button
                type="button"
                class="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-champagne-dark/30 bg-white py-3 font-body text-sm font-medium text-charcoal transition-colors duration-200 hover:border-rose-gold/40 hover:bg-cream/50 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                @click="socialLogin('google')"
              >
                <svg class="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Google
              </button>
              <button
                type="button"
                class="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-champagne-dark/30 bg-white py-3 font-body text-sm font-medium text-charcoal transition-colors duration-200 hover:border-rose-gold/40 hover:bg-cream/50 focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
                @click="socialLogin('facebook')"
              >
                <svg class="h-5 w-5" fill="#1877F2" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                  />
                </svg>
                Facebook
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useUserStore } from '@/stores/user'
import AuthFloatingField from './AuthFloatingField.vue'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    context?: 'checkout' | 'default'
  }>(),
  { context: 'default' }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  close: []
  success: []
}>()

const panelRef = ref<HTMLElement | null>(null)
const mode = ref<'login' | 'register'>('login')
const isSubmitting = ref(false)

const login = ref({ email: '', password: '' })
const register = ref({ name: '', email: '', password: '' })

const userStore = useUserStore()

function close() {
  emit('update:modelValue', false)
  emit('close')
}

function handleLogin() {
  isSubmitting.value = true
  // Mock: set user and close
  setTimeout(() => {
    userStore.setUser({
      id: '1',
      name: login.value.email.split('@')[0],
      email: login.value.email,
    })
    isSubmitting.value = false
    emit('success')
    close()
  }, 600)
}

function handleRegister() {
  isSubmitting.value = true
  setTimeout(() => {
    userStore.setUser({
      id: '1',
      name: register.value.name,
      email: register.value.email,
    })
    isSubmitting.value = false
    emit('success')
    close()
  }, 600)
}

function socialLogin(provider: 'google' | 'facebook') {
  // Mock: same as login
  userStore.setUser({
    id: '1',
    name: provider === 'google' ? 'Google User' : 'Facebook User',
    email: `${provider}@example.com`,
  })
  emit('success')
  close()
}

function onKeydown(e: KeyboardEvent) {
  if (props.modelValue && e.key === 'Escape') close()
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))

watch(() => props.modelValue, (open) => {
  if (!open) {
    mode.value = 'login'
    login.value = { email: '', password: '' }
    register.value = { name: '', email: '', password: '' }
  }
})
</script>

<style scoped>
.auth-overlay-enter-active,
.auth-overlay-leave-active {
  transition: opacity 0.25s ease;
}
.auth-overlay-enter-from,
.auth-overlay-leave-to {
  opacity: 0;
}
.auth-overlay-enter-to,
.auth-overlay-leave-from {
  opacity: 1;
}
</style>
