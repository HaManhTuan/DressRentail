<template>
  <div class="min-h-screen flex flex-col" :class="isAdminLayout ? 'bg-[#F5F5F7]' : 'bg-cream'">
    <!-- User layout: Navbar + main container + footer -->
    <template v-if="!isAdminLayout">
      <Navbar />

      <main class="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <RouterView v-slot="{ Component }">
          <Transition mode="out-in" appear>
            <component :is="Component" :key="$route.fullPath" />
          </Transition>
        </RouterView>
      </main>

      <Footer />
    </template>

    <!-- Admin layout: full-bleed, không Navbar/Footer user -->
    <template v-else>
      <RouterView />
    </template>

    <!-- Global overlays vẫn dùng chung cho toàn app (user-facing) -->
    <AuthOverlay
      v-if="!isAdminLayout"
      v-model="appStore.authOverlayOpen"
      :context="appStore.authOverlayContext"
      @success="appStore.closeAuthOverlay()"
    />

    <QuickViewModal
      v-if="!isAdminLayout"
      :model-value="appStore.quickViewOpen"
      :product="appStore.quickViewProduct"
      :click-event="appStore.quickViewClickEvent"
      @update:model-value="appStore.quickViewOpen = $event"
      @close="appStore.closeQuickView()"
      @view-detail="onQuickViewDetail"
      @add-to-bag="appStore.closeQuickView()"
    />

    <CustomCursor v-if="!isAdminLayout" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
import AuthOverlay from '@/components/AuthOverlay.vue'
import QuickViewModal from '@/components/QuickViewModal.vue'
import CustomCursor from '@/components/CustomCursor.vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const router = useRouter()
const route = useRoute()

const isAdminLayout = computed(() => route.meta.layout === 'admin')

function onQuickViewDetail(product: { id: number }) {
  appStore.closeQuickView()
  router.push({ name: 'productDetail', params: { id: String(product.id) } })
}
</script>
