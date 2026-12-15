'use client'

import { useId, useState, type CSSProperties } from 'react'
import { lesson } from './data'

/* ---------- 1. The moving slope: play with speed and incline ---------- */

/** Piste colours, as on every resort map: how hard a run is. */
const pistes = {
  green: '#22c55e',
  blue: '#3b82f6',
  red: '#ef4444',
  black: '#05070b',
} as const
type Piste = keyof typeof pistes

function levelOf(speed: number, angle: number): { piste: Piste; title: string } {
  const score = ((speed - 4) / 16) * 0.6 + ((angle - 6) / 12) * 0.4
  if (score < 0.28) return { piste: 'green', title: 'მწვანე ტრასა' }
  if (score < 0.55) return { piste: 'blue', title: 'ლურჯი ტრასა' }
  if (score < 0.8) return { piste: 'red', title: 'წითელი ტრასა' }
  return { piste: 'black', title: 'შავი ტრასა' }
}

function Control({
  label,
  unit,
  value,
  min,
  max,
  onChange,
}: {
  label: string
  unit: string
  value: number
  min: number
  max: number
  onChange: (v: number) => void
}) {
  const id = useId()
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="text-[14px] font-medium text-white/60">
          {label}
        </label>
        <p className="text-[2.5rem] leading-none font-bold tabular-nums" aria-hidden="true">
          {value}
          {unit === '°' ? '°' : <span className="ml-1 text-[15px] font-semibold text-white/50">{unit}</span>}
        </p>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        aria-valuetext={`${value} ${unit}`}
        onChange={(e) => onChange(+e.target.value)}
        className="ski-range mt-3"
        style={{ '--p': `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
      />
    </div>
  )
}

export function SlopeSim() {
  const [speed, setSpeed] = useState(9)
  const [angle, setAngle] = useState(10)
  const lvl = levelOf(speed, angle)
  // A belt stripe is 28px; faster belt = shorter loop.
  const dur = `${(28 / (speed * 9)).toFixed(3)}s`

  return (
    <div className="grid overflow-hidden rounded-[1.75rem] bg-[#0f1726] ring-1 ring-white/10 lg:grid-cols-[1.55fr_1fr]">
      <div className="ski-stage relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[25rem]">
        <div className="absolute top-[58%] left-1/2 w-[125%] transition-transform duration-500 ease-out" style={{ transform: `translate(-50%, -50%) rotate(${angle}deg)` }} aria-hidden="true">
          <div className="relative h-[11rem]">
            {/* Railing along the slope, behind the skier */}
            <div className="absolute inset-x-0 bottom-[6.6rem] h-[2px] bg-white/25" />
            <div className="absolute inset-x-0 bottom-[3.75rem] h-[2.85rem] [background-image:linear-gradient(90deg,rgb(255_255_255/.14)_2px,transparent_2px)] [background-size:88px_100%] [background-position:20px_0]" />
            {/* The skier stays in place; the belt runs up the slope under them */}
            <div className="absolute bottom-[3.35rem] left-1/2 -ml-[3.2rem] sm:-ml-[3.64rem] lg:bottom-[3.2rem] lg:-ml-[4.55rem]">
              <Skier className="ski-bob h-28 w-auto sm:h-32 lg:h-40" />
            </div>
            <div className="ski-belt absolute inset-x-0 bottom-[2.5rem] h-5" style={{ '--belt': dur } as CSSProperties} />
            <div className="absolute inset-x-0 bottom-0 h-10 bg-[linear-gradient(180deg,#1c2a42,#0b111c)]" />
          </div>
        </div>
        <p className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13.5px] font-semibold text-white ring-1 ring-white/15 backdrop-blur" aria-live="polite">
          <span className="size-2.5 rounded-full ring-1 ring-white/50" style={{ background: pistes[lvl.piste] }} aria-hidden="true" />
          {lvl.title}
        </p>
      </div>

      <div className="flex flex-col justify-center gap-8 border-t border-white/10 p-6 text-white sm:p-8 lg:border-t-0 lg:border-l">
        <Control label="სიჩქარე" unit="კმ/სთ" value={speed} min={4} max={20} onChange={setSpeed} />
        <Control label="დახრილობა" unit="°" value={angle} min={6} max={18} onChange={setAngle} />
      </div>
    </div>
  )
}

/** Side view, facing downhill (right), knees bent, leaning into the slope. Light colours, for the dark stage. */
function Skier({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 110" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* poles, angled back */}
      <path d="M64 56 34 101" stroke="#64748b" strokeWidth="2" />
      <path d="M70 54 40 101" stroke="#cbd5e1" strokeWidth="2.2" />
      {/* legs: knees forward */}
      <path d="M40 62 54 78 46 100" stroke="#94a3b8" strokeWidth="9" />
      <path d="M44 62 59 79 52 100" stroke="#e2e8f0" strokeWidth="9" />
      {/* jacket and arms */}
      <path d="M41 62 52 37" stroke="#3b82f6" strokeWidth="16" />
      <path d="M51 41 58 50 64 56" stroke="#2563eb" strokeWidth="6" />
      <path d="M54 41 63 49 70 54" stroke="#60a5fa" strokeWidth="6.5" />
      {/* helmet and goggles */}
      <circle cx="58" cy="25" r="8.5" fill="#f8fafc" />
      <rect x="59" y="21.5" width="9" height="5.5" rx="2.5" fill="#f59e0b" />
      {/* skis */}
      <path d="M8 104h76c5 0 8-2 9.5-6" stroke="#f97316" strokeWidth="3.6" />
    </svg>
  )
}

/* ---------- 2. Prices: who, and how many lessons ---------- */

const groups = [
  { id: 'adult', label: 'ზრდასრული', price: 50, note: 'ინსტრუქტორთან' },
  { id: 'kid', label: 'ბავშვი', price: 45, note: '4–12 წელი' },
  { id: 'pair', label: 'ორნი ერთად', price: 80, note: 'ფასი ორივესთვის' },
] as const
type GroupId = (typeof groups)[number]['id']

const packs = [
  { n: 1, label: '1 გაკვეთილი', off: 0 },
  { n: 5, label: '5 გაკვეთილი', off: 10 },
  { n: 10, label: '10 გაკვეთილი', off: 20 },
]

/** Round to the nearest 5 ₾, so package prices look like prices. */
const round5 = (n: number) => Math.round(n / 5) * 5

export function Prices() {
  const [group, setGroup] = useState<GroupId>('adult')
  const g = groups.find((x) => x.id === group)!

  return (
    <div>
      <div role="radiogroup" aria-label="ვისთვის" className="flex rounded-full bg-white p-1 ring-1 ring-[#0b111c]/10 sm:inline-flex">
        {groups.map((x) => {
          const on = x.id === group
          return (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setGroup(x.id)}
              className={`h-11 flex-auto rounded-full px-1.5 text-[13.5px] font-semibold whitespace-nowrap transition sm:px-6 sm:text-[14.5px] ${on ? 'bg-[#0b111c] text-white' : 'text-[#3c4757] hover:text-[#0b111c]'}`}
            >
              {x.label}
            </button>
          )
        })}
      </div>

      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {packs.map((p, i) => {
          const each = round5(g.price * (1 - p.off / 100))
          const dark = i === 1
          return (
            <li key={p.n} className={`rounded-[1.5rem] p-6 sm:p-7 ${dark ? 'bg-[#0b111c] text-white' : 'bg-white ring-1 ring-[#0b111c]/[0.08]'}`}>
              <div className="flex items-center justify-between gap-3">
                <p className="text-[15.5px] font-semibold">{p.label}</p>
                {p.off ? <span className={`rounded-full px-2.5 py-1 text-[12.5px] leading-none font-bold ${dark ? 'bg-[#2563eb] text-white' : 'bg-[#e8efff] text-[#1d4ed8]'}`}>−{p.off}%</span> : null}
              </div>
              <p key={group} className="ski-pop mt-7 text-[3.25rem] leading-none font-bold tracking-tight tabular-nums">
                {each * p.n}
                <span className="ml-1 text-[1.4rem] font-semibold">₾</span>
              </p>
              <p className={`mt-3 text-[14.5px] ${dark ? 'text-white/60' : 'text-[#5b6676]'}`}>
                {p.n > 1 ? `${each} ₾ თითო · ${g.note}` : `${lesson.minutes} წუთი · ${g.note}`}
              </p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
