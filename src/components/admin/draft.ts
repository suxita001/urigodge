import { hasHours } from '@/lib/hours'
import { DEFAULT_BOOKING_PREFS } from '@/lib/types'
import type { BookingPrefs, CategoryId, CuisineId, Localized, NeighborhoodId, OpeningHours, PriceLevel, StoredMenuCategory, StoredOffer, StoredRestaurant } from '@/lib/types'

/** What the editor works on: every field present, numbers the inputs can show. */
export type Draft = {
  slug: string
  name: Localized
  shortDescription: Localized
  description: Localized
  category: CategoryId
  cuisine: CuisineId[]
  neighborhood: NeighborhoodId | ''
  priceLevel: PriceLevel
  avgFrom: string
  avgTo: string
  address: Localized
  phone: string
  website: string
  instagram: string
  facebook: string
  mapsUrl: string
  lat: string
  lng: string
  openingHours: OpeningHours
  coverImage: string
  images: string[]
  menu: StoredMenuCategory[]
  offers: StoredOffer[]
  features: string[]
  status: 'published' | 'draft'
  featured: boolean
  bookingEnabled: boolean
  prefs: BookingPrefs
}

const L = (l?: Partial<Localized> | string): Localized => (typeof l === 'string' ? { ka: l, en: '' } : { ka: l?.ka ?? '', en: l?.en ?? '' })

export function toDraft(id: string, d: Partial<StoredRestaurant> = {}): Draft {
  const main = d.branches?.find((b) => b.isMain) ?? d.branches?.[0]
  return {
    slug: d.slug || id,
    name: L(d.name),
    shortDescription: L(d.shortDescription),
    description: L(d.description),
    category: d.category ?? 'restaurant',
    cuisine: d.cuisine ?? [],
    neighborhood: d.neighborhood ?? '',
    priceLevel: d.priceLevel ?? 2,
    avgFrom: d.avgCheck?.[0] ? String(d.avgCheck[0]) : '',
    avgTo: d.avgCheck?.[1] ? String(d.avgCheck[1]) : '',
    address: L(d.address ?? main?.address),
    phone: d.phone ?? main?.phone ?? '',
    website: d.website ?? '',
    instagram: d.socialLinks?.instagram ?? '',
    facebook: d.socialLinks?.facebook ?? '',
    mapsUrl: d.mapsUrl ?? main?.mapsUrl ?? '',
    lat: d.coordinates?.lat ? String(d.coordinates.lat) : '',
    lng: d.coordinates?.lng ? String(d.coordinates.lng) : '',
    openingHours: (hasHours(d.openingHours) ? d.openingHours : main?.openingHours) ?? {},
    coverImage: d.coverImage ?? '',
    images: (d.images ?? []).filter(Boolean),
    menu: (d.menu ?? []).map((c) => ({ ...c, name: L(c.name), items: (c.items ?? []).map((i) => ({ ...i, name: L(i.name), description: L(i.description), price: Number(i.price) || 0 })) })),
    offers: (d.offers ?? []).map((o) => ({ ...o, title: L(o.title), text: L(o.text) })),
    features: d.features ?? [],
    status: d.status ?? 'draft',
    featured: Boolean(d.home?.featured),
    bookingEnabled: Boolean(d.booking?.enabled),
    prefs: { ...DEFAULT_BOOKING_PREFS, ...(d.bookingPrefs ?? {}) },
  }
}

const num = (s: string) => {
  const n = Number.parseFloat(s.replace(',', '.'))
  return Number.isFinite(n) ? n : undefined
}

/** The fields to write. Managers never send the fields only admins may change. */
export function toPatch(d: Draft, existing: Partial<StoredRestaurant> | null, isAdmin: boolean): Partial<StoredRestaurant> {
  const lat = num(d.lat)
  const lng = num(d.lng)
  const from = num(d.avgFrom)
  const to = num(d.avgTo)
  const menu = d.menu
    .map((c) => ({ ...c, name: { ...c.name, ka: c.name.ka.trim() }, items: c.items.filter((i) => i.name.ka.trim() || i.name.en.trim()).map((i) => ({ ...i, name: { ...i.name, ka: i.name.ka.trim() } })) }))
    .filter((c) => c.name.ka || c.items.length)
  const patch: Partial<StoredRestaurant> = {
    name: { ka: d.name.ka.trim(), en: d.name.en.trim() },
    shortDescription: { ka: d.shortDescription.ka.trim(), en: d.shortDescription.en },
    description: { ka: d.description.ka.trim(), en: d.description.en },
    category: d.category,
    cuisine: d.cuisine,
    neighborhood: d.neighborhood,
    priceLevel: d.priceLevel,
    // null clears a value that was set before
    avgCheck: (from && to ? [from, to] : null) as [number, number] | undefined,
    address: { ka: d.address.ka.trim(), en: d.address.en },
    phone: d.phone.trim(),
    website: d.website.trim(),
    socialLinks: { ...(existing?.socialLinks ?? {}), instagram: d.instagram.trim(), facebook: d.facebook.trim() },
    mapsUrl: d.mapsUrl.trim(),
    coordinates: (lat !== undefined && lng !== undefined ? { lat, lng } : null) as { lat: number; lng: number } | undefined,
    openingHours: d.openingHours,
    coverImage: d.coverImage,
    images: [...new Set(d.images.filter(Boolean))],
    menu,
    offers: d.offers.filter((o) => o.title.ka.trim()),
    features: d.features,
    bookingPrefs: d.prefs,
  }
  if (isAdmin) {
    patch.status = d.status
    patch.home = { ...(existing?.home ?? {}), featured: d.featured }
    patch.booking = { ...(existing?.booking ?? {}), enabled: d.bookingEnabled }
  }
  return patch
}

export function problems(d: Draft, isNew: boolean): string[] {
  const out: string[] = []
  if (!d.name.ka.trim()) out.push('მიუთითე რესტორნის სახელი.')
  if (isNew && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.slug)) out.push('ბმული (slug) უნდა შედგებოდეს ლათინური ასოებისგან, ციფრებისა და ტირეებისგან.')
  if ((d.lat && num(d.lat) === undefined) || (d.lng && num(d.lng) === undefined)) out.push('კოორდინატები არასწორია.')
  for (const c of d.menu) for (const i of c.items) if (i.name.ka.trim() && !(i.price >= 0)) out.push(`ფასი არასწორია: ${i.name.ka}`)
  return out
}
