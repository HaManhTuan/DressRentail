import { defineStore } from 'pinia'
import { ref } from 'vue'

export type BookingStatus =
  | 'pending'
  | 'upcoming'
  | 'rented'
  | 'overdue'
  | 'completed'

export interface BookingItem {
  id: number
  code: string
  status: BookingStatus
  source: 'online' | 'walk-in'
  customer: string
  phone: string
  dress: string
  sku: string
  size: string
  image: string
  pickupDate: string
  returnDate: string
  days: number
  total: string
  deposit: string
  depositCollected: boolean
  overdueDays?: number
  note: string
}

const INITIAL_BOOKINGS: BookingItem[] = [
  {
    id: 1,
    code: 'BR-1024',
    source: 'online',
    status: 'pending',
    customer: 'Nguyễn Thu Lan',
    phone: '0901 234 567',
    dress: 'Váy dạ hội pha lê',
    sku: 'EV-PL-001',
    size: 'S',
    image:
      'https://images.unsplash.com/photo-1542060748-10c28b62716f?auto=format&fit=crop&w=400&q=80',
    pickupDate: '10/04/2026',
    returnDate: '14/04/2026',
    days: 4,
    total: '3.500.000₫',
    deposit: '1.000.000₫',
    depositCollected: true,
    note: 'Khách chọn pickup tại showroom · 10:00',
  },
  {
    id: 2,
    code: 'BR-1023',
    source: 'online',
    status: 'rented',
    customer: 'Trần Minh Anh',
    phone: '0908 765 432',
    dress: 'Đầm cocktail satin',
    sku: 'CT-ST-009',
    size: 'M',
    image:
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=400&q=80',
    pickupDate: '09/04/2026',
    returnDate: '12/04/2026',
    days: 3,
    total: '2.800.000₫',
    deposit: '800.000₫',
    depositCollected: true,
    note: 'Đã giao qua shipper · 09:30',
  },
  {
    id: 3,
    code: 'BR-1022',
    source: 'online',
    status: 'overdue',
    customer: 'Lê Bảo Châu',
    phone: '0987 111 222',
    dress: 'Váy satin cổ V',
    sku: 'EV-ST-008',
    size: 'L',
    image:
      'https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=400&q=80',
    pickupDate: '03/04/2026',
    returnDate: '06/04/2026',
    days: 3,
    total: '3.000.000₫',
    deposit: '900.000₫',
    depositCollected: true,
    overdueDays: 2,
    note: 'Đã gọi nhắc lịch 1 lần',
  },
]

export const useAdminBookingsStore = defineStore('adminBookings', () => {
  const bookings = ref<BookingItem[]>([])

  function initIfEmpty() {
    if (bookings.value.length === 0) {
      bookings.value = [...INITIAL_BOOKINGS]
    }
  }

  function addWalkInOrder(params: {
    customer: string
    phone: string
    items: Array<{ name: string; sku: string; size: string; image: string; price: number; deposit: number }>
    returnDateYyyyMmDd: string
    discount: number
  }) {
    const today = new Date()
    const pickupStr = formatDdMmYyyy(today)
    const [y, m, d] = params.returnDateYyyyMmDd.split('-').map(Number)
    const returnDate = new Date(y, m - 1, d)
    const returnStr = formatDdMmYyyy(returnDate)
    const days = Math.max(1, Math.ceil((returnDate.getTime() - today.getTime()) / (24 * 60 * 60 * 1000)))
    const nextId = Math.max(0, ...bookings.value.map((b) => b.id)) + 1

    params.items.forEach((item, index) => {
      const totalFormatted = item.price.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })
      const depositFormatted = item.deposit.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })
      const code = `BR-${String(nextId + index).padStart(4, '0')}`
      bookings.value.push({
        id: nextId + index,
        code,
        status: 'rented',
        source: 'walk-in',
        customer: params.customer,
        phone: params.phone,
        dress: item.name,
        sku: item.sku,
        size: item.size,
        image: item.image,
        pickupDate: pickupStr,
        returnDate: returnStr,
        days,
        total: totalFormatted,
        deposit: depositFormatted,
        depositCollected: true,
        note: 'Thuê nhanh tại quầy · Đã bàn giao và kiểm tra tình trạng.',
      })
    })
  }

  function updateBooking(id: number, patch: Partial<BookingItem>) {
    const i = bookings.value.findIndex((b) => b.id === id)
    if (i !== -1) {
      bookings.value[i] = { ...bookings.value[i], ...patch }
    }
  }

  return {
    bookings,
    initIfEmpty,
    addWalkInOrder,
    updateBooking,
  }
})

function formatDdMmYyyy(date: Date): string {
  const d = String(date.getDate()).padStart(2, '0')
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const y = date.getFullYear()
  return `${d}/${m}/${y}`
}
