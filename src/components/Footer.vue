<template>
  <footer class="bg-charcoal text-champagne" v-scroll-reveal>
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-4">
        <!-- About -->
        <div>
          <h3 class="text-xl font-display font-bold text-rose-gold">Elegance Rentals</h3>
          <p class="mt-4 max-w-sm text-sm leading-relaxed text-cream/90">
            Cho thuê trang phục cao cấp, giao tận nơi và trả dễ dàng. Mang đến trải nghiệm thời trang sang trọng cùng dịch vụ tận tâm.
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-lg font-semibold font-display">Link nhanh</h4>
          <ul class="mt-4 space-y-2 text-sm text-cream/90">
            <li v-for="link in footerLinks.quick" :key="link.to">
              <RouterLink
                :to="link.to"
                class="transition-colors duration-300 hover:text-rose-gold"
              >
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Policy -->
        <div>
          <h4 class="text-lg font-semibold font-display">Chính sách thuê</h4>
          <ul class="mt-4 space-y-2 text-sm text-cream/90">
            <li v-for="link in footerLinks.policy" :key="link.to">
              <RouterLink
                :to="link.to"
                class="transition-colors duration-300 hover:text-rose-gold"
              >
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div>
          <h4 class="text-lg font-semibold font-display">Nhận ưu đãi</h4>
          <p class="mt-4 text-sm leading-relaxed text-cream/90">
            Đăng ký để nhận ưu đãi mới nhất và bộ sưu tập giới hạn.
          </p>
          <form class="mt-6 flex flex-col gap-4" @submit.prevent="submit" autocomplete="off">
            <div class="relative">
              <input
                v-model="email"
                type="email"
                placeholder="Email của bạn"
                class="w-full border-b border-cream/40 bg-transparent py-2 pr-24 text-sm text-cream placeholder:text-cream/50 focus:outline-none focus:border-rose-gold"
              />
              <button
                type="submit"
                class="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-rose-gold px-5 py-2 text-sm font-semibold text-charcoal shadow-sm transition hover:bg-rose-gold-dark"
              >
                Gửi
              </button>
            </div>
            <p v-if="success" class="text-sm text-success">Cảm ơn bạn! Chúng tôi sẽ gửi ưu đãi sớm.</p>
          </form>
        </div>
      </div>

      <div class="mt-14 border-t border-cream/20 pt-8 text-sm text-cream/70">
        <p>© 2026 Elegance Rentals. Luxury Fashion Rental Platform</p>
        <p class="mt-2">Vue 3 · Tailwind · TypeScript · Pinia</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
/* eslint-disable no-undef */
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { footerLinks } from '@/constants'

const email = ref('')
const success = ref(false)

const submit = () => {
  if (!email.value) return
  success.value = true
  setTimeout(() => (success.value = false), 3000)
  email.value = ''
}
</script>
