'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Check, LoaderCircle, Phone, RotateCcw, X } from 'lucide-react'
import { useAdmin } from './AdminShell'
import { StatusBadge, statusLabels } from '../account/StatusBadge'
import { errorMessage } from '@/lib/firebase/errors'
import { longDate } from '@/lib/format'
import { addDays, tbilisiNow } from '@/lib/hours'
import type { Reservation, ReservationStatus } from '@/lib/types'

type Filter = 'pending' | 'confirmed' | 'all'

export function ReservationsBoard({ preview = false }: { preview?: boolean }) {
  const { isAdmin, managedIds } = useAdmin()
  const today = tbilisiNow().date
  const [from, setFrom] = useState(preview ? today : addDays(today, -7))
  const [filter, setFilter] = useState<Filter>('pending')
  const [venue, setVenue] = useState('')
  const [list, setList] = useState<Reservation[] | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState('')

  const load = useCallback(async () => {
    setError('')
    try {
      const m = await import('@/lib/firebase/reservations')
      const rows = isAdmin ? await m.listReservationsFrom(from) : (await Promise.all(managedIds.map((id) => m.listRestaurantReservations(id)))).flat().filter((r) => r.date >= from)
      setList(rows.sort((a, b) => `${a.date} ${a.start}`.localeCompare(`${b.date} ${b.start}`)))
    } catch (e) {
      setError(errorMessage(e, 'ჯავშნები ვერ ჩაიტვირთა.'))
      setList([])
    }
  }, [isAdmin, managedIds, from])

  useEffect(() => {
    void load()
  }, [load])

  const act = async (r: Reservation, status: ReservationStatus) => {
    let note: string | undefined
    if (status === 'declined' || status === 'cancelled') {
      const input = window.prompt(`${statusLabels[status]} — მიზეზი სტუმრისთვის (არასავალდებულო):`, r.managerNote ?? '')
      if (input === null) return
      note = input.trim()
    }
    setBusy(r.id)
    try {
      const m = await import('@/lib/firebase/reservations')
      await m.setReservationStatus(r.id, status, note)
      setList((l) => l?.map((x) => (x.id === r.id ? { ...x, status, managerNote: note ?? x.managerNote } : x)) ?? null)
    } catch (e) {
      setError(errorMessage(e))
    }
    setBusy('')
  }

  const venues = useMemo(() => [...new Map((list ?? []).map((r) => [r.restaurantId, r.restaurantName])).entries()], [list])
  const shown = (list ?? []).filter((r) => (filter === 'all' || r.status === filter) && (!venue || r.restaurantId === venue)).slice(0, preview ? 6 : undefined)
  const pendingCount = (list ?? []).filter((r) => r.status === 'pending').length

  return (
    <div>
      {!preview ? (
        <div className="mb-5 flex flex-wrap items-end gap-3">
          <div className="flex rounded-xl bg-sunken p-1 text-sm font-semibold" role="tablist">
            {(['pending', 'confirmed', 'all'] as const).map((f) => (
              <button key={f} type="button" role="tab" aria-selected={filter === f} onClick={() => setFilter(f)} className={`h-9 rounded-lg px-3 ${filter === f ? 'bg-surface shadow-card' : 'text-muted hover:text-ink'}`}>
                {f === 'pending' ? `მოლოდინში${pendingCount ? ` (${pendingCount})` : ''}` : f === 'confirmed' ? 'დადასტურებული' : 'ყველა'}
              </button>
            ))}
          </div>
          {venues.length > 1 ? (
            <select className="field h-11 w-auto min-w-48" value={venue} onChange={(e) => setVenue(e.target.value)} aria-label="რესტორანი">
              <option value="">ყველა რესტორანი</option>
              {venues.map(([id, name]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          ) : null}
          <label className="flex items-center gap-2 text-sm text-muted">
            თარიღიდან
            <input type="date" className="field h-11 w-auto" value={from} onChange={(e) => e.target.value && setFrom(e.target.value)} />
          </label>
          <button type="button" className="btn btn-outline btn-sm h-11" onClick={() => void load()}>
            <RotateCcw className="size-4" aria-hidden="true" />
            განახლება
          </button>
        </div>
      ) : null}

      {error ? (
        <p className="mb-4 rounded-lg bg-accent-soft px-3 py-2 text-sm text-accent-hover" role="alert">
          {error}
        </p>
      ) : null}

      {list === null ? (
        <div className="space-y-3" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skeleton h-24 rounded-xl" />
          ))}
        </div>
      ) : shown.length ? (
        <ul className="space-y-3">
          {shown.map((r) => (
            <li key={r.id} className="grid grid-cols-1 gap-3 rounded-xl border border-line bg-surface p-4 md:grid-cols-[9rem_1fr_auto] md:items-center">
              <div>
                <p className="font-bold">
                  {r.date === today ? 'დღეს' : longDate(r.date)}
                </p>
                <p className="text-lg font-extrabold tabular-nums">
                  {r.start}
                  {r.end ? <span className="text-sm font-medium text-muted"> – {r.end}</span> : null}
                </p>
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{r.name}</span>
                  <span className="text-sm text-muted">· {r.partySize} სტუმარი</span>
                  <StatusBadge status={r.status} />
                </div>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-ink-2">
                  <a href={`tel:${r.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-1 font-medium hover:text-accent">
                    <Phone className="size-3.5" aria-hidden="true" />
                    {r.phone}
                  </a>
                  <span className="text-muted">{r.restaurantName}</span>
                  <span className="text-xs tracking-wider text-faint">{r.id.slice(0, 6).toUpperCase()}</span>
                </p>
                {r.note ? <p className="mt-1.5 text-sm">„{r.note}“</p> : null}
                {r.managerNote ? <p className="mt-1 text-sm text-muted">შენიშვნა: {r.managerNote}</p> : null}
              </div>
              <div className="flex flex-wrap gap-2 md:justify-end">
                {busy === r.id ? <LoaderCircle className="size-5 animate-spin text-muted" aria-label="ინახება" /> : null}
                {r.status === 'pending' ? (
                  <>
                    <button type="button" className="btn btn-sm bg-green text-white hover:bg-green/90" disabled={Boolean(busy)} onClick={() => act(r, 'confirmed')}>
                      <Check className="size-4" aria-hidden="true" />
                      დადასტურება
                    </button>
                    <button type="button" className="btn btn-outline btn-sm" disabled={Boolean(busy)} onClick={() => act(r, 'declined')}>
                      <X className="size-4" aria-hidden="true" />
                      უარყოფა
                    </button>
                  </>
                ) : r.status === 'confirmed' ? (
                  <button type="button" className="btn btn-outline btn-sm" disabled={Boolean(busy)} onClick={() => act(r, 'cancelled')}>
                    გაუქმება
                  </button>
                ) : (
                  <button type="button" className="btn btn-ghost btn-sm" disabled={Boolean(busy)} onClick={() => act(r, 'pending')}>
                    დაბრუნება მოლოდინში
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-dashed border-line-2 bg-surface p-8 text-center text-muted">
          {preview ? 'ახალი ჯავშნები არ არის.' : filter === 'pending' ? 'დასადასტურებელი ჯავშნები არ არის.' : 'ამ პერიოდში ჯავშნები არ არის.'}
        </div>
      )}
      {preview && (list?.length ?? 0) > 0 ? (
        <Link href="/admin/reservations" className="mt-4 inline-block text-sm font-semibold text-accent hover:underline">
          ყველა ჯავშანი
        </Link>
      ) : null}
    </div>
  )
}
