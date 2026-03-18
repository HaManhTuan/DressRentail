import { defineStore } from 'pinia'
import { ref } from 'vue'

/** Số đo 3 vòng (V1, V2, V3) */
export interface CustomerMeasurement {
  bust: number
  waist: number
  hip: number
}

/** Body specs đầy đủ cho chi tiết khách */
export interface BodySpecs {
  height?: number // cm
  weight?: number // kg
  bust: number
  waist: number
  hip: number
  shoulder?: number // cm
  legLength?: number // cm
  bodyNotes?: string // "Dáng đồng hồ cát", "Vai hơi ngang"...
}

export type CustomerRank = 'newbie' | 'silver' | 'gold'

/** Một lần thuê trong timeline */
export interface RentalHistoryItem {
  id: number
  date: string
  dressName: string
  sku: string
  total: string
}

export interface CustomerItem {
  id: number
  name: string
  phone: string
  /** YYYY-MM-DD, để tặng quà sinh nhật */
  dateOfBirth?: string
  facebook?: string
  zalo?: string
  /** Số lần đã thuê */
  rentals: number
  lastBooking: string
  /** Tổng chi tiêu (đã đóng cho shop) - format hiển thị */
  ltv: string
  /** Tổng chi tiêu số (để sort / giảm giá tay) */
  totalSpent: number
  measurements: CustomerMeasurement
  /** Chi tiết body specs (chi tiết khách) */
  bodySpecs?: BodySpecs
  /** Ghi chú sở thích: "Chị Lan thích váy xẻ tà, không thích vải ren" */
  feedback?: string
  /** Lịch sử thuê đồ */
  rentalHistory: RentalHistoryItem[]
}

const INITIAL: CustomerItem[] = [
  {
    id: 1,
    name: 'Nguyễn Thu Lan',
    phone: '0901234567',
    dateOfBirth: '1990-03-15',
    rentals: 12,
    lastBooking: 'Tuần trước',
    ltv: '32.500.000₫',
    totalSpent: 32_500_000,
    measurements: { bust: 84, waist: 64, hip: 90 },
    bodySpecs: {
      height: 162,
      weight: 52,
      bust: 84,
      waist: 64,
      hip: 90,
      shoulder: 38,
      legLength: 98,
      bodyNotes: 'Dáng đồng hồ cát, vai hơi ngang',
    },
    feedback: 'Chị Lan thích váy xẻ tà, không thích vải ren. Ưu tiên tone pastel.',
    rentalHistory: [
      { id: 1, date: '01/2026', dressName: 'Váy dạ hội pha lê', sku: 'EV-PL-001', total: '1.200.000₫' },
      { id: 2, date: '12/2025', dressName: 'Đầm cocktail satin', sku: 'CT-ST-009', total: '900.000₫' },
    ],
  },
  {
    id: 2,
    name: 'Trần Minh Anh',
    phone: '0908765432',
    dateOfBirth: '1995-08-22',
    rentals: 4,
    lastBooking: '2 tuần trước',
    ltv: '19.200.000₫',
    totalSpent: 19_200_000,
    measurements: { bust: 82, waist: 62, hip: 88 },
    bodySpecs: {
      height: 158,
      weight: 48,
      bust: 82,
      waist: 62,
      hip: 88,
      shoulder: 36,
      legLength: 92,
      bodyNotes: 'Dáng quả lê',
    },
    feedback: 'Thích váy dài, màu đậm.',
    rentalHistory: [
      { id: 3, date: '02/2026', dressName: 'Váy satin cổ V xẻ tà', sku: 'EV-ST-008', total: '1.000.000₫' },
    ],
  },
  {
    id: 3,
    name: 'Lê Bảo Châu',
    phone: '0987111222',
    dateOfBirth: '1992-11-08',
    rentals: 1,
    lastBooking: 'Tháng trước',
    ltv: '2.500.000₫',
    totalSpent: 2_500_000,
    measurements: { bust: 86, waist: 66, hip: 92 },
    rentalHistory: [],
  },
]

export function getCustomerRank(rentals: number): CustomerRank {
  if (rentals <= 1) return 'newbie'
  if (rentals <= 3) return 'silver'
  return 'gold'
}

export function getCustomerRankLabel(rentals: number): string {
  const r = getCustomerRank(rentals)
  if (r === 'newbie') return 'Newbie'
  if (r === 'silver') return 'Silver'
  return 'Gold'
}

/** Trả về tháng sinh (1-12) từ dateOfBirth YYYY-MM-DD */
export function getBirthMonth(dateOfBirth?: string): number | null {
  if (!dateOfBirth) return null
  const m = dateOfBirth.slice(5, 7)
  const month = parseInt(m, 10)
  return Number.isNaN(month) ? null : month
}

export function isBirthdayMonth(dateOfBirth?: string): boolean {
  const month = getBirthMonth(dateOfBirth)
  return month !== null && month === new Date().getMonth() + 1
}

export const useAdminCustomersStore = defineStore('adminCustomers', () => {
  const customers = ref<CustomerItem[]>([...INITIAL])

  function getById(id: number): CustomerItem | undefined {
    return customers.value.find((c) => c.id === id)
  }

  function addCustomer(
    c: Pick<CustomerItem, 'name' | 'phone' | 'measurements'> & Partial<Omit<CustomerItem, 'id' | 'name' | 'phone' | 'measurements'>>,
  ) {
    const maxId = Math.max(0, ...customers.value.map((x) => x.id))
    const newOne: CustomerItem = {
      rentals: 0,
      lastBooking: '—',
      ltv: '0₫',
      totalSpent: 0,
      rentalHistory: [],
      ...c,
      id: maxId + 1,
      name: c.name,
      phone: c.phone,
      measurements: { ...c.measurements },
    }
    customers.value.push(newOne)
    return newOne.id
  }

  function getByPhone(phone: string): CustomerItem | undefined {
    const normalized = phone.replace(/\D+/g, '')
    return customers.value.find((c) => c.phone.replace(/\D+/g, '') === normalized)
  }

  return {
    customers,
    getById,
    addCustomer,
    getByPhone,
  }
})
