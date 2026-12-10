/**
 * Усе, що варто змінити перед показом: назва, адреса, телефон,
 * зображення, категорії, ціни та тестовий інвентар.
 * Заявки, розрахунок наявності й верстка живуть в інших файлах.
 *
 * heroImage і image — шлях до локального файлу, наприклад "/images/redster.jpg"
 * (файл кладуть у public/images). Порожній рядок лишає графічну заглушку.
 * phone — порожній рядок ховає телефон унизу сторінки.
 *
 * seed.startOffset / seed.endOffset — включні календарні дні від дати
 * першого запуску в цьому браузері (сьогодні за Києвом).
 * 0 і 1 перекривають стандартні «сьогодні» й «завтра».
 * «Скинути демодані» будує ці приклади знову від сьогоднішньої дати.
 * Категорія з id "all" — це пункт «показати всі», не товар.
 */

export interface UnitConfig {
  unitId: string
  seed?: {
    startOffset: number
    endOffset: number
  }
}

export interface SkuConfig {
  skuId: string
  name: string
  category: string
  bootSizeEu: number
  composition: string
  pricePerDay: number
  image: string
  units: UnitConfig[]
}

export interface DemoConfig {
  rentalName: string
  title: string
  subtitle: string
  locationLine: string
  address: string
  phone: string
  contactPhone: string
  instagramUrl: string
  mapUrl: string
  openingHours: string
  heroImage: string
  heroImageMobile: string
  testGuest: {
    name: string
    phone: string
  }
  categories: { id: string; label: string }[]
  catalog: SkuConfig[]
}

export const demoConfig: DemoConfig = {
  rentalName: 'Прокат лиж у Татарові',
  title: 'Прокат лиж і сноубордів',
  subtitle: 'Оберіть дати й перевірте наявність спорядження',
  locationLine: 'Татарів · Незалежності, 764',
  address: 'Татарів, вул. Незалежності, 764',
  phone: '',
  contactPhone: '+380 67 591 88 86',
  instagramUrl: '',
  mapUrl: '',
  openingHours: '',
  heroImage: '/images/tatariv-sunrise-crossed-skis.webp',
  heroImageMobile: '/images/tatariv-sunrise-mobile.webp',
  testGuest: {
    name: 'Олена Коваленко',
    phone: '+380501112233',
  },
  categories: [
    { id: 'all', label: 'Усі' },
    { id: 'skis', label: 'Лижі' },
    { id: 'snowboard', label: 'Сноуборди' },
    { id: 'kids', label: 'Дитячі' },
  ],
  catalog: [
    {
      skuId: 'redster',
      name: 'Лижний комплект Redster',
      category: 'skis',
      bootSizeEu: 42,
      composition: 'Лижі, черевики EU 42, палиці',
      pricePerDay: 1250,
      image: '/images/alpine-red.webp',
      units: [
        { unitId: 'redster-1', seed: { startOffset: 0, endOffset: 1 } },
        { unitId: 'redster-2' },
        { unitId: 'redster-3' },
      ],
    },
    {
      skuId: 'burton',
      name: 'Сноуборд Burton Process',
      category: 'snowboard',
      bootSizeEu: 43,
      composition: 'Дошка, кріплення, черевики EU 43',
      pricePerDay: 1400,
      image: '/images/snowboard-navy.webp',
      units: [
        { unitId: 'burton-1', seed: { startOffset: 0, endOffset: 1 } },
        { unitId: 'burton-2' },
      ],
    },
    {
      skuId: 'head-kids',
      name: 'Дитячі лижі Head',
      category: 'kids',
      bootSizeEu: 28,
      composition: 'Лижі 110 см, черевики EU 28, палиці, шолом',
      pricePerDay: 690,
      image: '/images/kids-blue.webp',
      units: [
        { unitId: 'head-kids-1', seed: { startOffset: 0, endOffset: 1 } },
        { unitId: 'head-kids-2', seed: { startOffset: 0, endOffset: 1 } },
      ],
    },
    {
      skuId: 'salomon',
      name: 'Лижний комплект Salomon',
      category: 'skis',
      bootSizeEu: 40,
      composition: 'Лижі, черевики EU 40, палиці',
      pricePerDay: 1150,
      image: '/images/alpine-green.webp',
      units: [
        { unitId: 'salomon-1' },
        { unitId: 'salomon-2', seed: { startOffset: 7, endOffset: 9 } },
      ],
    },
    {
      skuId: 'nitro',
      name: 'Сноуборд Nitro Team',
      category: 'snowboard',
      bootSizeEu: 41,
      composition: 'Дошка, кріплення, черевики EU 41',
      pricePerDay: 1280,
      image: '/images/snowboard-light.webp',
      units: [{ unitId: 'nitro-1' }],
    },
    {
      skuId: 'kids-board',
      name: 'Дитячий сноуборд',
      category: 'kids',
      bootSizeEu: 32,
      composition: 'Дошка, кріплення, черевики EU 32, шолом',
      pricePerDay: 760,
      image: '/images/kids-red.webp',
      units: [
        { unitId: 'kids-board-1', seed: { startOffset: 0, endOffset: 1 } },
        { unitId: 'kids-board-2' },
      ],
    },
    {
      skuId: 'rossignol',
      name: 'Лижний комплект Rossignol',
      category: 'skis',
      bootSizeEu: 44,
      composition: 'Лижі, черевики EU 44, палиці',
      pricePerDay: 1320,
      image: '/images/rossignol-style.webp',
      units: [
        { unitId: 'rossignol-1', seed: { startOffset: 0, endOffset: 0 } },
        { unitId: 'rossignol-2' },
      ],
    },
    {
      skuId: 'experience',
      name: 'Лижі для початківців',
      category: 'skis',
      bootSizeEu: 38,
      composition: 'Лижі, черевики EU 38, палиці',
      pricePerDay: 890,
      image: '/images/beginner-skis.webp',
      units: [
        { unitId: 'experience-1', seed: { startOffset: 0, endOffset: 2 } },
      ],
    },
  ],
}

export function findSku(skuId: string): SkuConfig | undefined {
  return demoConfig.catalog.find((sku) => sku.skuId === skuId)
}

export function categoryLabel(categoryId: string): string {
  return demoConfig.categories.find((category) => category.id === categoryId)?.label ?? categoryId
}

export function mapLink(): string {
  const custom = demoConfig.mapUrl.trim()
  if (custom) return custom
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(demoConfig.address)}`
}
