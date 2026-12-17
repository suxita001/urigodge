import { translitToLatin } from './format'
import { categories, cuisines, neighborhoods } from './taxonomy'
import type { VenueSummary } from './types'

/**
 * Search compares a loose Latin spelling of both sides, so "khachapuri", "xachapuri" and "ხაჭაპური"
 * all find the same dish, and Latin names ("Forno Verde") still match as typed.
 */
export function loose(s: string): string {
  return translitToLatin(s.toLowerCase())
    .replace(/q/g, 'k')
    .replace(/x/g, 'kh')
    .replace(/w/g, 'ts')
    .replace(/ph/g, 'p')
    .replace(/th/g, 't')
    .replace(/f/g, 'p')
    .replace(/y/g, 'i')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export function haystack(v: VenueSummary): string {
  const parts = [
    v.name,
    v.tagline,
    categories[v.category],
    ...v.cuisines.map((c) => cuisines[c]),
    v.district ? neighborhoods[v.district] : '',
    ...v.dishes,
  ]
  const raw = parts.join(' | ').toLowerCase()
  return `${raw} || ${loose(raw)}`
}

export function matches(hay: string, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return true
  const words = q.split(/\s+/)
  return words.every((w) => hay.includes(w) || (loose(w) && hay.includes(loose(w))))
}

/** Which dishes of a venue match the query (for "found in the menu" hints). */
export function matchingDishes(v: VenueSummary, query: string, max = 2): string[] {
  const q = query.trim()
  if (q.length < 2) return []
  return v.dishes.filter((d) => matches(`${d.toLowerCase()} || ${loose(d)}`, q)).slice(0, max)
}
