<template>
  <nav
    class="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
    :class="[
      isScrolled
        ? 'backdrop-blur-md bg-champagne/70 shadow-luxury py-2'
        : 'backdrop-blur-sm bg-champagne-light/50 py-4',
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between">
        <!-- Left Menu (hidden on mobile, tránh tràn width) -->
        <div class="hidden md:flex items-center gap-6 lg:gap-8 flex-1">
          <nav-menu-item
            v-for="item in leftMenuItems"
            :key="item.id"
            :label="item.label"
            :href="item.href"
          />
        </div>

        <!-- Center Logo -->
        <div class="flex justify-center flex-1 mx-4">
          <div
            class="cursor-pointer text-center transition-colors duration-200 hover:opacity-90 focus-within:opacity-90"
            @click="navigateTo('/')"
          >
            <h1 class="font-display text-2xl sm:text-3xl font-bold text-charcoal">
              <span class="text-rose-gold">Elegance</span> Rentals
            </h1>
            <p class="text-xs font-body text-taupe uppercase tracking-widest">Luxury Fashion</p>
          </div>
        </div>

        <!-- Right Icons -->
        <div class="relative flex items-center justify-end gap-6 flex-1">
          <!-- Search Icon -->
          <button
            type="button"
            class="group relative cursor-pointer p-2 text-charcoal transition-colors duration-200 hover:text-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/40 focus:ring-offset-2 focus:ring-offset-transparent rounded-lg"
            @click="toggleSearch"
            aria-label="Search"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <span
              class="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-gold scale-x-0 origin-center transition-transform duration-300 group-hover:scale-x-100"
            />
          </button>

          <!-- User Icon (hover: xoay nhẹ, dropdown menu) -->
          <button
            type="button"
            class="group relative cursor-pointer p-2 text-charcoal transition-colors duration-200 hover:text-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/40 focus:ring-offset-2 rounded-lg"
            @click="toggleUserMenu"
            aria-label="User account"
          >
            <svg
              class="w-6 h-6 transition-transform duration-200 ease-out group-hover:rotate-12"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <span
              class="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-gold scale-x-0 origin-center transition-transform duration-300 group-hover:scale-x-100"
            />
          </button>

          <!-- User dropdown -->
          <div
            v-if="userMenuOpen"
            class="absolute right-0 top-12 w-48 rounded-2xl border border-champagne-dark/30 bg-white/95 shadow-lg transition-all duration-300"
          >
            <button
              type="button"
              class="flex w-full cursor-pointer items-center justify-between px-4 py-2 text-sm text-charcoal hover:bg-champagne/40 transition-colors duration-200"
              @click="goToWardrobe"
            >
              <span>Tủ đồ của tôi</span>
            </button>
            <button
              v-if="!userStore.isAuthenticated"
              type="button"
              class="flex w-full cursor-pointer items-center justify-between px-4 py-2 text-sm text-charcoal hover:bg-champagne/40 transition-colors duration-200"
              @click="openAuth"
            >
              <span>Đăng nhập / Đăng ký</span>
            </button>
            <button
              v-else
              type="button"
              class="flex w-full cursor-pointer items-center justify-between px-4 py-2 text-sm text-taupe hover:bg-champagne/40 transition-colors duration-200"
              @click="logout"
            >
              <span>Đăng xuất</span>
            </button>
          </div>

          <!-- Cart Icon with Badge -->
          <button
            type="button"
            class="group relative cursor-pointer p-2 text-charcoal transition-colors duration-200 hover:text-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/40 focus:ring-offset-2 rounded-lg"
            @click="toggleCart"
            aria-label="Shopping cart"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <!-- Badge -->
            <span
              v-if="cartCount > 0"
              class="absolute -top-1 -right-1 bg-rose-gold text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
            >
              {{ cartCount }}
            </span>
            <span
              class="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-gold scale-x-0 origin-center transition-transform duration-300 group-hover:scale-x-100"
            />
          </button>

          <!-- Mobile Menu Toggle -->
          <button
            type="button"
            class="md:hidden cursor-pointer p-2 text-charcoal transition-colors duration-200 hover:text-rose-gold focus:outline-none focus:ring-2 focus:ring-rose-gold/40 rounded-lg"
            @click="toggleMobileMenu"
            aria-label="Toggle mobile menu"
          >
            <svg
              class="w-6 h-6 transition-transform duration-300"
              :class="{ 'rotate-90': mobileMenuOpen }"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Search Bar (Hidden by default) -->
      <Transition name="search-bar">
        <div
          v-if="searchOpen"
          class="mt-4 pt-4 border-t border-champagne-dark/20 flex gap-2 animate-fade-in-down"
        >
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            class="flex-1 px-4 py-2 rounded-2xl bg-white/80 border border-champagne-dark/20 placeholder-taupe focus:outline-none focus:ring-2 focus:ring-rose-gold focus:bg-white transition-all"
            @keyup.enter="handleSearch"
          />
          <button
            type="button"
            class="cursor-pointer px-6 py-2 rounded-2xl bg-rose-gold text-white font-semibold transition-colors duration-200 hover:shadow-luxury focus:outline-none focus:ring-2 focus:ring-rose-gold focus:ring-offset-2"
            @click="handleSearch"
          >
            Search
          </button>
        </div>
      </Transition>
    </div>
  </nav>

  <!-- Mobile menu: full-screen layer (minimal, 4 mục — magazine serif) -->
  <Teleport to="body">
    <Transition name="mobile-menu-overlay">
      <div
        v-if="mobileMenuOpen"
        class="fixed inset-0 z-[38] md:hidden bg-[#F9F9F9]/95 backdrop-blur-[2px]"
        aria-hidden="false"
      >
        <nav class="flex h-full flex-col justify-start px-8 pb-24 pt-28" aria-label="Menu chính">
          <ul class="flex w-full max-w-md flex-col items-start space-y-8 text-left mt-5">
            <li v-for="item in mobileMainMenuItems" :key="item.id" class="w-full">
              <button
                type="button"
                class="mobile-nav-item group relative w-full cursor-pointer text-left font-display text-2xl font-medium tracking-tight text-charcoal transition-colors duration-200 active:text-rose-gold focus:outline-none focus-visible:text-rose-gold focus-visible:ring-2 focus-visible:ring-rose-gold/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F9F9]/95"
                :class="{ 'text-rose-gold': mobilePressedId === item.id }"
                @click="onMobileMenuNavigate(item)"
              >
                <span class="relative inline-block pb-1">
                  {{ item.label }}
                  <span
                    class="pointer-events-none absolute bottom-0 left-0 h-px max-w-full origin-left bg-rose-gold transition-[width,opacity] duration-300 ease-out"
                    :class="mobilePressedId === item.id ? 'w-full opacity-100' : 'w-0 opacity-0'"
                  />
                </span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </Transition>
  </Teleport>

  <!-- Spacer to account for fixed navbar -->
  <div class="transition-all duration-300" :class="isScrolled ? 'h-14' : 'h-20'" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useUserStore } from '@/stores/user'
