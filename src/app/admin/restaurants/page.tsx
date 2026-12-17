'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ExternalLink, Pencil, Plus, Search } from 'lucide-react'
import { useAdmin } from '@/components/admin/AdminShell'
import { useRestaurants } from '@/components/admin/useRestaurants'
import { Photo } from '@/components/Photo'
import { venuePath } from '@/lib/site'
import { neighborhoods } from '@/lib/taxonomy'

export default function AdminRestaurants() {
  const { isAdmin } = useAdmin()
  const { list, error } = useRestaurants()
  const [q, setQ] = useState('')
  const shown = (list ?? []).filter((r) => !q.trim() || `${r.data.name?.ka} ${r.data.name?.en} ${r.id}`.toLowerCase().includes(q.trim().toLowerCase()))

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">{isAdmin ? 'რესტორნები' : 'ჩემი რესტორანი'}</h1>
          <p className="mt-1 text-muted">ცვლილებები საიტზე დაახლოებით ერთ წუთში ჩანს.</p>
        </div>
        {isAdmin ? (
          <Link href="/admin/restaurants/edit?new=1" className="btn btn-primary">
            <Plus className="size-4" aria-hidden="true" />
            ახალი რესტორანი
          </Link>
        ) : null}
      </div>

      {isAdmin && (list?.length ?? 0) > 6 ? (
        <label className="relative mb-4 block max-w-sm">
          <span className="sr-only">ძებნა</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input type="search" className="field h-11 pl-9" placeholder="ძებნა" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      ) : null}

      {error ? (
        <p className="mb-4 rounded-lg bg-accent-soft px-3 py-2 text-sm text-accent-hover" role="alert">
          {error}
        </p>
      ) : null}

      {list === null ? (
        <div className="space-y-3" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skeleton h-20 rounded-xl" />
          ))}
        </div>
      ) : shown.length ? (
        <ul className="divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
          {shown.map(({ id, data }) => (
            <li key={id} className="flex flex-wrap items-center gap-4 p-4">
              <Photo src={data.coverImage || data.images?.[0]} alt="" ratio={1} widths={[128]} className="size-14 shrink-0 rounded-xl" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold">{data.name?.ka || data.name?.en || id}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${data.status === 'published' ? 'bg-green-soft text-green' : 'bg-sunken text-muted'}`}>{data.status === 'published' ? 'გამოქვეყნებული' : 'დრაფტი'}</span>
                  {data.booking?.enabled ? <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-hover">ჯავშანი ჩართულია</span> : null}
                </div>
                <p className="mt-0.5 truncate text-sm text-muted">
                  {[data.neighborhood ? neighborhoods[data.neighborhood] : '', `${(data.menu ?? []).reduce((n, s) => n + (s.items?.length ?? 0), 0)} კერძი`, `${(data.images ?? []).length} ფოტო`].filter(Boolean).join(' · ')}
                </p>
              </div>
              <div className="flex gap-2">
                {data.status === 'published' ? (
                  <a href={venuePath(id)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm" aria-label="საიტზე ნახვა">
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                ) : null}
                <Link href={`/admin/restaurants/edit?id=${encodeURIComponent(id)}`} className="btn btn-outline btn-sm">
                  <Pencil className="size-4" aria-hidden="true" />
                  რედაქტირება
                </Link>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-dashed border-line-2 bg-surface p-8 text-center text-muted">{isAdmin ? 'რესტორნები ჯერ არ არის.' : 'შენს ანგარიშზე რესტორანი ჯერ არ არის მიბმული.'}</div>
      )}
    </div>
  )
}
