'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { Heart } from 'lucide-react'
import { VenueCard } from '../VenueCard'
import { mergeFavorites, useFavorites, useFavoritesReady } from '@/lib/favorites-store'
import { tbilisiNow, type TbilisiNow } from '@/lib/hours'
import { useAuth } from '@/lib/use-auth'
import type { VenueSummary } from '@/lib/types'

export function FavoritesView({ venues, now: serverNow }: { venues: VenueSummary[]; now: TbilisiNow }) {
  const ready = useFavoritesReady()
  const favorites = useFavorites()
  const { state } = useAuth()
  const [now, setNow] = useState(serverNow)
  const [synced, setSynced] = useState(false)

  useEffect(() => setNow(tbilisiNow()), [])

  // Signed in: bring in favorites saved on other devices and upload the ones only this browser has.
  useEffect(() => {
    if (state.status !== 'in' || !state.profile || synced) return
    const uid = state.user.uid
    setSynced(true)
    import('@/lib/firebase/favorites')
      .then(async (m) => {
        const remote = await m.listFavorites(uid)
        const onlyHere = mergeFavorites(remote)
        await Promise.all(onlyHere.map((slug) => m.addFavorite(uid, slug)))
      })
      .catch(() => {})
  }, [state, synced])

  const list = useMemo(() => favorites.map((slug) => venues.find((v) => v.slug === slug)).filter((v): v is VenueSummary => Boolean(v)), [favorites, venues])

  if (!ready) {
    return (
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-busy="true" aria-label="იტვირთება">
        {Array.from({ length: 4 }, (_, i) => (
          <li key={i} className="skeleton aspect-[4/4.6] rounded-2xl" />
        ))}
      </ul>
    )
  }

  if (!list.length) {
    return (
      <div className="flex flex-col items-center rounded-[var(--radius-card)] border border-dashed border-line-2 bg-surface px-6 py-16 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-accent-soft text-accent">
          <Heart className="size-7" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-xl font-bold">რჩეულები ჯერ ცარიელია</h2>
        <p className="mt-2 max-w-sm text-muted">დააჭირე გულს რესტორნის ბარათზე და ის აქ შეინახება — ასე ადვილად იპოვი მოგვიანებით.</p>
        <Link href="/restaurants" className="btn btn-dark mt-6">
          რესტორნების ნახვა
        </Link>
      </div>
    )
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((v) => (
          <li key={v.slug}>
            <VenueCard venue={v} now={now} />
          </li>
        ))}
      </ul>
      {state.status === 'out' ? (
        <p className="mt-8 text-sm text-muted">
          რჩეულები ამ ბრაუზერშია შენახული.{' '}
          <Link href="/account" className="font-semibold text-accent hover:underline">
            შედი ანგარიშზე
          </Link>
          , რომ ყველა მოწყობილობაზე გამოჩნდეს.
        </p>
      ) : null}
    </>
  )
}