import NavMenuItem from './NavMenuItem.vue'

const router = useRouter()
const appStore = useAppStore()
const userStore = useUserStore()

// State
const isScrolled = ref(false)
const mobileMenuOpen = ref(false)
const searchOpen = ref(false)
const searchQuery = ref('')
const cartCount = ref(3) // Example cart count
const userMenuOpen = ref(false)
const mobilePressedId = ref<number | null>(null)

/** Chỉ 4 mục cho mobile — tối giản, editorial */
const mobileMainMenuItems = [
  { id: 1, label: 'Sản phẩm', href: '/products' },
  { id: 2, label: 'Lookbook', href: '/lookbook' },
  { id: 3, label: 'Bộ sưu tập', href: '/collections' },
  { id: 4, label: 'Giá thuê', href: '/pricing' },
] as const

// Menu items (desktop)
const leftMenuItems = [
  {
    id: 1,
    label: 'Sản phẩm',
    href: '/products',
  },
  {
    id: 2,
    label: 'Lookbook',
    href: '/lookbook',
  },
  {
    id: 3,
    label: 'Bộ sưu tập',
    href: '/collections',
  },
  {
    id: 4,
    label: 'Giá thuê',
    href: '/pricing',
  },
]

// Scroll detection
const handleScroll = () => {
  // eslint-disable-next-line no-undef
  isScrolled.value = window.scrollY > 10
}

