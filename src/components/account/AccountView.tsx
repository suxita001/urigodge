'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { CalendarDays, Heart, LoaderCircle, LogOut, MailCheck, ShieldCheck, Users } from 'lucide-react'
import { AuthForm } from './AuthForm'
import { StatusBadge } from './StatusBadge'
import { useFavorites } from '@/lib/favorites-store'
import { errorMessage } from '@/lib/firebase/errors'
import { longDate, validPhone } from '@/lib/format'
import { tbilisiNow } from '@/lib/hours'
import { venuePath } from '@/lib/site'
import type { Reservation } from '@/lib/types'
import { isAdminRole, isManagerRole, useAuth } from '@/lib/use-auth'

function Reservations({ uid }: { uid: string }) {
  const [list, setList] = useState<Reservation[] | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState('')

  const load = useCallback(async () => {
    try {
      const m = await import('@/lib/firebase/reservations')
      setList(await m.listMyReservations(uid))
    } catch (e) {
      setError(errorMessage(e))
      setList([])
    }
  }, [uid])

  useEffect(() => {
    void load()
  }, [load])

  const cancel = async (r: Reservation) => {
    if (!window.confirm(`გავაუქმოთ ჯავშანი — ${r.restaurantName}, ${longDate(r.date)}, ${r.start}?`)) return
    setBusy(r.id)
    try {
      const m = await import('@/lib/firebase/reservations')
      await m.cancelMyReservation(r.id)
      await load()
    } catch (e) {
      setError(errorMessage(e))
    }
    setBusy('')
  }

  if (!list) {
    return (
      <div className="space-y-3" aria-busy="true">
        <div className="skeleton h-20 rounded-xl" />
        <div className="skeleton h-20 rounded-xl" />
      </div>
    )
  }

  const today = tbilisiNow().date
  const upcoming = list.filter((r) => r.date >= today)
  const past = list.filter((r) => r.date < today).reverse()

  const Row = ({ r }: { r: Reservation }) => (
    <li className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-4 sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Link href={venuePath(r.restaurantId)} className="font-bold hover:text-accent">
            {r.restaurantName}
          </Link>
          <StatusBadge status={r.status} />
        </div>
        <p className="mt-1 text-sm text-ink-2">
          {longDate(r.date)}, {r.start} · {r.partySize} სტუმარი · <span className="tracking-wider text-muted">{r.id.slice(0, 6).toUpperCase()}</span>
        </p>
        {r.managerNote ? <p className="mt-1.5 text-sm text-muted">რესტორნის შენიშვნა: {r.managerNote}</p> : null}
      </div>
      {(r.status === 'pending' || r.status === 'confirmed') && r.date >= today ? (
        <button type="button" className="btn btn-outline btn-sm self-start sm:self-center" onClick={() => cancel(r)} disabled={busy === r.id}>
          {busy === r.id ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : null}
          გაუქმება
        </button>
      ) : null}
    </li>
  )

  return (
    <div>
      {error ? (
        <p className="mb-3 rounded-lg bg-accent-soft px-3 py-2 text-sm text-accent-hover" role="alert">
          {error}
        </p>
      ) : null}
      {upcoming.length ? (
        <ul className="space-y-3">
          {upcoming.map((r) => (
            <Row key={r.id} r={r} />
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-dashed border-line-2 bg-surface p-6 text-center">
          <p className="text-muted">მომავალი ჯავშნები არ გაქვს.</p>
          <Link href="/restaurants?booking=1" className="mt-3 inline-block font-semibold text-accent hover:underline">
            იპოვე რესტორანი ონლაინ ჯავშნით
          </Link>
        </div>
      )}
      {past.length ? (
        <details className="mt-5">
          <summary className="cursor-pointer text-sm font-semibold text-muted hover:text-ink">წინა ჯავშნები ({past.length})</summary>
          <ul className="mt-3 space-y-3 opacity-80">
            {past.map((r) => (
              <Row key={r.id} r={r} />
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  )
}

function ProfileForm({ uid, name: initialName, phone: initialPhone, onSaved }: { uid: string; name: string; phone: string; onSaved: () => void }) {
  const [name, setName] = useState(initialName)
  const [phone, setPhone] = useState(initialPhone)
  const [state, setState] = useState<'idle' | 'busy' | 'saved'>('idle')
  const [error, setError] = useState('')

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (name.trim().length < 2) return setError('შეიყვანე სახელი.')
    if (phone.trim() && !validPhone(phone)) return setError('ტელეფონის ნომერი არასწორია.')
    setState('busy')
    try {
      const m = await import('@/lib/firebase/auth')
      await m.updateMyProfile(uid, { name, phone })
      setState('saved')
      onSaved()
    } catch (err) {
      setError(errorMessage(err))
      setState('idle')
    }
  }

  return (
    <form onSubmit={save} className="space-y-3.5" noValidate>
      <div>
        <label className="label" htmlFor="p-name">
          სახელი
        </label>
        <input id="p-name" className="field" value={name} onChange={(e) => (setName(e.target.value), setState('idle'))} maxLength={80} autoComplete="name" />
      </div>
      <div>
        <label className="label" htmlFor="p-phone">
          ტელეფონი
        </label>
        <input id="p-phone" type="tel" className="field" value={phone} onChange={(e) => (setPhone(e.target.value), setState('idle'))} maxLength={30} autoComplete="tel" placeholder="5XX XX XX XX" />
        <p className="mt-1.5 text-xs text-muted">ჯავშნისას ავტომატურად შეივსება.</p>
      </div>
      {error ? (
        <p className="rounded-lg bg-accent-soft px-3 py-2 text-sm text-accent-hover" role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit" className="btn btn-dark" disabled={state === 'busy'}>
        {state === 'busy' ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : null}
        {state === 'saved' ? 'შენახულია' : 'შენახვა'}
      </button>
    </form>
  )
}

export function AccountView() {
  const { state, refresh } = useAuth()
  const favCount = useFavorites().length
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (state.status === 'in' && window.location.hash === '#reservations') {
      setTimeout(() => document.getElementById('reservations')?.scrollIntoView({ block: 'start' }), 300)
    }
  }, [state.status])

  if (state.status === 'loading') {
    return (
      <div className="container-x grid grid-cols-1 gap-6 md:grid-cols-2" aria-busy="true" aria-label="იტვირთება">
        <div className="skeleton h-72 rounded-2xl" />
        <div className="skeleton h-72 rounded-2xl" />
      </div>
    )
  }

  if (state.status === 'out') {
    return (
      <div className="container-x grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,26rem)_1fr] md:gap-14">
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-7">
          <AuthForm />
        </div>
        <div className="md:pt-4">
          <h2 className="text-xl font-extrabold">რას გაძლევს ანგარიში</h2>
          <ul className="mt-5 space-y-5">
            {[
              { Icon: CalendarDays, t: 'მაგიდის დაჯავშნა', d: 'ჯავშნები ერთ ადგილას — სტატუსით და გაუქმების შესაძლებლობით.' },
              { Icon: Heart, t: 'რჩეულები ყველგან', d: 'შენახული რესტორნები ტელეფონზეც და კომპიუტერზეც გამოჩნდება.' },
              { Icon: Users, t: 'რესტორნის მართვა', d: 'თუ რესტორნის მენეჯერი ხარ, მართვის პანელი აქედან გაიხსნება.' },
            ].map(({ Icon, t, d }) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-bold">{t}</span>
                  <span className="mt-0.5 block text-[0.9375rem] text-muted">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  const { user, profile } = state
  const staff = isAdminRole(profile) || isManagerRole(profile)

  return (
    <div className="container-x">
      <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:flex-row sm:items-center sm:p-6">
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink text-xl font-bold text-white" aria-hidden="true">
          {(profile?.name || user.email || '?').slice(0, 1).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xl font-extrabold">გამარჯობა, {profile?.name || user.displayName || 'სტუმარო'}</p>
          <p className="truncate text-sm text-muted">{user.email}</p>
          {!user.emailVerified ? (
            <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-sm text-amber">
              ელფოსტა ჯერ დადასტურებული არ არის.
              <button
                type="button"
                className="font-semibold underline disabled:no-underline disabled:opacity-60"
                disabled={sent}
                onClick={async () => {
                  const m = await import('@/lib/firebase/auth')
                  await m.resendVerification()
                  setSent(true)
                }}
              >
                {sent ? 'ბმული გაიგზავნა' : 'ბმულის თავიდან გაგზავნა'}
              </button>
            </p>
          ) : (
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-green">
              <MailCheck className="size-4" aria-hidden="true" />
              ელფოსტა დადასტურებულია
            </p>
          )}
        </div>
        <button
          type="button"
          className="btn btn-outline self-start sm:self-center"
          onClick={async () => {
            const m = await import('@/lib/firebase/auth')
            await m.signOut()
          }}
        >
          <LogOut className="size-[18px]" aria-hidden="true" />
          გასვლა
        </button>
      </div>

      {staff ? (
        <Link href="/admin" className="mt-4 flex items-center gap-4 rounded-[var(--radius-card)] bg-ink p-5 text-white hover:bg-black">
          <ShieldCheck className="size-6 shrink-0" aria-hidden="true" />
          <span className="flex-1">
            <span className="block font-bold">მართვის პანელი</span>
            <span className="block text-sm text-white/70">{isAdminRole(profile) ? 'რესტორნები, ჯავშნები და მომხმარებლები' : 'შენი რესტორნის მენიუ, შეთავაზებები და ჯავშნები'}</span>
          </span>
        </Link>
      ) : null}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_22rem]">
        <section id="reservations" className="scroll-mt-24" aria-labelledby="res-h">
          <h2 id="res-h" className="mb-4 text-xl font-extrabold">
            ჩემი ჯავშნები
          </h2>
          <Reservations uid={user.uid} />
        </section>
        <div className="space-y-6">
          <section className="rounded-[var(--radius-card)] border border-line bg-surface p-5" aria-labelledby="profile-h">
            <h2 id="profile-h" className="mb-4 text-lg font-extrabold">
              პროფილი
            </h2>
            {profile ? (
              <ProfileForm key={profile.uid} uid={user.uid} name={profile.name} phone={profile.phone ?? ''} onSaved={refresh} />
            ) : state.profileError ? (
              <p className="text-sm text-muted">პროფილი ვერ ჩაიტვირთა. განაახლე გვერდი.</p>
            ) : (
              <div className="skeleton h-40 rounded-xl" />
            )}
          </section>
          <Link href="/favorites" className="flex items-center gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 hover:border-ink/25">
            <Heart className="size-6 shrink-0 text-accent" aria-hidden="true" />
            <span className="flex-1 font-semibold">რჩეულები</span>
            <span className="text-muted">{favCount}</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
