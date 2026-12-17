'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Search, X } from 'lucide-react'
import { CollectionIcon } from './icons'
import { Photo } from './Photo'
import { haystack, matches, matchingDishes } from '@/lib/search'
import { cuisines, neighborhoods } from '@/lib/taxonomy'
import { venuePath } from '@/lib/site'
import type { VenueSummary } from '@/lib/types'
import type { NavCollection } from './Header'

let indexPromise: Promise<VenueSummary[]> | null = null
function loadIndex() {
  indexPromise ??= fetch('/api/search-index')
    .then((r) => (r.ok ? r.json() : []))
    .catch(() => {
      indexPromise = null
      return []
    })
  return indexPromise
}

export function SearchDialog({ onClose, collections }: { onClose: () => void; collections: NavCollection[] }) {
  const router = useRouter()
  const input = useRef<HTMLInputElement>(null)
  const [q, setQ] = useState('')
  const [index, setIndex] = useState<{ v: VenueSummary; hay: string }[] | null>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    input.current?.focus()
    loadIndex().then((list) => setIndex(list.map((v) => ({ v, hay: haystack(v) }))))
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prev
    }
  }, [])

  const results = useMemo(() => {
    if (!index || !q.trim()) return []
    return index.filter((x) => matches(x.hay, q)).slice(0, 7)
  }, [index, q])

  const go = (href: string) => {
    onClose()
    router.push(href)
  }

  const submit = () => {
    const pick = results[active]
    if (pick && q.trim()) return go(venuePath(pick.v.slug))
    go(q.trim() ? `/restaurants?q=${encodeURIComponent(q.trim())}` : '/restaurants')
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-night/45 p-3 pt-[8vh] sm:p-6 sm:pt-[12vh]" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="ძებნა" className="w-full max-w-xl overflow-hidden rounded-2xl bg-surface shadow-pop">
        <form
          className="flex items-center gap-3 border-b border-line px-4"
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            submit()
          }}
        >
          <Search className="size-5 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={input}
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setActive(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose()
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setActive((a) => Math.min(a + 1, Math.max(results.length - 1, 0)))
              }
              if (e.key === 'ArrowUp') {
                e.preventDefault()
                setActive((a) => Math.max(a - 1, 0))
              }
            }}
            placeholder="რესტორანი, სამზარეულო ან კერძი"
            aria-label="ძებნა"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${results[active].v.slug}` : undefined}
            autoComplete="off"
            enterKeyHint="search"
            className="h-14 min-w-0 flex-1 bg-transparent text-[1.0625rem] outline-none placeholder:text-faint"
          />
          <button type="button" onClick={onClose} className="grid size-9 shrink-0 place-items-center rounded-full text-muted hover:bg-sunken hover:text-ink" aria-label="დახურვა">
            <X className="size-5" aria-hidden="true" />
          </button>
        </form>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {q.trim() ? (
            <>
              {index === null ? <p className="px-3 py-6 text-center text-sm text-muted">იტვირთება…</p> : null}
              {index && results.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-muted">
                  „{q}“ ვერ მოიძებნა. სცადე სხვა სიტყვა, მაგალითად „ხინკალი“ ან „პიცა“.
                </p>
              ) : null}
              <ul id="search-results" role="listbox" aria-label="შედეგები">
                {results.map(({ v }, i) => {
                  const dishes = matchingDishes(v, q)
                  return (
                    <li key={v.slug} id={`sr-${v.slug}`} role="option" aria-selected={i === active}>
                      <Link
                        href={venuePath(v.slug)}
                        onClick={onClose}
                        onPointerEnter={() => setActive(i)}
                        className={`flex items-center gap-3 rounded-xl p-2 ${i === active ? 'bg-sunken' : ''}`}
                      >
                        <Photo src={v.cover} alt="" ratio={1} widths={[96]} className="size-12 shrink-0 rounded-lg" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-semibold">{v.name}</span>
                          <span className="block truncate text-sm text-muted">
                            {dishes.length
                              ? `მენიუში: ${dishes.join(', ')}`
                              : [v.cuisines.slice(0, 2).map((c) => cuisines[c]).join(', '), v.district ? neighborhoods[v.district] : ''].filter(Boolean).join(' · ')}
                          </span>
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
              <button type="button" onClick={() => go(`/restaurants?q=${encodeURIComponent(q.trim())}`)} className="mt-1 flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-accent hover:bg-accent-soft">
                ყველა შედეგი „{q.trim()}“
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </>
          ) : (
            <div className="p-2">
              <p className="mb-3 text-sm font-semibold text-muted">რას მიირთმევ დღეს?</p>
              <div className="flex flex-wrap gap-2">
                {collections.slice(0, 10).map((c) => (
                  <Link key={c.id} href={`/restaurants?cat=${c.id}`} onClick={onClose} className="chip">
                    <CollectionIcon name={c.icon} className="size-4 text-accent" />
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
