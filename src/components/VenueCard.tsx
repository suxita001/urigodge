import Link from 'next/link'
import { Star } from 'lucide-react'
import { FavoriteButton } from './FavoriteButton'
import { OpenStatus } from './OpenStatus'
import { Photo } from './Photo'
import { openState, type TbilisiNow } from '@/lib/hours'
import { priceSigns } from '@/lib/format'
import { cuisines, neighborhoods } from '@/lib/taxonomy'
import { venuePath } from '@/lib/site'
import type { VenueSummary } from '@/lib/types'

export function Rating({ value, className = '' }: { value?: number; className?: string }) {
  if (!value) return <span className={`rounded-md bg-sunken px-1.5 py-0.5 text-xs font-semibold text-ink-2 ${className}`}>ახალი</span>
  return (
    <span className={`inline-flex items-center gap-1 font-semibold ${className}`} aria-label={`რეიტინგი ${value.toFixed(1)} 5-დან`}>
      <Star className="size-4 fill-star text-star" aria-hidden="true" />
      {value.toFixed(1)}
    </span>
  )
}

export function DemoTag({ className = '' }: { className?: string }) {
  return (
    <span className={`rounded-md bg-ink/80 px-1.5 py-0.5 text-[0.6875rem] font-semibold tracking-wide text-white ${className}`} title="სადემონსტრაციო რესტორანი">
      დემო
    </span>
  )
}

type Props = {
  venue: VenueSummary
  now: TbilisiNow
  priority?: boolean
  sizes?: string
  /** A line under the name instead of cuisine and district, e.g. which dishes matched a search. */
  hint?: string
}

export function VenueCard({ venue: v, now, priority, sizes = '(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw', hint }: Props) {
  const cuisine = v.cuisines.slice(0, 2).map((c) => cuisines[c]).join(', ')
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface shadow-card transition-shadow duration-200 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Photo
          src={v.cover}
          alt={v.name}
          ratio={4 / 3}
          widths={[360, 540, 720]}
          sizes={sizes}
          priority={priority}
          className="size-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {v.offer ? <span className="rounded-md bg-accent px-2 py-1 text-xs leading-none font-bold text-white">{v.offer}</span> : null}
            {v.demo ? <DemoTag className="py-1 leading-none" /> : null}
          </div>
          <div className="relative z-10">
            <FavoriteButton slug={v.slug} name={v.name} />
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-[1.0625rem] leading-snug font-bold">
            <Link href={venuePath(v.slug)} className="after:absolute after:inset-0 after:content-['']">
              {v.name}
            </Link>
          </h3>
          <Rating value={v.rating} className="shrink-0 text-sm" />
        </div>
        {hint || !v.district || !cuisine ? (
          <p className="truncate text-sm text-muted">{hint ?? (cuisine || (v.district ? neighborhoods[v.district] : ''))}</p>
        ) : (
          <p className="grid grid-cols-[minmax(0,auto)_auto] text-sm text-muted">
            <span className="truncate">{cuisine}</span>
            <span className="shrink-0 whitespace-pre"> · {neighborhoods[v.district]}</span>
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-1.5 text-sm">
          <OpenStatus hours={v.hours} initial={openState(v.hours, now)} className="min-w-0 truncate" />
          <span className="shrink-0 font-semibold tracking-wider text-ink-2" aria-label={`ფასი: ${v.priceLevel} 3-დან`}>
            {priceSigns(v.priceLevel)}
            <span className="text-line-2">{'₾'.repeat(3 - v.priceLevel)}</span>
          </span>
        </div>
      </div>
    </article>
  )
}
