import { Phone } from 'lucide-react'
import { asset, site, whatsappLink } from '@/config/site'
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

/**
 * Strip on top of a personal demo (urigod.ge/p/…): says whom it was made for, the price,
 * and a button that writes to us that the owner likes it.
 */
export function PersonalBar({ name, price, time }: { name: string; price: number; time: string }) {
  return (
    <div
      data-demo-bar
      className="relative z-[60] flex min-h-10 items-center justify-center gap-x-3 gap-y-1 bg-[#0d0d0d] px-4 py-2 font-sans text-[12.5px] leading-snug text-white/70"
    >
      <span className="flex min-w-0 items-center gap-2">
        <span className="size-1.5 shrink-0 rounded-full bg-[#ff5a1f]" aria-hidden="true" />
        <span className="text-balance">
          <span className="font-semibold text-white">{name}</span> — თქვენი საიტის დემო
          <span className="hidden sm:inline">
            {' '}
            <span className="text-white/30">·</span> {price}₾, მზად იქნება {time}
          </span>
        </span>
      </span>
      <a
        href={whatsappLink(undefined, `გამარჯობა! ${name}-ის საიტის დემო ვნახე და მომწონს`)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full bg-[#ff5a1f] px-3 text-[12.5px] font-semibold text-[#111] transition hover:brightness-110"
      >
        მომწონს
        <span aria-hidden="true">→</span>
      </a>
    </div>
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

/**
 * Phone number shown on the demos. Every call button on a demo opens the "this is a demo" note anyway,
 * so the visible number is our own (from src/config/site.ts) instead of a fake "5XX XX XX XX".
 */
export const DEMO_PHONE = site.contacts.whatsappLabel

/**
 * A real map (OpenStreetMap) of the given spot, as real sites have. The map itself does not take touches,
 * so it never traps scrolling on a phone; tapping it opens Google Maps. The embed is cropped 72px top and bottom
 * (its zoom buttons and its attribution bar, which wraps on narrow phones), so the pin stays centred; our own credit is shown instead.
 * `mapClassName` can tint the map to the site's colours, e.g. "[filter:grayscale(.5)_sepia(.2)]"
 * or, for dark sites, "[filter:invert(.92)_hue-rotate(180deg)_saturate(.6)_brightness(.9)]".
 */
export function RealMap({
  lat,
  lon,
  label,
  query,
  zoom = 'street',
  className = '',
  mapClassName = '',
  buttonClassName = 'bg-white/95 text-[#111]',
  creditClassName = 'text-black/55 [text-shadow:0_0_3px_#fff]',
}: {
  lat: number
  lon: number
  label: string
  /** What to search on Google Maps, e.g. "ჭავჭავაძის გამზირი 37, თბილისი". */
  query: string
  zoom?: 'street' | 'district'
  className?: string
  mapClassName?: string
  buttonClassName?: string
  /** The © OpenStreetMap line: keep it readable on the map's colours. */
  creditClassName?: string
}) {
  const dLon = zoom === 'street' ? 0.006 : 0.016
  const dLat = dLon * 0.62
  const bbox = [lon - dLon, lat - dLat, lon + dLon, lat + dLat].map((n) => n.toFixed(5)).join(',')
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Faint street grid while the map loads (the embed can take several seconds on a phone); the map covers it. */}
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.09] [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:36px_36px] [background-position:center]"
      />
      <iframe
        src={src}
        title={`${label} — რუკა`}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-[-72px] h-[calc(100%+144px)] w-full border-0 ${mapClassName}`}
      />
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} — რუკაზე ნახვა`}
        className="group absolute inset-0"
      >
        <span
          className={`absolute bottom-3 left-3 rounded-full px-3.5 py-2 text-[13px] font-semibold shadow-md transition group-hover:brightness-95 ${buttonClassName}`}
        >
          რუკაზე ნახვა ↗
        </span>
      </a>
      <span className={`pointer-events-none absolute right-1.5 bottom-1 text-[10px] ${creditClassName}`}>
        © OpenStreetMap
      </span>
    </div>
  )
}
