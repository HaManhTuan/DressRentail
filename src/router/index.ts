import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { redirectIfAdminAuthed } from '@/router/guards/adminAuth'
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
import AdminLayout from '@/pages/admin/AdminLayout.vue'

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
    path: '/admin/login',
    name: 'admin-login',
    component: () => import('@/pages/admin/AdminLogin.vue'),
    meta: { title: 'Đăng nhập Admin' },
    beforeEnter: redirectIfAdminAuthed,
  },
  {
    path: '/admin',
    component: AdminLayout,
    meta: {
      title: 'Admin',
      layout: 'admin',
    },
    children: [
      {
        path: '',
        name: 'admin-dashboard',
        component: () => import('@/pages/admin/AdminDashboard.vue'),
        meta: { title: 'Admin Dashboard', layout: 'admin' },
      },
      {
        path: 'inventory',
        name: 'admin-inventory',
        component: () => import('@/pages/admin/AdminInventory.vue'),
        meta: { title: 'Quản lý kho', layout: 'admin' },
      },
      {
        path: 'products/add',
        name: 'admin-add-product',
        component: () => import('@/pages/admin/AdminAddProduct.vue'),
        meta: { title: 'Thêm sản phẩm mới', layout: 'admin' },
      },
      {
        path: 'bookings',
        name: 'admin-bookings',
        component: () => import('@/pages/admin/AdminBookings.vue'),
        meta: { title: 'Đơn thuê', layout: 'admin' },
      },
      {
        path: 'quick-booking',
        name: 'admin-quick-booking',
        component: () => import('@/pages/admin/AdminQuickBooking.vue'),
        meta: { title: 'Thuê nhanh tại quầy', layout: 'admin' },
      },
      {
        path: 'coupons',
        name: 'admin-coupons',
        component: () => import('@/pages/admin/AdminCoupons.vue'),
        meta: { title: 'Mã khuyến mãi', layout: 'admin' },
      },
      {
        path: 'coupons/add',
        name: 'admin-add-coupon',
        component: () => import('@/pages/admin/AdminAddCoupon.vue'),
        meta: { title: 'Tạo mã khuyến mãi', layout: 'admin' },
      },
      {
        path: 'customers',
        name: 'admin-customers',
        component: () => import('@/pages/admin/AdminCustomers.vue'),
        meta: { title: 'Khách hàng', layout: 'admin' },
      },
      {
        path: 'customers/:id',
        name: 'admin-customer-detail',
        component: () => import('@/pages/admin/AdminCustomerDetailPage.vue'),
        meta: { title: 'Chi tiết khách hàng', layout: 'admin' },
        props: true,
      },
      {
        path: 'customers/:id/history',
        name: 'admin-customer-history',
        redirect: (to) => ({
          name: 'admin-customer-detail',
          params: to.params,
          query: { tab: 'history' },
        }),
      },
      {
        path: 'reports',
        name: 'admin-reports',
        component: () => import('@/pages/admin/AdminAnalytics.vue'),
        meta: { title: 'Phân tích & Báo cáo', layout: 'admin' },
      },
      {
        path: 'daily-report',
        name: 'admin-daily-report',
        component: () => import('@/pages/admin/AdminDailyReport.vue'),
        meta: { title: 'Báo cáo ngày', layout: 'admin' },
      },
    ],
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
// vvyYEYbRVeyXSFzl
// https://axszosvzxxuzciukyigq.supabase.co
// sb_publishable_Z0xpjrjSDRg3himsDwoNTA_9BH7Cudd
// postgresql://postgres:[YOUR-PASSWORD]@db.axszosvzxxuzciukyigq.supabase.co:5432/postgres
