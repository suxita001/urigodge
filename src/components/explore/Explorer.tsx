'use client'

import { useEffect, useMemo, useState } from 'react'
import { Search, SearchX, SlidersHorizontal, X } from 'lucide-react'
import { VenueCard } from '../VenueCard'
import { CollectionIcon } from '../icons'
import { activeCount, applyFilters, emptyFilters, filtersTitle, filtersToQuery, indexVenues, sortLabels, type Filters, type SortId } from '@/lib/filters'
import { tbilisiNow, type TbilisiNow } from '@/lib/hours'
import { matchingDishes } from '@/lib/search'
import { collectionById, collections, neighborhoods } from '@/lib/taxonomy'
import type { NeighborhoodId, VenueSummary } from '@/lib/types'

type Props = { venues: VenueSummary[]; initial: Filters; now: TbilisiNow; districts: NeighborhoodId[] }

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 py-1.5 text-[0.9375rem]">
      <span>{label}</span>
      <span className="relative inline-flex">
        <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span className="h-6 w-10 rounded-full bg-line-2 transition peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent" />
        <span className="absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition peer-checked:translate-x-4" />
      </span>
    </label>
  )
}

function FilterPanel({ f, set, districts }: { f: Filters; set: (p: Partial<Filters>) => void; districts: NeighborhoodId[] }) {
  return (
    <div className="space-y-7">
      <fieldset>
        <legend className="mb-2 text-sm font-bold">სწრაფი ფილტრები</legend>
        <Toggle label="ახლა ღიაა" checked={f.open} onChange={(open) => set({ open })} />
        <Toggle label="ონლაინ ჯავშანი" checked={f.booking} onChange={(booking) => set({ booking })} />
        <Toggle label="შეთავაზებით" checked={f.offers} onChange={(offers) => set({ offers })} />
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-bold">სამზარეულო</legend>
        <div className="flex flex-wrap gap-2">
          {collections.map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={f.cat === c.id} onClick={() => set({ cat: f.cat === c.id ? '' : c.id })}>
              <CollectionIcon name={c.icon} className="size-4" />
              {c.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-bold">მდებარეობა</legend>
        <select className="field" value={f.district} onChange={(e) => set({ district: e.target.value as NeighborhoodId | '' })} aria-label="რაიონი">
          <option value="">მთელი თბილისი</option>
          {districts.map((d) => (
            <option key={d} value={d}>
              {neighborhoods[d]}
            </option>
          ))}
        </select>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-bold">ფასი</legend>
        <div className="grid grid-cols-3 gap-2">
          {([1, 2, 3] as const).map((p) => (
            <button
              key={p}
              type="button"
              className="chip justify-center"
              aria-pressed={f.price.includes(p)}
              aria-label={['ხელმისაწვდომი', 'საშუალო', 'პრემიუმი'][p - 1]}
              onClick={() => set({ price: f.price.includes(p) ? f.price.filter((x) => x !== p) : [...f.price, p] })}
            >
              {'₾'.repeat(p)}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-bold">რეიტინგი</legend>
        <div className="flex flex-wrap gap-2">
          {([0, 4, 4.5] as const).map((r) => (
            <button key={r} type="button" className="chip" aria-pressed={f.rating === r} onClick={() => set({ rating: r })}>
              {r ? `${r}+ ★` : 'ნებისმიერი'}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  )
}

export function Explorer({ venues, initial, now: serverNow, districts }: Props) {
  const [f, setF] = useState<Filters>(initial)
  const [now, setNow] = useState(serverNow)
  const [sheet, setSheet] = useState(false)
  const index = useMemo(() => indexVenues(venues), [venues])
  const set = (p: Partial<Filters>) => setF((cur) => ({ ...cur, ...p }))

  useEffect(() => {
    const tick = () => setNow(tbilisiNow())
    tick()
    const t = setInterval(tick, 60_000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => {
      const url = `${window.location.pathname}${filtersToQuery(f)}`
      if (url !== `${window.location.pathname}${window.location.search}`) window.history.replaceState(window.history.state, '', url)
    }, 250)
    return () => clearTimeout(t)
  }, [f])

  useEffect(() => {
    document.documentElement.style.overflow = sheet ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [sheet])

  const results = useMemo(() => applyFilters(index, f, now), [index, f, now])
  const active = activeCount(f)

  const chips: { label: string; clear: () => void }[] = [
    ...(f.cat ? [{ label: collectionById[f.cat].label, clear: () => set({ cat: '' }) }] : []),
    ...(f.district ? [{ label: neighborhoods[f.district], clear: () => set({ district: '' }) }] : []),
    ...f.price.map((p) => ({ label: '₾'.repeat(p), clear: () => set({ price: f.price.filter((x) => x !== p) }) })),
    ...(f.rating ? [{ label: `${f.rating}+ ★`, clear: () => set({ rating: 0 }) }] : []),
    ...(f.open ? [{ label: 'ახლა ღიაა', clear: () => set({ open: false }) }] : []),
    ...(f.booking ? [{ label: 'ონლაინ ჯავშანი', clear: () => set({ booking: false }) }] : []),
    ...(f.offers ? [{ label: 'შეთავაზებით', clear: () => set({ offers: false }) }] : []),
  ]

  return (
    <div className="container-x">
      <div className="pt-4 pb-6">
        <h1 className="text-[1.875rem] leading-tight font-extrabold tracking-[-0.015em] sm:text-[2.375rem]">{filtersTitle(f)}</h1>
        <p className="mt-2 text-muted">ფილტრები შედეგებს მაშინვე ცვლის — ბმული შეგიძლია გაუზიარო მეგობარს.</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">ძებნა</span>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={f.q}
            onChange={(e) => set({ q: e.target.value })}
            placeholder="რესტორანი, სამზარეულო ან კერძი — მაგ. ხაჭაპური"
            className="field h-12 pl-11"
            autoComplete="off"
            enterKeyHint="search"
          />
        </label>
        <div className="flex gap-2">
          <button type="button" className="btn btn-outline h-12 shrink-0 px-4 lg:hidden" onClick={() => setSheet(true)} aria-haspopup="dialog">
            <SlidersHorizontal className="size-[18px]" aria-hidden="true" />
            ფილტრები
            {active ? <span className="grid size-5 place-items-center rounded-full bg-accent text-xs text-white">{active}</span> : null}
          </button>
          <label className="relative min-w-0 flex-1 sm:w-56 sm:flex-none">
            <span className="sr-only">დალაგება</span>
            <select className="field h-12 font-medium" value={f.sort} onChange={(e) => set({ sort: e.target.value as SortId })}>
              {(Object.keys(sortLabels) as SortId[]).map((s) => (
                <option key={s} value={s}>
                  {sortLabels[s]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[17rem_1fr]">
        <aside className="hidden lg:block" aria-label="ფილტრები">
          <div className="sticky top-24 rounded-[var(--radius-card)] border border-line bg-surface p-5">
            <FilterPanel f={f} set={set} districts={districts} />
            {active ? (
              <button type="button" onClick={() => setF({ ...emptyFilters, q: f.q, sort: f.sort })} className="mt-6 text-sm font-semibold text-accent hover:underline">
                ფილტრების გასუფთავება
              </button>
            ) : null}
          </div>
        </aside>

        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <p className="mr-2 text-[0.9375rem] text-muted" role="status" aria-live="polite">
              {results.length ? (
                <>
                  ნაპოვნია <strong className="text-ink">{results.length}</strong> ადგილი
                </>
              ) : (
                'ვერაფერი მოიძებნა'
              )}
            </p>
            {chips.map((c) => (
              <button key={c.label} type="button" onClick={c.clear} className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-ink px-3 text-sm font-medium text-white hover:bg-black" aria-label={`${c.label} — ფილტრის მოხსნა`}>
                {c.label}
                <X className="size-3.5" aria-hidden="true" />
              </button>
            ))}
          </div>

          {results.length ? (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((v, i) => {
                const dishes = f.q.trim() ? matchingDishes(v, f.q) : []
                return (
                  <li key={v.slug}>
                    <VenueCard venue={v} now={now} priority={i < 3} sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw" hint={dishes.length ? `მენიუში: ${dishes.join(', ')}` : undefined} />
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="flex flex-col items-center rounded-[var(--radius-card)] border border-dashed border-line-2 bg-surface px-6 py-16 text-center">
              <span className="grid size-14 place-items-center rounded-full bg-sunken text-muted">
                <SearchX className="size-7" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-xl font-bold">ასეთი ადგილი ვერ ვიპოვეთ</h2>
              <p className="mt-2 max-w-sm text-muted">{f.q.trim() ? `„${f.q.trim()}“ — სცადე სხვა სიტყვა ან მოხსენი რამდენიმე ფილტრი.` : 'მოხსენი რამდენიმე ფილტრი ან აირჩიე სხვა რაიონი.'}</p>
              <button type="button" className="btn btn-dark mt-6" onClick={() => setF(emptyFilters)}>
                ყველა რესტორნის ნახვა
              </button>
            </div>
          )}
        </div>
      </div>

      {sheet ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-bg lg:hidden" role="dialog" aria-modal="true" aria-label="ფილტრები">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
            <h2 className="text-lg font-bold">ფილტრები</h2>
            <button type="button" onClick={() => setSheet(false)} className="grid size-10 place-items-center rounded-full hover:bg-sunken" aria-label="დახურვა">
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-6">
            <FilterPanel f={f} set={set} districts={districts} />
          </div>
          <div className="flex shrink-0 gap-3 border-t border-line bg-surface p-4">
            <button type="button" className="btn btn-outline flex-1" onClick={() => setF({ ...emptyFilters, q: f.q, sort: f.sort })} disabled={!active}>
              გასუფთავება
            </button>
            <button type="button" className="btn btn-primary flex-[1.4]" onClick={() => setSheet(false)}>
              {results.length} შედეგის ნახვა
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
