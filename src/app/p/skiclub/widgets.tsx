'use client'

import { useEffect, useId, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { Minus, Plus } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons'
import { lesson } from './data'

/* ---------- Shared bits ---------- */

export type Sport = 'ski' | 'board'

/** Piste colours, as on every resort map: how hard a run is. */
export const pistes = {
  green: { name: 'მწვანე', color: '#16a34a' },
  blue: { name: 'ლურჯი', color: '#2563eb' },
  red: { name: 'წითელი', color: '#dc2626' },
  black: { name: 'შავი', color: '#0a1d37' },
} as const
type Piste = keyof typeof pistes

export function PisteDot({ piste, className = 'size-2.5' }: { piste: Piste; className?: string }) {
  return <span className={`inline-block shrink-0 rounded-full ${className}`} style={{ background: pistes[piste].color }} aria-hidden="true" />
}

/** Round to the nearest 5 ₾, so package prices look like prices. */
const round5 = (n: number) => Math.round(n / 5) * 5

/** One row of pill buttons, used for every "pick one" on the page. */
function Choice<T extends string>({
  label,
  value,
  options,
  onChange,
  className = '',
  size = 'md',
}: {
  label: string
  value: T
  options: { id: T; label: ReactNode }[]
  onChange: (v: T) => void
  className?: string
  size?: 'sm' | 'md'
}) {
  return (
    <div role="radiogroup" aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {options.map((o) => {
        const on = o.id === value
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.id)}
            className={`inline-flex items-center gap-2 rounded-full border font-semibold transition ${
              size === 'sm' ? 'h-10 px-4 text-[14px]' : 'h-11 px-5 text-[15px]'
            } ${on ? 'border-[#0a1d37] bg-[#0a1d37] text-white' : 'border-[#d3deeb] bg-white text-[#0a1d37] hover:border-[#0a1d37]/50'}`}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

/* ---------- 1. The moving slope: play with speed and incline ---------- */

function levelOf(speed: number, angle: number): { piste: Piste; title: string; text: string } {
  const score = ((speed - 4) / 16) * 0.6 + ((angle - 6) / 12) * 0.4
  if (score < 0.28) return { piste: 'green', title: 'პირველი ნაბიჯები', text: 'ნელა და თითქმის სწორად: აქ სწავლობ დგომას, ბალანსს და დამუხრუჭებას.' }
  if (score < 0.55) return { piste: 'blue', title: 'ლურჯი ტრასა', text: 'ასე იგრძნობა გუდაურის ან ბაკურიანის ლურჯი ტრასა. აქ სწავლობ მოხვევას.' }
  if (score < 0.8) return { piste: 'red', title: 'წითელი ტრასა', text: 'სიჩქარე და დახრილობა, რომელზეც მოხვევის ტექნიკა უკვე ავტომატური უნდა იყოს.' }
  return { piste: 'black', title: 'შავი ტრასა', text: 'გამოცდილი მოთხილამურეებისთვის: ტექნიკის დახვეწა მაქსიმალურ რეჟიმში.' }
}

export function SlopeSim() {
  const [speed, setSpeed] = useState(9)
  const [angle, setAngle] = useState(10)
  const lvl = levelOf(speed, angle)
  const ids = { speed: useId(), angle: useId() }
  // A belt stripe is 28px; faster belt = shorter loop.
  const dur = `${(28 / (speed * 9)).toFixed(3)}s`

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-10">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-[linear-gradient(180deg,#e9f1fb_0%,#f7fafd_100%)] ring-1 ring-[#0a1d37]/[0.06]">
        <div className="relative aspect-[16/10]">
          {/* Back wall: faint lines, like the hall's panels */}
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(90deg,rgb(10_29_55/.06)_1px,transparent_1px)] [background-size:64px_100%]" aria-hidden="true" />
          <div className="absolute top-[60%] left-1/2 w-[120%] transition-transform duration-500 ease-out" style={{ transform: `translate(-50%, -50%) rotate(${angle}deg)` }} aria-hidden="true">
            <div className="relative h-[11rem]">
              {/* Railing along the slope, behind the skier */}
              <div className="absolute inset-x-0 bottom-[6.6rem] h-[3px] rounded-full bg-[#9fb2c8]" />
              <div className="absolute inset-x-0 bottom-[3.75rem] h-[2.85rem] [background-image:linear-gradient(90deg,#b5c4d6_3px,transparent_3px)] [background-size:88px_100%] [background-position:20px_0]" />
              {/* The skier stays in place; the belt runs up the slope under them */}
              <div className="absolute bottom-[3.35rem] left-1/2 -ml-[3.2rem] sm:-ml-[3.64rem]">
                <Skier className="ski-bob h-28 w-auto sm:h-32" />
              </div>
              <div className="ski-belt absolute inset-x-0 bottom-[2.5rem] h-5 rounded-[3px]" style={{ '--belt': dur } as CSSProperties} />
              <div className="absolute inset-x-0 bottom-0 h-10 bg-[linear-gradient(180deg,#1b3150,#0a1d37)]" />
            </div>
          </div>
        </div>
        <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-[13px] font-semibold text-[#0a1d37] shadow-sm backdrop-blur">
          <PisteDot piste={lvl.piste} />
          {lvl.title}
        </div>
      </div>

      <div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white p-4 ring-1 ring-[#0a1d37]/[0.08]">
            <p className="text-[13px] font-medium text-[#55667b]">სიჩქარე</p>
            <p className="mt-1 text-[2rem] leading-none font-bold tabular-nums">
              {speed}
              <span className="ml-1 text-[15px] font-semibold text-[#55667b]">კმ/სთ</span>
            </p>
          </div>
          <div className="rounded-2xl bg-white p-4 ring-1 ring-[#0a1d37]/[0.08]">
            <p className="text-[13px] font-medium text-[#55667b]">დახრილობა</p>
            <p className="mt-1 text-[2rem] leading-none font-bold tabular-nums">
              {angle}
              <span className="ml-0.5 text-[15px] font-semibold text-[#55667b]">°</span>
            </p>
          </div>
        </div>

        <label htmlFor={ids.speed} className="mt-6 flex justify-between text-[14px] font-semibold">
          სიჩქარე <span className="font-normal text-[#55667b]">4–20 კმ/სთ</span>
        </label>
        <input id={ids.speed} type="range" min={4} max={20} value={speed} onChange={(e) => setSpeed(+e.target.value)} className="ski-range mt-2 w-full" />
        <label htmlFor={ids.angle} className="mt-5 flex justify-between text-[14px] font-semibold">
          დახრილობა <span className="font-normal text-[#55667b]">6–18°</span>
        </label>
        <input id={ids.angle} type="range" min={6} max={18} value={angle} onChange={(e) => setAngle(+e.target.value)} className="ski-range mt-2 w-full" />

        <p className="mt-6 flex gap-3 rounded-2xl bg-[#eef4fb] p-4 text-[15px] leading-relaxed text-[#24384f]" aria-live="polite">
          <PisteDot piste={lvl.piste} className="mt-[0.45rem] size-2.5" />
          <span>
            <span className="font-semibold text-[#0a1d37]">{lvl.title}.</span> {lvl.text}
          </span>
        </p>
      </div>
    </div>
  )
}

/** Side view, facing downhill (right), knees bent, leaning into the slope. */
function Skier({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 110" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* poles, angled back */}
      <path d="M64 56 34 101" stroke="#7f93ab" strokeWidth="2" />
      <path d="M70 54 40 101" stroke="#0a1d37" strokeWidth="2.2" />
      {/* legs: knees forward */}
      <path d="M40 62 54 78 46 100" stroke="#071428" strokeWidth="9" />
      <path d="M44 62 59 79 52 100" stroke="#0a1d37" strokeWidth="9" />
      {/* jacket and arms */}
      <path d="M41 62 52 37" stroke="#1f63d1" strokeWidth="16" />
      <path d="M51 41 58 50 64 56" stroke="#1a55b4" strokeWidth="6" />
      <path d="M54 41 63 49 70 54" stroke="#2b74e6" strokeWidth="6.5" />
      {/* helmet and goggles */}
      <circle cx="58" cy="25" r="8.5" fill="#0a1d37" />
      <rect x="59" y="21.5" width="9" height="5.5" rx="2.5" fill="#7dd3fc" />
      {/* skis */}
      <path d="M8 104h76c5 0 8-2 9.5-6" stroke="#e2492f" strokeWidth="3.6" />
    </svg>
  )
}

/* ---------- 2. Prices: one lesson or a package ---------- */

const lessons = [
  { name: 'თხილამური', who: 'ინდივიდუალურად, ინსტრუქტორთან', price: 50 },
  { name: 'სნოუბორდი', who: 'ინდივიდუალურად, ინსტრუქტორთან', price: 50 },
  { name: 'ბავშვები', who: '4–12 წელი, ინდივიდუალურად', price: 45 },
  { name: 'ორნი ერთად', who: 'ერთ ინსტრუქტორთან, ფასი ორივესთვის', price: 80 },
]

const packs = [
  { id: '1', label: '1 გაკვეთილი', n: 1, off: 0 },
  { id: '5', label: '5 გაკვეთილი', n: 5, off: 10 },
  { id: '10', label: '10 გაკვეთილი', n: 10, off: 20 },
] as const
type PackId = (typeof packs)[number]['id']

export function Prices() {
  const [pack, setPack] = useState<PackId>('5')
  const p = packs.find((x) => x.id === pack)!
  return (
    <div>
      <Choice
        label="რამდენი გაკვეთილი"
        value={pack}
        onChange={setPack}
        options={packs.map((x) => ({
          id: x.id,
          label: (
            <>
              {x.label}
              {x.off ? <span className="rounded-full bg-[#e2f0ff] px-1.5 py-0.5 text-[12px] leading-none font-bold text-[#1f63d1]">−{x.off}%</span> : null}
            </>
          ),
        }))}
      />
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {lessons.map((l) => {
          const each = round5(l.price * (1 - p.off / 100))
          return (
            <li key={l.name} className="flex items-center justify-between gap-4 rounded-2xl bg-white p-5 ring-1 ring-[#0a1d37]/[0.08]">
              <span className="min-w-0">
                <span className="block text-[17px] font-bold">{l.name}</span>
                <span className="mt-0.5 block text-[14px] text-[#55667b]">{l.who}</span>
              </span>
              <span className="shrink-0 text-right">
                <span key={pack} className="ski-pop block text-[1.6rem] leading-none font-bold tabular-nums">
                  {each * p.n}
                  <span className="ml-0.5 text-[16px]">₾</span>
                </span>
                <span className="mt-1 block text-[12.5px] whitespace-nowrap text-[#55667b]">{p.n > 1 ? `${each} ₾ თითო` : `${lesson.minutes} წუთი`}</span>
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/* ---------- 3. How many lessons do I need before the mountain? ---------- */

const levels = [
  { id: '0', label: 'პირველად ვდგები' },
  { id: '1', label: 'ვსრიალებ, მაგრამ ვეცემი' },
  { id: '2', label: 'ლურჯზე თავისუფლად' },
] as const
const goals = [
  { id: 'blue', label: 'ლურჯი ტრასა', piste: 'blue' as Piste, result: 'ლურჯ ტრასაზე თავისუფლად ჩახვალ' },
  { id: 'red', label: 'წითელი ტრასა', piste: 'red' as Piste, result: 'წითელ ტრასაზე თავისუფლად ჩახვალ' },
  { id: 'black', label: 'შავი / ტექნიკა', piste: 'black' as Piste, result: 'შავ ტრასაზე ჩასასვლელ ტექნიკას დახვეწ' },
] as const
type Level = (typeof levels)[number]['id']
type Goal = (typeof goals)[number]['id']

const plan: Record<Level, Record<Goal, number>> = {
  '0': { blue: 5, red: 8, black: 10 },
  '1': { blue: 3, red: 5, black: 8 },
  '2': { blue: 1, red: 3, black: 5 },
}

export function Planner() {
  const [sport, setSport] = useState<Sport>('ski')
  const [level, setLevel] = useState<Level>('0')
  const [goal, setGoal] = useState<Goal>('blue')
  const n = plan[level][goal] + (sport === 'board' && level === '0' ? 1 : 0)
  const weeks = Math.max(1, Math.ceil(n / 3))
  const pack = n >= 8 ? packs[2] : n >= 4 ? packs[1] : null
  const g = goals.find((x) => x.id === goal)!

  return (
    <div className="grid gap-6 rounded-[1.75rem] bg-white p-5 ring-1 ring-[#0a1d37]/[0.08] sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
      <div className="grid content-start gap-6">
        <fieldset>
          <legend className="mb-3 text-[14px] font-semibold text-[#55667b]">1. რით სრიალებ?</legend>
          <Choice
            label="რით სრიალებ"
            value={sport}
            onChange={setSport}
            size="sm"
            options={[
              { id: 'ski', label: 'თხილამური' },
              { id: 'board', label: 'სნოუბორდი' },
            ]}
          />
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-[14px] font-semibold text-[#55667b]">2. ახლა როგორ სრიალებ?</legend>
          <Choice label="დონე" value={level} onChange={setLevel} size="sm" options={levels.map((l) => ({ id: l.id, label: l.label }))} />
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-[14px] font-semibold text-[#55667b]">3. მთაზე სად გინდა ჩასვლა?</legend>
          <Choice
            label="მიზანი"
            value={goal}
            onChange={setGoal}
            size="sm"
            options={goals.map((x) => ({
              id: x.id,
              label: (
                <>
                  <PisteDot piste={x.piste} />
                  {x.label}
                </>
              ),
            }))}
          />
        </fieldset>
      </div>

      <div className="flex flex-col rounded-2xl bg-[#0a1d37] p-6 text-white sm:p-7" aria-live="polite">
        <p className="text-[14px] text-white/70">გირჩევთ</p>
        <p key={`${n}-${sport}`} className="ski-pop mt-1 text-[3.25rem] leading-none font-bold tabular-nums">
          {n} <span className="text-[1.25rem] font-semibold">გაკვეთილს</span>
        </p>
        <p className="mt-4 text-[15.5px] leading-relaxed text-white/80">
          {n === 1
            ? 'ერთი გაკვეთილი სეზონის წინ: ინსტრუქტორი ტექნიკას გაგიახლებს და მთაზე პირველივე დღიდან თავისუფლად იქნები.'
            : `კვირაში 2–3 გაკვეთილით დაახლოებით ${weeks} კვირაში ${g.result}.`}
        </p>
        <p className="mt-4 flex items-center gap-2 text-[14px] text-white/70">
          <PisteDot piste={g.piste} className="size-2.5 ring-2 ring-white/30" />
          მიზანი: {g.label}
        </p>
        <div className="mt-auto pt-6">
          {pack ? (
            <p className="mb-3 text-[14px] text-white/80">
              საუკეთესო ფასი: <span className="font-semibold text-white">„{pack.label}“ პაკეტი, −{pack.off}%</span>
            </p>
          ) : null}
          <a
            href="#booking"
            onClick={() => window.dispatchEvent(new CustomEvent('ski:sport', { detail: sport }))}
            className="flex min-h-12 items-center justify-center rounded-full bg-white px-5 py-2 text-center text-[15px] font-semibold text-[#0a1d37] transition hover:bg-[#e2f0ff]"
          >
            დაჯავშნე გაკვეთილი
          </a>
        </div>
      </div>
    </div>
  )
}

/* ---------- 4. Booking: sport, day, time ---------- */

const weekday = ['კვი', 'ორშ', 'სამ', 'ოთხ', 'ხუთ', 'პარ', 'შაბ']
const hoursList = Array.from({ length: 12 }, (_, i) => 10 + i) // 10:00 … 21:00, open till 22:00

/** Tbilisi "now", whatever the visitor's own time zone. */
function tbilisi() {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tbilisi', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date())
  const g = (t: string) => Number(p.find((x) => x.type === t)?.value)
  return { y: g('year'), m: g('month'), d: g('day'), h: g('hour') }
}

/** The same few slots look taken for a given day, so the grid feels real but never changes on reload. */
function taken(day: string, h: number) {
  let x = 0
  for (const c of `${day}-${h}`) x = (x * 31 + c.charCodeAt(0)) % 1000
  return x % 10 < 3
}

export function Booking({ phone }: { phone: string }) {
  const [days, setDays] = useState<{ key: string; top: string; bottom: string }[]>([])
  const [nowHour, setNowHour] = useState(0)
  const [sport, setSport] = useState<Sport>('ski')
  const [who, setWho] = useState<'adult' | 'kid'>('adult')
  const [day, setDay] = useState(0)
  const [hour, setHour] = useState<number | null>(null)
  const [people, setPeople] = useState(1)

  useEffect(() => {
    const t = tbilisi()
    setNowHour(t.h)
    const base = Date.UTC(t.y, t.m - 1, t.d)
    setDays(
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date(base + i * 864e5)
        return {
          key: d.toISOString().slice(0, 10),
          top: i === 0 ? 'დღეს' : i === 1 ? 'ხვალ' : weekday[d.getUTCDay()],
          bottom: `${d.getUTCDate()}`,
        }
      }),
    )
    const onSport = (e: Event) => setSport((e as CustomEvent<Sport>).detail)
    window.addEventListener('ski:sport', onSport)
    return () => window.removeEventListener('ski:sport', onSport)
  }, [])

  const slots = useMemo(() => {
    const key = days[day]?.key ?? ''
    return hoursList.map((h) => ({ h, off: !key || taken(key, h) || (day === 0 && h <= nowHour) }))
  }, [days, day, nowHour])

  // If the chosen time is gone on the new day, clear it.
  useEffect(() => {
    if (hour !== null && slots.find((s) => s.h === hour)?.off) setHour(null)
  }, [slots, hour])

  const price = (who === 'kid' ? 45 : 50) * people
  const sportName = sport === 'ski' ? 'თხილამური' : 'სნოუბორდი'
  const summary = hour !== null && days[day] ? `${sportName} · ${days[day].top === 'დღეს' || days[day].top === 'ხვალ' ? days[day].top : `${days[day].top} ${days[day].bottom}`}, ${hour}:00` : null

  const field =
    'h-12 w-full rounded-xl border border-[#d3deeb] bg-white px-4 text-[16px] text-[#0a1d37] outline-none transition placeholder:text-[#8a99ab] focus:border-[#1f63d1] focus:ring-4 focus:ring-[#1f63d1]/15'

  return (
    <form data-demo-form className="grid gap-7 rounded-[1.75rem] bg-white p-5 ring-1 ring-[#0a1d37]/[0.08] sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <fieldset>
          <legend className="mb-3 text-[14px] font-semibold text-[#55667b]">რა გინდა ისწავლო?</legend>
          <Choice
            label="სპორტი"
            value={sport}
            onChange={setSport}
            size="sm"
            options={[
              { id: 'ski', label: 'თხილამური' },
              { id: 'board', label: 'სნოუბორდი' },
            ]}
          />
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-[14px] font-semibold text-[#55667b]">ვისთვის?</legend>
          <Choice
            label="ვისთვის"
            value={who}
            onChange={setWho}
            size="sm"
            options={[
              { id: 'adult', label: 'ზრდასრული' },
              { id: 'kid', label: 'ბავშვი (4–12)' },
            ]}
          />
        </fieldset>
      </div>

      <fieldset>
        <legend className="mb-3 text-[14px] font-semibold text-[#55667b]">დღე</legend>
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-7 sm:px-0">
          {(days.length ? days : Array.from({ length: 7 }, (_, i) => ({ key: `s${i}`, top: '·', bottom: '' }))).map((d, i) => {
            const on = i === day
            return (
              <button
                key={d.key}
                type="button"
                aria-pressed={on}
                onClick={() => setDay(i)}
                className={`flex h-16 min-w-[4.25rem] shrink-0 flex-col items-center justify-center rounded-2xl border text-[13px] font-medium transition ${
                  on ? 'border-[#1f63d1] bg-[#1f63d1] text-white' : 'border-[#d3deeb] bg-white text-[#55667b] hover:border-[#1f63d1]/60'
                }`}
              >
                {d.top}
                <span className={`text-[19px] leading-tight font-bold ${on ? 'text-white' : 'text-[#0a1d37]'}`}>{d.bottom}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 flex w-full items-center justify-between text-[14px] font-semibold text-[#55667b]">
          საათი
          <span className="flex items-center gap-1.5 font-normal">
            <span className="size-2 rounded-full bg-[#d3deeb]" aria-hidden="true" /> დაკავებულია
          </span>
        </legend>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
          {slots.map((s) => {
            const on = s.h === hour
            return (
              <button
                key={s.h}
                type="button"
                disabled={s.off}
                aria-pressed={on}
                onClick={() => setHour(s.h)}
                className={`h-11 rounded-xl border text-[15px] font-semibold tabular-nums transition ${
                  s.off
                    ? 'cursor-not-allowed border-transparent bg-[#f1f5fa] text-[#a7b4c4] line-through decoration-1'
                    : on
                      ? 'border-[#1f63d1] bg-[#1f63d1] text-white'
                      : 'border-[#d3deeb] bg-white text-[#0a1d37] hover:border-[#1f63d1]/60'
                }`}
              >
                {s.h}:00
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto]">
        <label className="grid gap-1.5 text-[14px] font-semibold">
          სახელი
          <input name="name" autoComplete="name" required placeholder="მაგ. ნინო" className={field} />
        </label>
        <label className="grid gap-1.5 text-[14px] font-semibold">
          ტელეფონი
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="5XX XX XX XX" className={field} />
        </label>
        <div className="grid gap-1.5 text-[14px] font-semibold">
          <span id="people-label">რამდენი ხართ</span>
          <div className="flex h-12 items-center gap-1 rounded-xl border border-[#d3deeb] px-1" role="group" aria-labelledby="people-label">
            <button type="button" aria-label="ნაკლები" onClick={() => setPeople((p) => Math.max(1, p - 1))} className="grid size-10 place-items-center rounded-lg transition hover:bg-[#eef4fb]">
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <span className="w-8 text-center text-[17px] font-bold tabular-nums" aria-live="polite">
              {people}
            </span>
            <button type="button" aria-label="მეტი" onClick={() => setPeople((p) => Math.min(4, p + 1))} className="grid size-10 place-items-center rounded-lg transition hover:bg-[#eef4fb]">
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-[#e3eaf3] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[15px] text-[#55667b]" aria-live="polite">
          {summary ? (
            <>
              <span className="font-semibold text-[#0a1d37]">{summary}</span> · {lesson.minutes} წთ ·{' '}
              <span className="font-semibold text-[#0a1d37]">{price} ₾</span>
            </>
          ) : (
            'აირჩიე დღე და საათი'
          )}
        </p>
        <button type="submit" className="inline-flex h-13 items-center justify-center rounded-full bg-[#1f63d1] px-8 text-[16px] font-semibold text-white transition hover:bg-[#1a55b4] active:scale-[0.99]">
          დაჯავშნა
        </button>
      </div>
      <p className="-mt-3 text-[13px] text-[#55667b]">
        ჯავშანს 15 წუთში დაგიდასტურებთ ზარით ან WhatsApp-ით. გადახდა ადგილზე. კითხვა გაქვს? {phone}
      </p>
    </form>
  )
}

/* ---------- 5. Gift certificate: pick, name it, see it ---------- */

const gifts = [
  { id: 'l1', label: '1 გაკვეთილი', title: '1 გაკვეთილი', value: '50 ₾', note: '30 წუთი ინსტრუქტორთან' },
  { id: 'l5', label: '5 გაკვეთილი', title: '5 გაკვეთილი', value: '225 ₾', note: 'სეზონისთვის მზადება' },
  { id: 'm100', label: 'სასაჩუქრე თანხა', title: '100 ₾', value: '100 ₾', note: 'ნებისმიერ გაკვეთილზე ან სერვისზე' },
] as const
type GiftId = (typeof gifts)[number]['id']

export function GiftCard() {
  const [gift, setGift] = useState<GiftId>('l5')
  const [to, setTo] = useState('')
  const [from, setFrom] = useState('')
  const g = gifts.find((x) => x.id === gift)!
  const code = useMemo(() => {
    let x = 7
    for (const c of `${gift}${to}${from}`) x = (x * 33 + c.charCodeAt(0)) % 9000
    return `SKI-${1000 + x}`
  }, [gift, to, from])
  const field =
    'h-12 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 text-[16px] text-white outline-none transition placeholder:text-white/40 focus:border-white/60 focus:ring-4 focus:ring-white/10'

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-12">
      <div className="grid gap-6">
        <div role="radiogroup" aria-label="სერტიფიკატი" className="grid gap-2">
          {gifts.map((x) => {
            const on = x.id === gift
            return (
              <button
                key={x.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setGift(x.id)}
                className={`flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition ${
                  on ? 'border-white bg-white text-[#0a1d37]' : 'border-white/15 bg-white/[0.04] text-white hover:border-white/40'
                }`}
              >
                <span>
                  <span className="block text-[16px] font-bold">{x.label}</span>
                  <span className={`block text-[13.5px] ${on ? 'text-[#55667b]' : 'text-white/60'}`}>{x.note}</span>
                </span>
                <span className="text-[17px] font-bold whitespace-nowrap tabular-nums">{x.value}</span>
              </button>
            )
          })}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1.5 text-[14px] font-semibold text-white/80">
            ვის ჩუქნი?
            <input value={to} onChange={(e) => setTo(e.target.value.slice(0, 22))} placeholder="მაგ. ანას" className={field} />
          </label>
          <label className="grid gap-1.5 text-[14px] font-semibold text-white/80">
            ვისგან?
            <input value={from} onChange={(e) => setFrom(e.target.value.slice(0, 22))} placeholder="მაგ. გიორგისგან" className={field} />
          </label>
        </div>
        <button
          type="button"
          data-demo-action="gift"
          className="inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-white px-7 text-[16px] font-semibold text-[#0a1d37] transition hover:bg-[#e2f0ff] sm:justify-self-start"
        >
          <WhatsAppIcon className="size-5 text-[#1f9d55]" />
          შეკვეთა WhatsApp-ით
        </button>
      </div>

      {/* The certificate itself */}
      <div className="ski-cert relative min-h-[16rem] overflow-hidden rounded-[1.5rem] p-6 text-white sm:aspect-[1.6] sm:min-h-0 shadow-[0_30px_60px_-25px_rgb(0_0_0/.6)] sm:p-8" aria-label="სერტიფიკატის ნიმუში">
        <div className="relative flex h-full flex-col">
          <div className="flex items-start justify-between gap-4">
            <span className="ski-display text-[15px] leading-tight tracking-wide">
              Ski Club
              <br />
              Georgia
            </span>
            <span className="text-right text-[12px] leading-snug text-white/70">
              სასაჩუქრე
              <br />
              სერტიფიკატი
            </span>
          </div>
          <div className="mt-auto">
            <p key={gift} className="ski-pop ski-display mt-8 text-[clamp(2.2rem,9vw,3.4rem)] leading-none">
              {g.title}
            </p>
            <p className="mt-3 text-[14.5px] text-white/85">
              {to ? <span className="font-semibold text-white">{to}</span> : <span className="text-white/50">მიმღების სახელი</span>}
              {from ? <span className="text-white/70"> · {from}</span> : null}
            </p>
            <div className="mt-4 flex items-end justify-between gap-4 border-t border-white/20 pt-3 text-[12px] text-white/65">
              <span>მოქმედებს 6 თვე · ნინო რამიშვილის 31ა</span>
              <span className="shrink-0 font-mono tracking-wider whitespace-nowrap text-white/85">{code}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
