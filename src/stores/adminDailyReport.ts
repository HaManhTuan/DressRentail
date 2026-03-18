import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export interface DailyTransaction {
  id: string
  customerName: string
  orderCode: string
  amount: number
  method: 'Tiền mặt' | 'Chuyển khoản'
}

export interface TomorrowReturn {
  customerName: string
  phone: string
  dressName: string
  orderCode: string
}

export interface LaundryItem {
  sku: string
  dressName: string
  returnedAt: string
}

export interface TrialAppointment {
  time: string
  customerName: string
  phone: string
  note: string
}

export interface TopDress {
  name: string
  sku: string
  revenue: number
  image: string
}

const TODAY_KEY = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}đ`
}

export const useAdminDailyReportStore = defineStore('adminDailyReport', () => {
  const lockedDates = ref<Set<string>>(new Set())

  function loadLocked() {
    try {
      const raw = localStorage.getItem('admin-daily-report-locked')
      if (raw) lockedDates.value = new Set(JSON.parse(raw) as string[])
    } catch {
      lockedDates.value = new Set()
    }
  }

  function persistLocked() {
    localStorage.setItem('admin-daily-report-locked', JSON.stringify([...lockedDates.value]))
  }

  loadLocked()

  const isTodayLocked = computed(() => lockedDates.value.has(TODAY_KEY()))

  function lockToday() {
    lockedDates.value.add(TODAY_KEY())
    persistLocked()
  }

  /** Mock: giao dịch hôm nay */
  const transactions = ref<DailyTransaction[]>([
    { id: '1', customerName: 'Nguyễn Thu Lan', orderCode: 'BR-1024', amount: 3_500_000, method: 'Chuyển khoản' },
    { id: '2', customerName: 'Trần Minh Anh', orderCode: 'BR-1023', amount: 2_800_000, method: 'Tiền mặt' },
    { id: '3', customerName: 'Lê Bảo Châu', orderCode: 'WK-0891', amount: 1_200_000, method: 'Tiền mặt' },
    { id: '4', customerName: 'Phạm Ngọc Hà', orderCode: 'WK-0892', amount: 4_100_000, method: 'Chuyển khoản' },
    { id: '5', customerName: 'Walk-in khách', orderCode: 'WK-0893', amount: 900_000, method: 'Tiền mặt' },
  ])

  const totalCash = computed(() =>
    transactions.value.filter((t) => t.method === 'Tiền mặt').reduce((s, t) => s + t.amount, 0),
  )
  const totalTransfer = computed(() =>
    transactions.value.filter((t) => t.method === 'Chuyển khoản').reduce((s, t) => s + t.amount, 0),
  )
  const totalToday = computed(() => totalCash.value + totalTransfer.value)

  /** Tổng tiền đã giảm / bớt cho khách hôm nay */
  const discountToday = ref(450_000)

  /** Doanh thu 7 ngày (mock) */
  const revenue7Days = ref({
    labels: [] as string[],
    values: [] as number[],
  })

  function initRevenue7Days() {
    const labels: string[] = []
    const values: number[] = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      labels.push(`${d.getDate()}/${d.getMonth() + 1}`)
      values.push(8_000_000 + Math.round(Math.random() * 4_000_000))
    }
    revenue7Days.value = { labels, values }
  }
  initRevenue7Days()

  const topDressesMonth = ref<TopDress[]>([
    {
      name: 'Váy dạ hội pha lê',
      sku: 'EV-PL-001',
      revenue: 18_500_000,
      image: 'https://images.unsplash.com/photo-1544133782-15a116b45c25?auto=format&fit=crop&w=200&q=80',
    },
    {
      name: 'Đầm cocktail satin vai lệch',
      sku: 'CT-ST-009',
      revenue: 14_200_000,
      image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=200&q=80',
    },
    {
      name: 'Váy satin cổ V xẻ tà',
      sku: 'EV-ST-008',
      revenue: 11_800_000,
      image: 'https://images.unsplash.com/photo-1541930722-5d1b1c2ddfc0?auto=format&fit=crop&w=200&q=80',
    },
  ])

  /** % khách mới vs quay lại (tháng) */
  const customerNewPercent = ref(32)
  const customerReturningPercent = computed(() => 100 - customerNewPercent.value)

  const tomorrowReturns = ref<TomorrowReturn[]>([
    { customerName: 'Nguyễn Thu Lan', phone: '0901234567', dressName: 'Váy dạ hội pha lê', orderCode: 'BR-1024' },
    { customerName: 'Trần Minh Anh', phone: '0908765432', dressName: 'Đầm cocktail satin', orderCode: 'BR-1023' },
    { customerName: 'Hoàng Mai Chi', phone: '0912345678', dressName: 'Váy maxi hoa', orderCode: 'BR-1019' },
    { customerName: 'Đỗ Thu Hà', phone: '0933444555', dressName: 'Váy tiệc ánh kim', orderCode: 'BR-1015' },
    { customerName: 'Võ Lan Anh', phone: '0977888999', dressName: 'Đầm midi đen', orderCode: 'BR-1012' },
    { customerName: 'Bùi Khánh Ly', phone: '0966111222', dressName: 'Váy cưới nhẹ', orderCode: 'BR-1008' },
  ])

  const laundryCleaning = ref<LaundryItem[]>([
    { sku: 'EV-ST-008', dressName: 'Váy satin cổ V xẻ tà', returnedAt: 'Hôm nay 14:30' },
    { sku: 'CT-ST-009', dressName: 'Đầm cocktail satin', returnedAt: 'Hôm nay 11:15' },
    { sku: 'EV-PL-001', dressName: 'Váy dạ hội pha lê', returnedAt: 'Hôm nay 09:00' },
  ])

  const trialAppointments = ref<TrialAppointment[]>([
    { time: '10:00', customerName: 'Ngô Thảo', phone: '0909988777', note: 'Thử 2 mẫu dạ hội size M' },
    { time: '15:30', customerName: 'Lý Bích Ngọc', phone: '0911223344', note: 'Hẹn thử váy cưới' },
  ])

  return {
    transactions,
    totalCash,
    totalTransfer,
    totalToday,
    discountToday,
    revenue7Days,
    topDressesMonth,
    customerNewPercent,
    customerReturningPercent,
    tomorrowReturns,
    laundryCleaning,
    trialAppointments,
    isTodayLocked,
    lockToday,
    today: computed(() => TODAY_KEY()),
  }
})
