import { dayKeys, dayShort } from './taxonomy'
import type { BookingPrefs, DayHours, DayKey, OpeningHours } from './types'

/** Every time on the site is Tbilisi time, wherever the visitor is. */
const TZ = 'Asia/Tbilisi'

export type TbilisiNow = { date: string; day: DayKey; minutes: number }

const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: TZ,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  weekday: 'short',
})

export function tbilisiNow(at: Date = new Date()): TbilisiNow {
  const parts = fmt.formatToParts(at)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  let hour = Number(get('hour'))
  if (hour === 24) hour = 0
  return {
    date: `${get('year')}-${get('month')}-${get('day')}`,
    day: get('weekday').toLowerCase().slice(0, 3) as DayKey,
    minutes: hour * 60 + Number(get('minute')),
  }
}

export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

export const fromMinutes = (n: number) => `${String(Math.floor(n / 60) % 24).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`

/** Open and close as minutes from midnight; a close after midnight is counted on the same day (e.g. 25:00). */
export function span(h?: DayHours): [number, number] | null {
  if (!h || h.closed || !h.open || !h.close) return null
  const o = toMinutes(h.open)
  let c = toMinutes(h.close)
  if (c <= o) c += 1440
  return [o, c]
}

export const hasHours = (hours?: OpeningHours) => Boolean(hours && dayKeys.some((d) => hours[d]))

export type OpenState = { open: boolean; label: string }

export function openState(hours: OpeningHours | undefined, now: TbilisiNow = tbilisiNow()): OpenState | null {
  if (!hours || !hasHours(hours)) return null
  const i = dayKeys.indexOf(now.day)
  const prev = span(hours[dayKeys[(i + 6) % 7]])
  if (prev && prev[1] > 1440 && now.minutes < prev[1] - 1440) return { open: true, label: `ღიაა ${fromMinutes(prev[1])}-მდე` }
  const today = span(hours[now.day])
  if (today && now.minutes >= today[0] && now.minutes < today[1]) return { open: true, label: `ღიაა ${fromMinutes(today[1])}-მდე` }
  if (today && now.minutes < today[0]) return { open: false, label: `გაიხსნება ${fromMinutes(today[0])}-ზე` }
  for (let k = 1; k <= 7; k++) {
    const d = dayKeys[(i + k) % 7]
    const s = span(hours[d])
    if (s) return { open: false, label: k === 1 ? `დაკეტილია · ხვალ ${fromMinutes(s[0])}-დან` : `დაკეტილია · ${dayShort[d]} ${fromMinutes(s[0])}-დან` }
  }
  return { open: false, label: 'დაკეტილია' }
}

export const isOpenNow = (hours?: OpeningHours, now?: TbilisiNow) => openState(hours, now)?.open === true

/** Weekday of a YYYY-MM-DD date. */
export function dayOf(date: string): DayKey {
  const d = new Date(`${date}T12:00:00Z`).getUTCDay()
  return dayKeys[(d + 6) % 7]
}

export function addDays(date: string, n: number): string {
  const d = new Date(`${date}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

/** Times a table can be booked on a date: every slot from opening until an hour before closing, not in the past. */
export function bookingSlots(hours: OpeningHours | undefined, date: string, prefs: Pick<BookingPrefs, 'slotMinutes'>, now: TbilisiNow = tbilisiNow()): string[] {
  const s = span(hours?.[dayOf(date)])
  if (!s) return []
  const step = Math.max(15, prefs.slotMinutes || 30)
  const last = Math.min(s[1] - 60, 1440 - step)
  const earliest = date === now.date ? now.minutes + 60 : -1
  const out: string[] = []
  for (let t = Math.ceil(s[0] / step) * step; t <= last; t += step) if (t >= earliest) out.push(fromMinutes(t))
  return out
}

export function endTime(start: string, minutes: number) {
  return fromMinutes(toMinutes(start) + minutes)
}
