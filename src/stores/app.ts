import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface QuickViewProductState {
  id: number
  name: string
  price: string
  sizes?: string[]
  image?: string
  images?: string[]
}

export const useAppStore = defineStore('app', () => {
  const sidebarOpen = ref(false)
  const isDarkMode = ref(false)
  const authOverlayOpen = ref(false)
  const authOverlayContext = ref<'checkout' | 'default'>('default')

  const quickViewOpen = ref(false)
  const quickViewProduct = ref<QuickViewProductState | null>(null)
  const quickViewClickEvent = ref<{ clientX: number; clientY: number } | null>(null)

  const toggleSidebar = () => {
    sidebarOpen.value = !sidebarOpen.value
  }

  const toggleDarkMode = () => {
    isDarkMode.value = !isDarkMode.value
  }

  const openAuthOverlay = (context: 'checkout' | 'default' = 'default') => {
    authOverlayContext.value = context
    authOverlayOpen.value = true
  }

  const closeAuthOverlay = () => {
    authOverlayOpen.value = false
  }

  const openQuickView = (
    product: QuickViewProductState,
    clickEvent?: { clientX: number; clientY: number }
  ) => {
    quickViewProduct.value = product
    quickViewClickEvent.value = clickEvent ?? null
    quickViewOpen.value = true
  }

  const closeQuickView = () => {
    quickViewOpen.value = false
    quickViewProduct.value = null
    quickViewClickEvent.value = null
  }

  return {
    sidebarOpen,
    isDarkMode,
    authOverlayOpen,
    authOverlayContext,
    quickViewOpen,
    quickViewProduct,
    quickViewClickEvent,
    toggleSidebar,
    toggleDarkMode,
    openAuthOverlay,
    closeAuthOverlay,
    openQuickView,
    closeQuickView,
  }
})
