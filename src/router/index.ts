import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import Home from '@/pages/Home.vue'
import About from '@/pages/About.vue'
import Animations from '@/pages/Animations.vue'
import DesignSystem from '@/pages/DesignSystem.vue'
import Products from '@/pages/Products.vue'
import Collections from '@/pages/Collections.vue'
import Pricing from '@/pages/Pricing.vue'
import Search from '@/pages/Search.vue'
import Cart from '@/pages/Cart.vue'
import Account from '@/pages/Account.vue'
import Lookbook from '@/pages/Lookbook.vue'
import Contact from '@/pages/Contact.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: Home,
    meta: {
      title: 'Home',
      description: 'Welcome to Elegance Rentals',
    },
  },
  {
    path: '/about',
    name: 'about',
    component: About,
    meta: {
      title: 'About',
      description: 'About our luxury fashion rental service',
    },
  },
  {
    path: '/animations',
    name: 'animations',
    component: Animations,
    meta: {
      title: 'Animations',
      description: 'Animation showcase and examples',
    },
  },
  {
    path: '/design-system',
    name: 'design-system',
    component: DesignSystem,
    meta: {
      title: 'Design System',
      description: 'Luxury fashion rental design tokens and brand identity',
    },
  },
  {
    path: '/products',
    name: 'products',
    component: Products,
    meta: {
      title: 'Products',
      description: 'Browse our luxury fashion rental collection',
    },
  },
  {
    path: '/product/:id',
    name: 'productDetail',
    component: () => import('@/pages/ProductDetail.vue'),
    meta: {
      title: 'Product details',
      description: 'Product detail page for renting luxury fashion',
    },
    props: true,
  },
  {
    path: '/collections',
    name: 'collections',
    component: Collections,
    meta: {
      title: 'Collections',
      description: 'Our curated fashion collections',
    },
  },
  {
    path: '/pricing',
    name: 'pricing',
    component: Pricing,
    meta: {
      title: 'Pricing',
      description: 'Flexible rental pricing options',
    },
  },
  {
    path: '/contact',
    name: 'contact',
    component: Contact,
    meta: {
      title: 'Liên hệ',
      description: 'Liên hệ stylist để được tư vấn thuê váy',
    },
  },
  {
    path: '/lookbook',
    name: 'lookbook',
    component: Lookbook,
    meta: {
      title: 'Lookbook',
      description: 'Customer outfits and styling inspiration',
    },
  },
  {
    path: '/search',
    name: 'search',
    component: Search,
    meta: {
      title: 'Search Results',
      description: 'Search results for luxury fashion rentals',
    },
  },
  {
    path: '/cart',
    name: 'cart',
    component: Cart,
    meta: {
      title: 'Shopping Cart',
      description: 'Your shopping cart',
    },
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: () => import('@/pages/Checkout.vue'),
    meta: {
      title: 'Checkout',
      description: 'Complete your rental order with secure payment',
    },
  },
  {
    path: '/account',
    name: 'account',
    component: Account,
    meta: {
      title: 'My Account',
      description: 'Manage your account and rentals',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/pages/NotFound.vue'),
    meta: {
      title: '404 - Not Found',
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

// Update page title on route change
router.beforeEach((to, _from, next) => {
  const title = to.meta.title as string | undefined
  if (title) {
    document.title = `${title} | Vue 3 App`
  }
  next()
})

export default router
