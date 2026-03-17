<template>
  <div class="min-h-screen bg-cream py-12">
    <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
      <header class="mb-10 space-y-2">
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-taupe">
          Liên hệ
        </p>
        <h1 class="font-display text-3xl font-bold text-charcoal">
          Kết nối với stylist của bạn
        </h1>
        <p class="max-w-xl text-sm text-taupe">
          Điền form bên dưới hoặc sử dụng nút chat nhanh ở góc để được tư vấn về size, lịch thuê và bộ sưu tập phù hợp.
        </p>
      </header>

      <!-- Contact form -->
      <section class="rounded-3xl bg-white p-8 shadow-md">
        <form class="space-y-6" @submit.prevent="handleSubmit">
          <div class="space-y-2">
            <label class="text-sm font-semibold text-charcoal">Tên của bạn</label>
            <input
              v-model="form.name"
              type="text"
              required
              class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-4 py-3 text-sm text-charcoal focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
              placeholder="VD: Nguyễn Thu Lan"
            />
          </div>

          <div class="space-y-2">
            <label class="text-sm font-semibold text-charcoal">Số điện thoại</label>
            <input
              v-model="form.phone"
              type="tel"
              required
              class="w-full rounded-2xl border border-champagne-dark/40 bg-cream px-4 py-3 text-sm text-charcoal focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
              placeholder="VD: 09xx xxx xxx"
            />
          </div>

          <div class="space-y-2">
            <label class="text-sm font-semibold text-charcoal">Nội dung cần tư vấn</label>
            <textarea
              v-model="form.message"
              rows="4"
              required
              class="w-full resize-none rounded-2xl border border-champagne-dark/40 bg-cream px-4 py-3 text-sm text-charcoal focus:border-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/30"
              placeholder="VD: Mình cao 1m60, nặng 50kg, muốn thuê váy dạ hội cho tiệc cưới tối..."
            />
          </div>

          <button
            type="submit"
            class="mt-2 inline-flex items-center rounded-2xl bg-rose-gold px-6 py-3 text-sm font-semibold text-cream shadow-luxury transition-all duration-300 hover:bg-rose-gold-dark hover:shadow-luxury-hover focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
          >
            Gửi yêu cầu tư vấn
          </button>

          <p v-if="success" class="text-sm text-sage mt-2">
            Cảm ơn nàng! Stylist sẽ liên hệ lại trong thời gian sớm nhất qua số điện thoại bạn cung cấp.
          </p>
        </form>
      </section>
    </div>

    <!-- Floating chat button -->
    <button
      type="button"
      class="fixed bottom-6 right-6 z-50 flex h-12 items-center gap-2 rounded-full bg-rose-gold px-4 text-sm font-semibold text-cream shadow-luxury transition-all duration-300 hover:bg-rose-gold-dark hover:shadow-luxury-hover focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
      @click="toggleChat"
    >
      <span
        class="flex h-8 w-8 items-center justify-center rounded-full bg-cream/10 text-cream border border-cream/40"
      >
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M8 10h8M8 14h5m-9 4l2.5-2.5M5 6h14a2 2 0 012 2v6a2 2 0 01-2 2H9l-4 4V8a2 2 0 012-2z"
          />
        </svg>
      </span>
      <span class="hidden sm:inline">Chat với stylist</span>
    </button>

    <!-- Chat popup -->
    <Transition name="chat-popup">
      <div
        v-if="chatOpen"
        class="fixed bottom-24 right-6 z-50 w-72 rounded-3xl border border-champagne-dark/40 bg-white shadow-xl transition-all duration-300"
      >
        <div class="flex items-start justify-between px-4 py-3 border-b border-champagne-dark/20">
          <div>
            <p class="text-sm font-semibold text-charcoal">Stylist trực tuyến</p>
            <p class="text-[11px] text-taupe">Phản hồi trong vài phút</p>
          </div>
          <button
            type="button"
            class="rounded-full p-1 text-taupe hover:text-charcoal focus:outline-none"
            @click="chatOpen = false"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div class="px-4 py-3 space-y-3 text-sm">
          <div class="rounded-2xl bg-champagne/60 px-3 py-2 text-charcoal">
            Nàng cần tư vấn về size hay lịch thuê? Stylist của chúng mình đang sẵn sàng!
          </div>
          <textarea
            v-model="chatMessage"
            rows="2"
            class="w-full resize-none rounded-2xl border border-champagne-dark/30 bg-cream px-3 py-2 text-xs text-charcoal focus:border-rose-gold focus:outline-none focus:ring-1 focus:ring-rose-gold/30"
            placeholder="Viết tin nhắn cho stylist..."
          />
          <button
            type="button"
            class="w-full rounded-2xl border border-rose-gold px-4 py-2 text-xs font-semibold text-rose-gold transition-all duration-300 hover:bg-rose-gold hover:text-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
            @click="sendChat"
          >
            Gửi tin nhắn
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive({
  name: '',
  phone: '',
  message: '',
})

const success = ref(false)
const chatOpen = ref(false)
const chatMessage = ref('')

function handleSubmit() {
  // TODO: kết nối API / email service
  success.value = true
}

function toggleChat() {
  chatOpen.value = !chatOpen.value
}

function sendChat() {
  if (!chatMessage.value.trim()) return
  // TODO: tích hợp real chat; tạm thời reset input
  chatMessage.value = ''
  chatOpen.value = false
}
</script>

<style scoped>
.chat-popup-enter-active,
.chat-popup-leave-active {
  transition: all 0.3s ease;
}
.chat-popup-enter-from,
.chat-popup-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.98);
}
.chat-popup-enter-to,
.chat-popup-leave-from {
  opacity: 1;
  transform: translateY(0) scale(1);
}
</style>

