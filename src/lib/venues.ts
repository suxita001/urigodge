import 'server-only'
import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { demoVenues } from './demo'
import { fetchPublishedRestaurants, type StoredDoc } from './firestore-rest'
import { site } from './site'
import { collections, inCollection, type CollectionId } from './taxonomy'
import type { MenuItem, Offer, Venue } from './types'
import { toSummary, toVenue } from './venue-model'

/** Published restaurants, refreshed at most once a minute. A failed read keeps the site up (demo only). */
const getStored = unstable_cache(
  async (): Promise<StoredDoc[]> => {
    try {
      return await fetchPublishedRestaurants()
    } catch (e) {
      console.error('Reading restaurants failed:', e)
      return []
    }
  },
  ['published-restaurants'],
  { revalidate: 60, tags: ['restaurants'] },
)

const rank = (v: Venue) => (v.featured ? 1000 : 0) + v.popularity

export const getVenues = cache(async (): Promise<Venue[]> => {
  const real = (await getStored())
    .map((d) => toVenue(d.id, d.data))
    .filter((v): v is Venue => v !== null)
    .sort((a, b) => rank(b) - rank(a))
  const demo = site.showDemo ? demoVenues.filter((d) => !real.some((r) => r.slug === d.slug)) : []
  return [...real, ...demo]
})

export async function getVenue(slug: string): Promise<Venue | undefined> {
  return (await getVenues()).find((v) => v.slug === slug)
}

export async function getSummaries() {
  return (await getVenues()).map(toSummary)
}

export const hasDemo = async () => (await getVenues()).some((v) => v.demo)

export type OfferWithVenue = Offer & { venue: Pick<Venue, 'slug' | 'name' | 'cover' | 'district' | 'demo'> }

export async function getOffers(): Promise<OfferWithVenue[]> {
  return (await getVenues()).flatMap((v) =>
    v.offers.map((o) => ({ ...o, venue: { slug: v.slug, name: v.name, cover: v.cover, district: v.district, demo: v.demo } })),
  )
}

export type DishWithVenue = MenuItem & { venue: Pick<Venue, 'slug' | 'name' | 'demo'> }

/** Dishes marked popular that have a photo, one or two per place, for the "worth trying" rows. */
export async function getPopularDishes(limit = 10): Promise<DishWithVenue[]> {
  const out: DishWithVenue[] = []
  for (const v of await getVenues()) {
    const picks = v.menu.flatMap((s) => s.items).filter((i) => i.image && i.tags.includes('popular')).slice(0, 2)
    for (const i of picks) out.push({ ...i, venue: { slug: v.slug, name: v.name, demo: v.demo } })
  }
  // Interleave places so one restaurant does not fill the row.
  const firsts = out.filter((_, i) => i % 2 === 0)
  const rest = out.filter((_, i) => i % 2 === 1)
  return [...firsts, ...rest].slice(0, limit)
}

export async function getTopRated(limit = 5) {
  return (await getVenues())
    .filter((v) => v.rating)
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    .slice(0, limit)
}

export async function countByCollection(): Promise<Record<CollectionId, number>> {
  const venues = await getVenues()
  const out = {} as Record<CollectionId, number>
  for (const c of collections) out[c.id] = venues.filter((v) => inCollection(v, c.id)).length
  return out
}

export async function similarVenues(v: Venue, limit = 3): Promise<Venue[]> {
  const all = (await getVenues()).filter((x) => x.slug !== v.slug)
  const score = (x: Venue) => x.cuisines.filter((c) => v.cuisines.includes(c)).length * 3 + (x.district === v.district ? 2 : 0) + (x.priceLevel === v.priceLevel ? 1 : 0)
  return all.sort((a, b) => score(b) - score(a)).slice(0, limit)
}