const navigateTo = (path: string) => {
  router.push(path)
  mobileMenuOpen.value = false
}

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
  if (!mobileMenuOpen.value) mobilePressedId.value = null
}

const MOBILE_NAV_DELAY_MS = 320

function onMobileMenuNavigate(item: (typeof mobileMainMenuItems)[number]) {
  mobilePressedId.value = item.id
  mobileMenuOpen.value = false
  // eslint-disable-next-line no-undef
  window.setTimeout(() => {
    router.push(item.href)
    mobilePressedId.value = null
  }, MOBILE_NAV_DELAY_MS)
}

watch(mobileMenuOpen, (open) => {
  if (typeof document === 'undefined') return
  // eslint-disable-next-line no-undef
  document.body.style.overflow = open ? 'hidden' : ''
})

const toggleSearch = () => {
  searchOpen.value = !searchOpen.value
  if (searchOpen.value) {
    // eslint-disable-next-line no-undef
    setTimeout(() => {
      // eslint-disable-next-line no-undef
      const input = document.querySelector('input[placeholder="Tìm kiếm sản phẩm..."]')
      // eslint-disable-next-line no-undef
      if (input) (input as HTMLInputElement).focus()
    }, 50)
  }
}

const toggleUserMenu = () => {
  userMenuOpen.value = !userMenuOpen.value
}

const goToWardrobe = () => {
  router.push('/account')
  userMenuOpen.value = false
}

const openAuth = () => {
  appStore.openAuthOverlay('default')
  userMenuOpen.value = false
}

const logout = () => {
  userStore.logout()
  userMenuOpen.value = false
}

const toggleCart = () => {
  router.push('/cart')
}

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push(`/search?q=${encodeURIComponent(searchQuery.value)}`)
    searchOpen.value = false
    searchQuery.value = ''
  }
}

onMounted(() => {
  // eslint-disable-next-line no-undef
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  // eslint-disable-next-line no-undef
  window.removeEventListener('scroll', handleScroll)
  // eslint-disable-next-line no-undef
  document.body.style.overflow = ''
})
</script>

<style scoped>
/* Mobile full-screen menu: mờ nền + trượt nhẹ */
.mobile-menu-overlay-enter-active,
.mobile-menu-overlay-leave-active {
  transition:
    opacity 0.3s ease,
    backdrop-filter 0.3s ease;
}

.mobile-menu-overlay-enter-active nav ul > li,
.mobile-menu-overlay-leave-active nav ul > li {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.mobile-menu-overlay-enter-from,
.mobile-menu-overlay-leave-to {
  opacity: 0;
}

.mobile-menu-overlay-enter-from nav ul > li,
.mobile-menu-overlay-leave-to nav ul > li {
  opacity: 0;
  transform: translateY(6px);
}

@media (prefers-reduced-motion: reduce) {
  .mobile-menu-overlay-enter-active,
  .mobile-menu-overlay-leave-active,
  .mobile-menu-overlay-enter-active nav ul > li,
  .mobile-menu-overlay-leave-active nav ul > li {
    transition-duration: 0.01ms;
  }
}

/* Transition for search bar */
.search-bar-enter-active,
.search-bar-leave-active {
  transition: all 0.3s ease;
}

.search-bar-enter-from,
.search-bar-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Glassmorphism effect - enhanced backdrop */
nav {
  border-bottom: 1px solid rgba(245, 230, 211, 0.2);
}

/* Smooth transitions for navbar state changes */
:deep(.nav-menu-item-link::after) {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  right: 50%;
  height: 2px;
  background-color: var(--color-rose-gold);
  transition:
    left 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94),
    right 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

:deep(.nav-menu-item-link:hover::after) {
  left: 0;
  right: 0;
}
</style>
