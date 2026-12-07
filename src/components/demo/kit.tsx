import { Phone } from 'lucide-react'
import { asset } from '@/config/site'
import { WhatsAppIcon } from '../icons'

/** Thin strip on top of every demo: says it is a demo and links back to the main site. */
export function DemoBar() {
  return (
    <a
      href={asset('/')}
      data-demo-bar
      className="group relative z-[60] flex min-h-9 items-center justify-center gap-2 bg-[#0d0d0d] px-4 py-2 text-center font-sans text-[12.5px] leading-snug text-white/70 transition-colors hover:text-white"
    >
      <span className="size-1.5 shrink-0 rounded-full bg-[#ff5a1f]" aria-hidden="true" />
      <span className="text-balance">
        ეს არის დემო — შენი საიტიც ასეთი იქნება <span className="text-white/30">·</span>{' '}
        <span className="font-semibold whitespace-nowrap text-white">
          urigod.ge{' '}
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
            →
          </span>
        </span>
      </span>
    </a>
  )
}

/** Call + WhatsApp buttons pinned to the bottom of the screen on phones. */
export function CallBar({
  className = '',
  callClassName = '',
  whatsappClassName = '',
}: {
  className?: string
  callClassName?: string
  whatsappClassName?: string
}) {
  const btn =
    'flex h-12 items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition active:scale-[0.97]'
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] md:hidden ${className}`}
    >
      <button type="button" data-demo-action="call" className={`${btn} ${callClassName}`}>
        <Phone className="size-[18px]" aria-hidden="true" />
        დარეკვა
      </button>
      <button type="button" data-demo-action="whatsapp" className={`${btn} ${whatsappClassName}`}>
        <WhatsAppIcon className="size-[19px]" />
        WhatsApp
      </button>
    </div>
  )
}

type MapColors = {
  land: string
  block: string
  road: string
  park: string
  water: string
  pin: string
  pinText: string
}

/** Drawn map of a neighbourhood with a pin. Light on the phone (no Google Maps embed), opens the real map on tap. */
export function DemoMap({
  colors,
  label,
  query,
  className = '',
}: {
  colors: MapColors
  label: string
  /** What to search on Google Maps, e.g. "ვაკე, თბილისი". */
  query: string
  className?: string
}) {
  const c = colors
  const blocks = [
    [18, 22, 70, 46],
    [104, 18, 64, 52],
    [184, 26, 88, 40],
    [290, 14, 92, 56],
    [22, 92, 58, 62],
    [96, 96, 74, 54],
    [252, 96, 54, 66],
    [322, 90, 66, 44],
    [16, 176, 66, 54],
    [196, 186, 70, 44],
    [282, 182, 104, 50],
    [30, 250, 80, 40],
    [128, 252, 92, 38],
    [240, 250, 60, 40],
    [318, 246, 70, 44],
  ]
  return (
    <a
      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative block overflow-hidden ${className}`}
      aria-label={`${label} — რუკაზე ნახვა`}
    >
      <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="300" fill={c.land} />
        <path d="M-10 238 C 80 210, 120 286, 210 262 S 330 220, 410 246 L 410 310 L -10 310 Z" fill={c.water} />
        <path d="M120 160 h70 a10 10 0 0 1 10 10 v40 a10 10 0 0 1 -10 10 h-70 a10 10 0 0 1 -10 -10 v-40 a10 10 0 0 1 10 -10z" fill={c.park} />
        {blocks.map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx="5" fill={c.block} />
        ))}
        <g stroke={c.road} strokeLinecap="round" fill="none">
          <path d="M-10 80 L 410 72" strokeWidth="11" />
          <path d="M236 -10 C 228 90, 246 180, 226 310" strokeWidth="11" />
          <path d="M-10 166 L 410 172" strokeWidth="6" />
          <path d="M90 -10 L 86 310" strokeWidth="6" />
          <path d="M310 -10 L 316 240" strokeWidth="6" />
          <path d="M-10 240 L 410 236" strokeWidth="4" />
        </g>
      </svg>
      <div className="absolute top-1/2 left-[57%] -translate-x-1/2 -translate-y-full">
        <div className="relative flex flex-col items-center">
          <span
            className="rounded-full px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap shadow-lg"
            style={{ background: c.pin, color: c.pinText }}
          >
            {label}
          </span>
          <span className="-mt-1 size-3 rotate-45" style={{ background: c.pin }} aria-hidden="true" />
          <span className="relative mt-1 size-3 rounded-full" style={{ background: c.pin }} aria-hidden="true">
            <span className="absolute inset-0 animate-ping rounded-full opacity-60" style={{ background: c.pin }} />
          </span>
        </div>
      </div>
      <span className="absolute right-3 bottom-3 rounded-full bg-white/90 px-3.5 py-2 text-[13px] font-semibold text-[#111] shadow-md transition group-hover:bg-white">
        რუკაზე ნახვა ↗
      </span>
    </a>
  )
}
