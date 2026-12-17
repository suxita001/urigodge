import { isOpenNow, type TbilisiNow } from './hours'
import { haystack, matches } from './search'
import { collectionById, inCollection, neighborhoods, type CollectionId } from './taxonomy'
import type { NeighborhoodId, VenueSummary } from './types'

export type SortId = 'popular' | 'rating' | 'price-asc' | 'price-desc'

export type Filters = {
  q: string
  cat: CollectionId | ''
  district: NeighborhoodId | ''
  price: (1 | 2 | 3)[]
  rating: 0 | 4 | 4.5
  open: boolean
  booking: boolean
  offers: boolean
  sort: SortId
}

export const emptyFilters: Filters = { q: '', cat: '', district: '', price: [], rating: 0, open: false, booking: false, offers: false, sort: 'popular' }

export const sortLabels: Record<SortId, string> = {
  popular: 'პოპულარობით',
  rating: 'რეიტინგით',
  'price-asc': 'ფასი: იაფიდან',
  'price-desc': 'ფასი: ძვირიდან',
}

type Params = Record<string, string | string[] | undefined>
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? ''

export function parseFilters(p: Params): Filters {
  const cat = one(p.cat)
  const district = one(p.district)
  const sort = one(p.sort)
  const rating = Number(one(p.rating))
  return {
    q: one(p.q).slice(0, 80),
    cat: cat in collectionById ? (cat as CollectionId) : '',
    district: district in neighborhoods ? (district as NeighborhoodId) : '',
    price: one(p.price)
      .split(',')
      .map(Number)
      .filter((n): n is 1 | 2 | 3 => n === 1 || n === 2 || n === 3),
    rating: rating === 4 || rating === 4.5 ? rating : 0,
    open: one(p.open) === '1',
    booking: one(p.booking) === '1',
    offers: one(p.offers) === '1',
    sort: sort in sortLabels ? (sort as SortId) : 'popular',
  }
}

export function filtersToQuery(f: Filters): string {
  const s = new URLSearchParams()
  if (f.q.trim()) s.set('q', f.q.trim())
  if (f.cat) s.set('cat', f.cat)
  if (f.district) s.set('district', f.district)
  if (f.price.length) s.set('price', [...f.price].sort().join(','))
  if (f.rating) s.set('rating', String(f.rating))
  if (f.open) s.set('open', '1')
  if (f.booking) s.set('booking', '1')
  if (f.offers) s.set('offers', '1')
  if (f.sort !== 'popular') s.set('sort', f.sort)
  const q = s.toString()
  return q ? `?${q}` : ''
}

export const activeCount = (f: Filters) =>
  (f.cat ? 1 : 0) + (f.district ? 1 : 0) + f.price.length + (f.rating ? 1 : 0) + (f.open ? 1 : 0) + (f.booking ? 1 : 0) + (f.offers ? 1 : 0)

export type Indexed = { v: VenueSummary; hay: string }

export const indexVenues = (list: VenueSummary[]): Indexed[] => list.map((v) => ({ v, hay: haystack(v) }))

export function applyFilters(list: Indexed[], f: Filters, now: TbilisiNow): VenueSummary[] {
  const out = list
    .filter(({ v, hay }) => {
      if (f.cat && !inCollection(v, f.cat)) return false
      if (f.district && v.district !== f.district) return false
      if (f.price.length && !f.price.includes(v.priceLevel)) return false
      if (f.rating && !((v.rating ?? 0) >= f.rating)) return false
      if (f.open && !isOpenNow(v.hours, now)) return false
      if (f.booking && !v.bookable) return false
      if (f.offers && !v.offer) return false
      if (f.q.trim() && !matches(hay, f.q)) return false
      return true
    })
    .map(({ v }) => v)
  if (f.sort === 'rating') return out.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
  if (f.sort === 'price-asc') return out.sort((a, b) => a.priceLevel - b.priceLevel || (a.avgCheck?.[0] ?? 0) - (b.avgCheck?.[0] ?? 0))
  if (f.sort === 'price-desc') return out.sort((a, b) => b.priceLevel - a.priceLevel || (b.avgCheck?.[1] ?? 0) - (a.avgCheck?.[1] ?? 0))
  return out
}

/** A heading for the current filters, e.g. "იტალიური — ვაკე". */
export function filtersTitle(f: Filters): string {
  const parts = [f.cat ? collectionById[f.cat].label : '', f.district ? neighborhoods[f.district] : ''].filter(Boolean)
  return parts.length ? parts.join(' — ').replace(/\u00AD/g, '') : 'რესტორნები თბილისში'
}
