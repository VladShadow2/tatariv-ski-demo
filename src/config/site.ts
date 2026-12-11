/**
 * Тексти, ціни, точки й контакти інформаційного сайту.
 * Порожнє поле не показується. pricePerDay: null або confirmed: false
 * означає «Уточнити ціну» — число не публікується як тариф.
 * locationId зв’язує рядок прайсу з точкою. Фільтр точок з’являється
 * лише коли є щонайменше дві локації з різними підтвердженими сумами.
 *
 * Старі демонстраційні суми (не показувати, доки власник не підтвердить):
 * лижі 890–1320, сноуборд 1280–1400, дитячі 690–760 грн/доба.
 * Конкретні моделі й розміри були прикладом інвентарю, не наявності.
 */

export interface PriceItem {
  id: string
  category: string
  name: string
  includes: string
  pricePerDay: number | null
  confirmed: boolean
  demo: boolean
  locationId: string
  image: string
}

export interface RentalLocation {
  id: string
  name: string
  address: string
  phone: string
  openingHours: string
  mapUrl: string
  mapEmbedUrl: string
  confirmed: boolean
}

export interface SiteConfig {
  rentalName: string
  title: string
  subtitle: string
  locationLine: string
  heroImage: string
  heroImageMobile: string
  about: string[]
  deposit: string
  issueRules: string
  insurance: string
  priceNote: string
  categories: { id: string; label: string; image: string }[]
  prices: PriceItem[]
  locations: RentalLocation[]
}

export const siteConfig: SiteConfig = {
  rentalName: 'Прокат лиж у Татарові',
  title: 'Прокат лиж і сноубордів у Татарові',
  subtitle: 'Подивіться умови й зателефонуйте, щоб уточнити ціну та наявність.',
  locationLine: 'Татарів · Незалежності, 764',
  heroImage: '/images/tatariv-sunrise-crossed-skis.webp',
  heroImageMobile: '/images/tatariv-sunrise-mobile.webp',
  about: [
    'Прокат зимового спорядження в Татарові: лижі, сноуборди й дитячі комплекти.',
    'Склад комплекту й суму за добу називає прокат. На сайті немає бронювання й обіцянки конкретного розміру.',
  ],
  deposit: '',
  issueRules: '',
  insurance: '',
  priceNote: 'Демонстраційні ціни. Актуальні тарифи уточнюйте в прокаті.',
  categories: [
    { id: 'skis', label: 'Лижі', image: '/images/alpine-red.webp' },
    { id: 'snowboard', label: 'Сноуборди', image: '/images/snowboard-navy.webp' },
    { id: 'kids', label: 'Дитячі', image: '/images/kids-blue.webp' },
  ],
  prices: [
    {
      id: 'ski-set',
      category: 'skis',
      name: 'Лижний комплект',
      includes: 'Лижі, черевики, палиці',
      pricePerDay: 600,
      confirmed: false,
      demo: true,
      locationId: 'nezalezhnosti',
      image: '/images/alpine-red.webp',
    },
    {
      id: 'snowboard-set',
      category: 'snowboard',
      name: 'Сноуборд',
      includes: 'Дошка, кріплення, черевики',
      pricePerDay: 650,
      confirmed: false,
      demo: true,
      locationId: 'nezalezhnosti',
      image: '/images/snowboard-navy.webp',
    },
    {
      id: 'kids-set',
      category: 'kids',
      name: 'Дитячий комплект',
      includes: 'Лижі або сноуборд, черевики, шолом',
      pricePerDay: 350,
      confirmed: false,
      demo: true,
      locationId: 'nezalezhnosti',
      image: '/images/kids-blue.webp',
    },
  ],
  locations: [
    {
      id: 'nezalezhnosti',
      name: 'Незалежності, 764',
      address: 'Татарів, вул. Незалежності, 764',
      phone: '+380 67 591 88 86',
      openingHours: '',
      mapUrl: 'https://www.google.com/maps/dir/?api=1&destination=Ski+rental+Tatariv&destination_place_id=ChIJ3SVveH4hN0cRooc-wr7mmYk',
      mapEmbedUrl: 'https://maps.google.com/maps?q=Ski+rental+Tatariv&hl=uk&z=16&output=embed',
      confirmed: true,
    },
  ],
}

export function telHref(phone: string): string {
  const compact = phone.replace(/[^\d+]/g, '')
  return compact ? `tel:${compact}` : ''
}

export function primaryPhone(): string {
  return siteConfig.locations.find((location) => location.phone.trim())?.phone.trim() ?? ''
}

export function confirmedPrice(item: PriceItem): number | null {
  if (!item.confirmed || item.pricePerDay == null) return null
  return item.pricePerDay
}

export function priceLabel(item: PriceItem): string {
  const amount = item.demo ? item.pricePerDay : confirmedPrice(item)
  if (amount == null) return 'Уточнити ціну'
  return `${new Intl.NumberFormat('uk-UA').format(amount)} грн / доба`
}

export function locationById(id: string): RentalLocation | undefined {
  return siteConfig.locations.find((location) => location.id === id)
}

function tariffSignature(locationId: string): string {
  return siteConfig.prices
    .filter((item) => item.locationId === locationId && confirmedPrice(item) != null)
    .map((item) => `${item.id}=${item.pricePerDay}`)
    .sort()
    .join('|')
}

export function showLocationFilter(): boolean {
  const signatures = siteConfig.locations
    .map((location) => tariffSignature(location.id))
    .filter((signature) => signature.length > 0)
  return signatures.length >= 2 && new Set(signatures).size >= 2
}

export function routeHref(location: RentalLocation): string {
  const custom = location.mapUrl.trim()
  if (custom) return custom
  if (!location.address.trim()) return telHref(location.phone)
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`
}

export function routeLabel(location: RentalLocation): string {
  if (location.confirmed && (location.mapUrl.trim() || location.address.trim())) return 'Прокласти маршрут'
  if (location.address.trim()) return 'Адреса на карті'
  return 'Уточнити маршрут'
}
