import { dayNames, dayShort, months } from './taxonomy'
import { addDays, dayOf } from './hours'

export function gel(n: number): string {
  const v = Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0+$/, '').replace(/\.$/, '')
  return `${v} ₾`
}

export const priceSigns = (level: number) => '₾'.repeat(Math.min(3, Math.max(1, level)))

export const avgCheckLabel = (c?: [number, number]) => (c ? `${c[0]}–${c[1]} ₾` : '')

/** "21 დეკემბერი" */
export function dayMonth(date: string): string {
  const [, m, d] = date.split('-').map(Number)
  return `${d} ${months[m - 1]}`
}

/** "ორშაბათი, 21 დეკემბერი" */
export function longDate(date: string): string {
  return `${dayNames[dayOf(date)]}, ${dayMonth(date)}`
}

/** "დღეს", "ხვალ" or "ორშ, 21 დეკ." */
export function shortDate(date: string, today: string): string {
  if (date === today) return 'დღეს'
  if (date === addDays(today, 1)) return 'ხვალ'
  const [, m, d] = date.split('-').map(Number)
  return `${dayShort[dayOf(date)]}, ${d} ${months[m - 1].slice(0, 3)}.`
}

export function plural(n: number, word: string) {
  return `${n} ${word}`
}

export function guestsLabel(n: number) {
  return `${n} სტუმარი`
}

/** Phone as typed → "+995 5XX XX XX XX" when it is a Georgian number, otherwise trimmed as is. */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  let local = digits
  if (digits.startsWith('995')) local = digits.slice(3)
  if (local.length === 9) return `+995 ${local.slice(0, 3)} ${local.slice(3, 5)} ${local.slice(5, 7)} ${local.slice(7)}`
  return raw.trim()
}

export function validPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '')
  const local = digits.startsWith('995') ? digits.slice(3) : digits
  if (local.length === 9) return true
  return digits.length >= 8 && digits.length <= 15 && raw.trim().startsWith('+')
}

export const slugify = (s: string) =>
  translitToLatin(s)
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)

const geoToLatin: Record<string, string> = {
  ა: 'a', ბ: 'b', გ: 'g', დ: 'd', ე: 'e', ვ: 'v', ზ: 'z', თ: 't', ი: 'i', კ: 'k', ლ: 'l', მ: 'm', ნ: 'n', ო: 'o', პ: 'p', ჟ: 'zh',
  რ: 'r', ს: 's', ტ: 't', უ: 'u', ფ: 'p', ქ: 'k', ღ: 'gh', ყ: 'q', შ: 'sh', ჩ: 'ch', ც: 'ts', ძ: 'dz', წ: 'ts', ჭ: 'ch', ხ: 'kh', ჯ: 'j', ჰ: 'h',
}

export function translitToLatin(s: string): string {
  return Array.from(s)
    .map((ch) => geoToLatin[ch] ?? ch)
    .join('')
}
