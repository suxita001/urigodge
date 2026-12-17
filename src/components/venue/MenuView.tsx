'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { Photo } from '../Photo'
import { gel } from '@/lib/format'
import { loose } from '@/lib/search'
import { dishTags } from '@/lib/taxonomy'
import type { MenuItem, MenuSection } from '@/lib/types'

function Tags({ item }: { item: MenuItem }) {
  if (!item.tags.length) return null
  return (
    <span className="flex flex-wrap gap-1">
      {item.tags.map((t) => (
        <span
          key={t}
          className={`rounded-md px-1.5 py-0.5 text-[0.6875rem] leading-none font-semibold ${
            t === 'popular' ? 'bg-accent-soft text-accent-hover' : t === 'spicy' ? 'bg-amber-soft text-amber' : t === 'new' ? 'bg-ink text-white' : 'bg-green-soft text-green'
          }`}
        >
          {dishTags[t]}
        </span>
      ))}
    </span>
  )
}

function Dish({ item }: { item: MenuItem }) {
  return (
    <li className={`flex gap-4 py-4 ${item.available ? '' : 'opacity-55'}`}>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h4 className="leading-snug font-semibold">{item.name}</h4>
          <span className="shrink-0 font-bold tabular-nums">{gel(item.price)}</span>
        </div>
        {item.description ? <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p> : null}
        {item.options.length ? <p className="mt-1 text-sm text-ink-2">{item.options.join(' · ')}</p> : null}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Tags item={item} />
          {!item.available ? <span className="text-xs font-semibold text-muted">დროებით არ არის</span> : null}
        </div>
      </div>
      {item.image ? <Photo src={item.image} alt={item.name} ratio={1} widths={[192, 288]} sizes="112px" className="size-24 shrink-0 rounded-xl sm:size-28" /> : null}
    </li>
  )
}

export function MenuView({ sections }: { sections: MenuSection[] }) {
  const [q, setQ] = useState('')
  const [current, setCurrent] = useState(sections[0]?.id)
  const nav = useRef<HTMLDivElement>(null)

  const shown = useMemo(() => {
    const query = q.trim().toLowerCase()
    if (!query) return sections
    const lq = loose(query)
    return sections
      .map((s) => ({
        ...s,
        items: s.items.filter((i) => {
          const text = `${i.name} ${i.description}`.toLowerCase()
          return text.includes(query) || (lq && loose(text).includes(lq))
        }),
      }))
      .filter((s) => s.items.length)
  }, [sections, q])

  useEffect(() => {
    const els = shown.map((s) => document.getElementById(`menu-${s.id}`)).filter((x): x is HTMLElement => Boolean(x))
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setCurrent(visible.target.id.replace('menu-', ''))
      },
      { rootMargin: '-140px 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [shown])

  useEffect(() => {
    const btn = nav.current?.querySelector<HTMLElement>(`[data-id="${current}"]`)
    if (btn && nav.current) nav.current.scrollTo({ left: btn.offsetLeft - 16, behavior: 'smooth' })
  }, [current])

  const count = sections.reduce((n, s) => n + s.items.length, 0)

  return (
    <div>
      <div className="sticky top-[4.25rem] z-20 -mx-4 border-b border-line bg-bg/95 px-4 pt-3 pb-3 backdrop-blur-sm sm:mx-0 sm:px-0">
        {count > 8 ? (
          <label className="relative mb-3 block">
            <span className="sr-only">მენიუში ძებნა</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 size-[18px] -translate-y-1/2 text-muted" aria-hidden="true" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="მოძებნე მენიუში" className="field h-11 pr-10 pl-10 text-[0.9375rem]" />
            {q ? (
              <button type="button" onClick={() => setQ('')} className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-md text-muted hover:text-ink" aria-label="გასუფთავება">
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </label>
        ) : null}
        <div ref={nav} className="scroller flex gap-2 overflow-x-auto" role="navigation" aria-label="მენიუს კატეგორიები">
          {shown.map((s) => (
            <a
              key={s.id}
              data-id={s.id}
              href={`#menu-${s.id}`}
              aria-current={current === s.id ? 'true' : undefined}
              className="chip shrink-0"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(`menu-${s.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                setCurrent(s.id)
              }}
            >
              {s.name}
              <span className="text-xs opacity-60">{s.items.length}</span>
            </a>
          ))}
        </div>
      </div>

      {shown.length ? (
        shown.map((s) => (
          <section key={s.id} id={`menu-${s.id}`} className="scroll-mt-44 pt-6" aria-labelledby={`menu-h-${s.id}`}>
            <h3 id={`menu-h-${s.id}`} className="text-lg font-extrabold">
              {s.name}
            </h3>
            <ul className="divide-y divide-line">
              {s.items.map((i) => (
                <Dish key={i.id} item={i} />
              ))}
            </ul>
          </section>
        ))
      ) : (
        <p className="py-10 text-center text-muted">„{q}“ მენიუში ვერ მოიძებნა.</p>
      )}
    </div>
  )
}
