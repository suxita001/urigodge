import { hasHours } from './hours'
import { DEFAULT_BOOKING_PREFS } from './types'
import type { Localized, MenuSection, Offer, StoredRestaurant, Venue, VenueSummary } from './types'
import { gel } from './format'

export const ka = (l: Localized | string | undefined | null): string => {
  if (!l) return ''
  if (typeof l === 'string') return l
  return (l.ka || l.en || '').trim()
}

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

/** A stored restaurant (Firestore) → what the pages show. Tolerates missing or older fields. */
export function toVenue(id: string, r: Partial<StoredRestaurant>): Venue | null {
  const name = ka(r.name)
  if (!name) return null
  const branches = (r.branches ?? []).map((b) => ({
    id: b.id,
    name: ka(b.name),
    address: ka(b.address),
    phone: str(b.phone) || undefined,
    mapsUrl: str(b.mapsUrl) || undefined,
    hours: hasHours(b.openingHours) ? b.openingHours : undefined,
    main: Boolean(b.isMain),
  }))
  const main = branches.find((b) => b.main) ?? branches[0]
  const hours = hasHours(r.openingHours) ? r.openingHours : main?.hours

  const menu: MenuSection[] = (r.menu ?? [])
    .map((c) => ({
      id: c.id,
      name: ka(c.name),
      items: (c.items ?? [])
        .filter((i) => ka(i.name))
        .map((i) => ({
          id: i.id,
          name: ka(i.name),
          description: ka(i.description),
          price: Number(i.price) || 0,
          image: str(i.image) || undefined,
          available: i.available !== false,
          tags: Array.isArray(i.tags) ? i.tags : [],
          options: (i.options ?? []).flatMap((g) => (g.options ?? []).map((o) => (o.price ? `${ka(o.name)} — ${gel(o.price)}` : ka(o.name)))),
        })),
    }))
    .filter((c) => c.items.length)

  const today = new Date().toISOString().slice(0, 10)
  const offers: Offer[] = (r.offers ?? [])
    .filter((o) => o && o.active !== false && ka(o.title) && (!o.until || o.until >= today))
    .map((o) => ({ id: o.id, title: ka(o.title), text: ka(o.text), badge: str(o.badge) || undefined, when: str(o.when) || undefined, until: o.until, image: str(o.image) || undefined }))

  const images = (r.images ?? []).filter(Boolean)
  const cover = str(r.coverImage) || images[0]
  const prefs = { ...DEFAULT_BOOKING_PREFS, ...(r.bookingPrefs ?? {}) }

  return {
    id,
    slug: r.slug || id,
    demo: false,
    name,
    tagline: ka(r.shortDescription) === name ? '' : ka(r.shortDescription),
    description: ka(r.description) === name ? '' : ka(r.description),
    category: r.category ?? 'restaurant',
    cuisines: r.cuisine ?? [],
    district: r.neighborhood || undefined,
    address: ka(r.address) || main?.address || '',
    phone: str(r.phone) || main?.phone,
    website: str(r.website) || undefined,
    instagram: str(r.socialLinks?.instagram) || undefined,
    facebook: str(r.socialLinks?.facebook) || undefined,
    mapsUrl: str(r.mapsUrl) || main?.mapsUrl,
    coords: r.coordinates,
    priceLevel: r.priceLevel === 1 || r.priceLevel === 3 ? r.priceLevel : 2,
    avgCheck: Array.isArray(r.avgCheck) && r.avgCheck.length === 2 ? [Number(r.avgCheck[0]), Number(r.avgCheck[1])] : undefined,
    hours,
    branches,
    cover,
    gallery: images.filter((x) => x !== cover),
    menu,
    offers,
    features: r.features ?? [],
    popularity: Number(r.popularity) || 0,
    featured: Boolean(r.home?.featured),
    booking: { ...prefs, enabled: Boolean(r.booking?.enabled) },
  }
}

/** On cards a discount reads well as is ("−20%", "2 = 1"); a price or a word becomes "შეთავაზება". */
const cardBadge = (badge?: string) => (badge && /[%=]/.test(badge) ? badge : 'შეთავაზება')

export function toSummary(v: Venue): VenueSummary {
  return {
    slug: v.slug,
    demo: v.demo,
    name: v.name,
    tagline: v.tagline,
    category: v.category,
    cuisines: v.cuisines,
    district: v.district,
    coords: v.coords,
    priceLevel: v.priceLevel,
    avgCheck: v.avgCheck,
    rating: v.rating,
    hours: v.hours,
    cover: v.cover,
    offer: v.offers.length ? cardBadge(v.offers[0].badge) : undefined,
    bookable: v.booking.enabled && !v.demo,
    popularity: v.popularity,
    featured: v.featured,
    dishes: v.menu.flatMap((s) => s.items.map((i) => i.name)).slice(0, 60),
  }
}
