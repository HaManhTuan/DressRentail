<template>
  <div class="min-h-screen bg-cream flex flex-col">
    <!-- Luxury Navbar with Glassmorphism -->
    <Navbar />

    <!-- Main content with router -->
    <main class="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
      <RouterView v-slot="{ Component }">
        <Transition mode="out-in" appear>
          <component :is="Component" :key="$route.fullPath" />
        </Transition>
      </RouterView>
    </main>

    <!-- Footer -->
    <Footer />

    <!-- Auth overlay: Đăng nhập / Đăng ký (dùng chung) -->
    <AuthOverlay
      v-model="appStore.authOverlayOpen"
      :context="appStore.authOverlayContext"
      @success="appStore.closeAuthOverlay()"
    />

    <!-- Quick View Modal (global, điều khiển qua Pinia) -->
    <QuickViewModal
      :model-value="appStore.quickViewOpen"
      :product="appStore.quickViewProduct"
      :click-event="appStore.quickViewClickEvent"
      @update:model-value="appStore.quickViewOpen = $event"
      @close="appStore.closeQuickView()"
      @view-detail="onQuickViewDetail"
      @add-to-bag="appStore.closeQuickView()"
    />

    <!-- Custom fashion cursor -->
    <CustomCursor />
  </div>
</template>

<script setup lang="ts">
import { RouterView, useRouter } from 'vue-router'
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
import AuthOverlay from '@/components/AuthOverlay.vue'
import QuickViewModal from '@/components/QuickViewModal.vue'
import CustomCursor from '@/components/CustomCursor.vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router = useRouter()

function onQuickViewDetail(product: { id: number }) {
  appStore.closeQuickView()
  router.push({ name: 'productDetail', params: { id: String(product.id) } })
}
</script>

