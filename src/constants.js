// Mock data shared across multiple components

export const productTabs = ['Tất cả', 'Váy dạ hội', 'Áo dài', 'Công sở']

export const products = [
  {
    id: 1,
    name: 'Váy dạ hội pha lê',
    category: 'Váy dạ hội',
    price: '850.000đ',
    pricePerDay: 850000,
    deposit: 1200000,
    sizes: ['S', 'M', 'L'],
    image:
      'https://images.unsplash.com/photo-1542068829-1115f7259450?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1542068829-1115f7259450?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520975917088-55fb57b6f826?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520975890023-b152d4bfc6c7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1532990703739-8b4b4dcd0da2?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'Váy dạ hội pha lê đính kết tinh xảo, thiết kế ôm sát eo và xòe nhẹ, phù hợp cho dạ tiệc và sự kiện sang trọng.',
    details: {
      material: 'Lụa cao cấp pha lê kết hợp taffeta, nhẹ nhàng và tôn dáng.',
      measurements:
        'Ngực 86cm, Eo 64cm, Hông 94cm. Chiều dài váy 145cm. Có thể điều chỉnh dây vai.',
      care: 'Giặt khô chuyên nghiệp. Tránh phơi trực tiếp dưới ánh nắng gắt. Bảo quản bằng túi vải.'
    },
    bookedDates: ['2026-04-08', '2026-04-09', '2026-04-17', '2026-04-18', '2026-05-02'],
  },
  {
    id: 2,
    name: 'Áo dài thêu tay',
    category: 'Áo dài',
    price: '650.000đ',
    pricePerDay: 650000,
    deposit: 800000,
    sizes: ['S', 'M'],
    image:
      'https://images.unsplash.com/photo-1520975814787-5e56e67f6590?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1520975814787-5e56e67f6590?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520976073565-b7b3b3ef428d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520976281430-8f43c6d3a37e?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'Áo dài truyền thống thêu tay tỉ mỉ, form ôm nhẹ tôn dáng, phù hợp lễ hội và sự kiện trang trọng.',
    details: {
      material: 'Lụa tơ tằm kết hợp ren cao cấp.',
      measurements: 'Ngực 84-88cm, Eo 62-66cm. Chiều dài 150cm.',
      care: 'Giặt tay bằng nước lạnh, không vắt, phơi nơi râm mát.',
    },
    bookedDates: ['2026-04-12', '2026-04-13'],
  },
  // ... (giữ nguyên các item khác nếu cần)
]

export const rentalProcessSteps = [
  {
    key: 'choose',
    title: 'Chọn đồ ưng ý',
    description: 'Duyệt bộ sưu tập curated chọn lọc và chọn mẫu phù hợp với phong cách của bạn.',
    icon: 'ShoppingBag',
    bgClass: 'bg-blush/20',
  },
  {
    key: 'deliver',
    title: 'Nhận hàng tận nơi',
    description: 'Giao nhanh trong ngày, đóng gói tinh tế và bảo vệ vải mềm.',
    icon: 'Package',
    bgClass: 'bg-sage-light/20',
  },
  {
    key: 'return',
    title: 'Trả đồ sau tiệc',
    description: 'Dễ dàng trả hàng với bao bì tái sử dụng và thu gom linh hoạt.',
    icon: 'RefreshCcw',
    bgClass: 'bg-blush-deep/10',
  },
]

export const footerLinks = {
  quick: [
    { label: 'Sản phẩm', to: '/products' },
    { label: 'Bộ sưu tập', to: '/collections' },
    { label: 'Giá thuê', to: '/pricing' },
    { label: 'Design System', to: '/design-system' },
  ],
  policy: [
    { label: 'Chính sách thuê', to: '/policy/rental' },
    { label: 'Chính sách bảo mật', to: '/policy/privacy' },
    { label: 'Điều khoản dịch vụ', to: '/policy/terms' },
    { label: 'Hỏi đáp', to: '/faq' },
  ],
}
