<template>
  <div class="admin-typography min-h-screen bg-[#F5F5F7] font-admin-sans antialiased leading-relaxed text-slate-800">
    <!-- Sidebar (fixed) -->
    <aside
      class="fixed inset-y-0 left-0 z-40 hidden h-screen w-64 bg-[#1A1A1A] text-cream md:flex md:flex-col"
    >
      <div class="flex h-16 items-center border-b border-white/10 px-6">
        <span class="font-display text-lg font-semibold tracking-[0.18em] uppercase"> Admin </span>
      </div>
      <nav class="flex-1 px-4 py-6 space-y-1 text-sm">
        <button
          v-for="item in sidebarItems"
          :key="item.key"
          type="button"
          class="group flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-colors duration-200 cursor-pointer"
          :class="
            isActive(item)
              ? 'bg-white/10 text-cream'
              : 'text-cream/70 hover:bg-white/8 hover:text-cream'
          "
          @click="goTo(item)"
        >
          <span class="flex items-center gap-2">
            <span
              class="inline-block h-1.5 w-1.5 rounded-full"
              :class="isActive(item) ? 'bg-rose-gold' : 'bg-cream/40'"
            />
            <span>{{ item.label }}</span>
          </span>
          <span
            class="h-px w-6 origin-right bg-rose-gold/70 transition-transform duration-300"
            :class="isActive(item) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'"
          />
        </button>
      </nav>
    </aside>

    <!-- Main admin column -->
    <div class="md:ml-64 flex min-h-screen flex-col">
      <!-- Sticky Header -->
      <header
        class="sticky top-0 z-30 flex items-center justify-between border-b border-champagne-dark/20 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-md"
      >
        <div class="space-y-1">
          <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-600">Admin</p>
          <h1 class="font-display text-xl font-semibold text-slate-800">
            {{ currentTitle }}
          </h1>
        </div>

        <div class="flex items-center gap-4">
          <!-- Global search -->
          <div
            class="relative hidden items-center rounded-full border border-champagne-dark/40 bg-cream px-3 py-1.5 text-xs text-slate-800 sm:flex"
          >
            <svg
              class="mr-2 h-4 w-4 text-slate-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              v-model="search"
              type="search"
              placeholder="Tìm nhanh đơn, khách, mã đơn..."
              class="w-48 bg-transparent text-xs outline-none placeholder-slate-500"
            />
          </div>

          <!-- Notification center -->
          <div class="relative">
            <button
              type="button"
              class="relative rounded-full p-2 text-slate-600 transition-colors duration-200 hover:bg-cream focus:outline-none focus:ring-2 focus:ring-rose-gold/40"
              @click="toggleNotifications"
              aria-label="Thông báo"
            >
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.6"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              <span
                v-if="unreadCount > 0"
                class="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-red-500"
              />
            </button>
            <div
              v-if="notificationsOpen"
              class="absolute right-0 mt-2 w-64 rounded-2xl border border-champagne-dark/30 bg-white/95 p-3 text-xs shadow-lg"
            >
              <p class="mb-2 text-[11px] font-semibold text-slate-800">
                Thông báo gần đây
              </p>
              <ul class="space-y-2">
                <li
                  v-for="noti in notifications"
                  :key="noti.id"
                  class="rounded-xl bg-cream px-2 py-1.5 text-[11px] text-slate-800"
                >
                  <p class="font-medium">
                    {{ noti.title }}
                  </p>
                  <p class="text-[10px] text-slate-600">
                    {{ noti.time }}
                  </p>
                </li>
              </ul>
            </div>
          </div>

          <!-- Admin profile -->
          <div class="flex items-center gap-3 rounded-full bg-cream px-3 py-1.5 shadow-sm">
            <div
              class="flex h-7 w-7 items-center justify-center rounded-full bg-rose-gold text-[11px] font-semibold text-cream"
            >
              AD
            </div>
            <div class="hidden text-xs sm:block">
              <p class="font-semibold text-slate-800">Admin</p>
              <p class="text-[11px] text-slate-600">Quản trị hệ thống</p>
            </div>
          </div>
        </div>
      </header>

      <!-- Content with custom scrollbar + page transition -->
      <main class="admin-scrollbar flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <RouterView v-slot="{ Component }">
          <transition name="fade-slide" mode="out-in">
            <component :is="Component" :key="route.fullPath" />
          </transition>
        </RouterView>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()

type AdminKey =
  | 'dashboard'
  | 'inventory'
  | 'quick-booking'
  | 'bookings'
  | 'coupons'
  | 'customers'
  | 'reports'
  | 'daily-report'

const sidebarItems: { key: AdminKey; label: string; path: string }[] = [
  { key: 'dashboard', label: 'Dashboard', path: '/admin' },
  { key: 'inventory', label: 'Quản lý kho', path: '/admin/inventory' },
  { key: 'quick-booking', label: 'Thuê nhanh tại quầy', path: '/admin/quick-booking' },
  { key: 'bookings', label: 'Đơn thuê', path: '/admin/bookings' },
  { key: 'coupons', label: 'Mã khuyến mãi', path: '/admin/coupons' },
  { key: 'customers', label: 'Khách hàng', path: '/admin/customers' },
  { key: 'daily-report', label: 'Báo cáo ngày', path: '/admin/daily-report' },
  { key: 'reports', label: 'Phân tích', path: '/admin/reports' },
]

const search = ref('')
const notificationsOpen = ref(false)
const notifications = ref([
  { id: 1, title: 'Có 2 đơn hàng mới chờ duyệt', time: '3 phút trước' },
  { id: 2, title: 'Váy EV-ST-008 quá hạn trả 1 ngày', time: '30 phút trước' },
  { id: 3, title: 'Váy EV-SQ-012 vừa sửa xong, sẵn sàng cho thuê', time: 'Hôm nay · 09:10' },
])

const unreadCount = computed(() => notifications.value.length)

const currentTitle = computed(() => {
  const sorted = [...sidebarItems].sort((a, b) => b.path.length - a.path.length)
  const match = sorted.find((item) =>
    item.path === '/admin'
      ? route.path === '/admin' || route.path === '/admin/'
      : route.path.startsWith(item.path),
  )
  return match ? match.label : 'Dashboard'
})

function isActive(item: { path: string }) {
  return route.path === item.path || (item.path === '/admin' && route.path === '/admin/')
}

function goTo(item: { path: string }) {
  router.push(item.path)
}

function toggleNotifications() {
  notificationsOpen.value = !notificationsOpen.value
}
</script>

<style scoped>
/* Admin typography: Be Vietnam Pro, 15px/16px base, relaxed line-height */
.admin-typography {
  font-family: 'Be Vietnam Pro', Inter, system-ui, sans-serif;
}
.admin-typography .text-sm {
  font-size: 15px;
  line-height: 1.625;
}
.admin-typography .text-base {
  font-size: 16px;
  line-height: 1.625;
}

.admin-scrollbar {
  overflow-y: auto;
}

.admin-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.admin-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.admin-scrollbar::-webkit-scrollbar-thumb {
  background-color: rgba(148, 148, 148, 0.45);
  border-radius: 9999px;
}

/* Firefox */
.admin-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: rgba(148, 148, 148, 0.6) transparent;
}

/* Page transition: fade + slide */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition:
    opacity 0.3s ease-out,
    transform 0.3s ease-out;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.fade-slide-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .fade-slide-enter-active,
  .fade-slide-leave-active {
    transition-duration: 0.01ms;
    transform: none !important;
  }
}
</style>
