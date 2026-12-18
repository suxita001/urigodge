'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { CalendarCheck, CircleCheck, Clock3, LoaderCircle, Minus, Plus } from 'lucide-react'
import { AuthForm } from '../account/AuthForm'
import { addDays, bookingSlots, endTime, tbilisiNow, type TbilisiNow } from '@/lib/hours'
import { longDate, normalizePhone, shortDate, validPhone } from '@/lib/format'
import { errorMessage } from '@/lib/firebase/errors'
import { useAuth } from '@/lib/use-auth'
import type { Booking, OpeningHours, ReservationStatus } from '@/lib/types'

type Props = { restaurantId: string; restaurantName: string; hours?: OpeningHours; booking: Booking; phone?: string; now: TbilisiNow }

type Step = 'form' | 'auth' | 'sending' | 'done'

export function ReservationPanel({ restaurantId, restaurantName, hours, booking, phone, now: serverNow }: Props) {
  const { state } = useAuth()
  const [now, setNow] = useState(serverNow)
  useEffect(() => setNow(tbilisiNow()), [])

  const days = useMemo(() => {
    const out: { date: string; slots: string[] }[] = []
    for (let i = 0; i < Math.max(1, booking.daysAhead); i++) {
      const date = addDays(now.date, i)
      out.push({ date, slots: bookingSlots(hours, date, booking, now) })
    }
    return out
  }, [hours, booking, now])

  const firstOpen = days.find((d) => d.slots.length)?.date ?? days[0].date
  const [date, setDate] = useState('')
  const [party, setParty] = useState(2)
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [tel, setTel] = useState('')
  const [note, setNote] = useState('')
  const [step, setStep] = useState<Step>('form')
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [result, setResult] = useState<{ id: string; status: ReservationStatus } | null>(null)

  const day = date || firstOpen
  const slots = days.find((d) => d.date === day)?.slots ?? []
  const signedIn = state.status === 'in'
  const profile = state.status === 'in' ? state.profile : null

  useEffect(() => {
    if (!profile) return
    setName((n) => n || profile.name)
    setTel((t) => t || profile.phone || '')
  }, [profile])

  const validate = () => {
    const e: Record<string, string> = {}
    if (!time) e.time = 'აირჩიე დრო.'
    if (name.trim().length < 2) e.name = 'შეიყვანე სახელი.'
    if (!validPhone(tel)) e.tel = 'შეიყვანე ტელეფონის ნომერი, მაგ. 555 12 34 56.'
    setFieldErrors(e)
    return Object.keys(e).length === 0
  }

  const send = async () => {
    setStep('sending')
    setError('')
    try {
      const [{ auth }, res] = await Promise.all([import('@/lib/firebase/client'), import('@/lib/firebase/reservations')])
      await auth.authStateReady()
      const uid = auth.currentUser?.uid
      if (!uid) {
        setStep('auth')
        return
      }
      const r = await res.createReservation(uid, {
        restaurantId,
        restaurantName,
        date: day,
        start: time,
        end: endTime(time, booking.durationMinutes),
        partySize: party,
        name: name.trim().slice(0, 80),
        phone: normalizePhone(tel).slice(0, 30),
        note: note.trim().slice(0, 300),
        autoConfirm: booking.autoConfirm,
      })
      setResult(r)
      setStep('done')
    } catch (e) {
      setError(errorMessage(e, 'ჯავშანი ვერ გაიგზავნა. სცადე თავიდან ან დაურეკე რესტორანს.'))
      setStep('form')
    }
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    if (state.status === 'out') return setStep('auth')
    void send()
  }

  if (step === 'done' && result) {
    const confirmed = result.status === 'confirmed'
    return (
      <div className="text-center" role="status">
        <CircleCheck className={`mx-auto size-12 ${confirmed ? 'text-green' : 'text-accent'}`} strokeWidth={1.75} aria-hidden="true" />
        <h3 className="mt-3 text-xl font-bold">{confirmed ? 'ჯავშანი დადასტურებულია' : 'მოთხოვნა გაგზავნილია'}</h3>
        <p className="mt-2 text-[0.9375rem] text-muted">
          {confirmed
            ? 'მაგიდა შენთვის დაჯავშნილია. თუ გეგმები შეგეცვალა, ჯავშანი ანგარიშიდან გააუქმე.'
            : 'რესტორანი ჯავშანს გადახედავს და დაადასტურებს. სტატუსს ანგარიშში ნახავ, საჭიროების შემთხვევაში კი დაგირეკავენ.'}
        </p>
        <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-sunken p-4 text-left text-sm">
          <div>
            <dt className="text-muted">თარიღი</dt>
            <dd className="font-semibold">{longDate(day)}</dd>
          </div>
          <div>
            <dt className="text-muted">დრო</dt>
            <dd className="font-semibold">{time}</dd>
          </div>
          <div>
            <dt className="text-muted">სტუმრები</dt>
            <dd className="font-semibold">{party}</dd>
          </div>
          <div>
            <dt className="text-muted">ნომერი</dt>
            <dd className="font-semibold tracking-wider">{result.id.slice(0, 6).toUpperCase()}</dd>
          </div>
        </dl>
        <div className="mt-5 grid gap-2">
          <Link href="/account#reservations" className="btn btn-dark">
            ჩემი ჯავშნები
          </Link>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setResult(null)
              setTime('')
              setStep('form')
            }}
          >
            კიდევ ერთი ჯავშანი
          </button>
        </div>
      </div>
    )
  }

  if (step === 'auth') {
    return (
      <div>
        <button type="button" className="mb-4 text-sm font-semibold text-muted hover:text-ink" onClick={() => setStep('form')}>
          ← ჯავშანზე დაბრუნება
        </button>
        <div className="mb-4 rounded-xl bg-sunken p-3 text-sm">
          <span className="font-semibold">{longDate(day)}</span>, {time} · {party} სტუმარი
        </div>
        <AuthForm intro="ჯავშანი შენს ანგარიშზე შეინახება — ასე ნახავ მის სტატუსს და საჭიროებისას გააუქმებ." onDone={() => void send()} />
      </div>
    )
  }

  const noDays = days.every((d) => d.slots.length === 0)

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <fieldset>
        <legend className="label">დღე</legend>
        <div className="scroller -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {days.map((d) => (
            <button
              key={d.date}
              type="button"
              disabled={!d.slots.length}
              aria-pressed={day === d.date}
              onClick={() => {
                setDate(d.date)
                setTime('')
              }}
              className="chip shrink-0 disabled:cursor-not-allowed disabled:opacity-40"
              title={d.slots.length ? longDate(d.date) : `${longDate(d.date)} — თავისუფალი დრო არ არის`}
            >
              {shortDate(d.date, now.date)}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex items-center justify-between gap-4">
        <span className="label mb-0" id="party-label">
          სტუმრები
        </span>
        <div className="flex items-center gap-1 rounded-xl border border-line-2 p-1" role="group" aria-labelledby="party-label">
          <button type="button" className="grid size-9 place-items-center rounded-lg hover:bg-sunken disabled:opacity-40" onClick={() => setParty((p) => Math.max(1, p - 1))} disabled={party <= 1} aria-label="ერთით ნაკლები">
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <span className="w-8 text-center font-bold" aria-live="polite">
            {party}
          </span>
          <button type="button" className="grid size-9 place-items-center rounded-lg hover:bg-sunken disabled:opacity-40" onClick={() => setParty((p) => Math.min(booking.maxParty, p + 1))} disabled={party >= booking.maxParty} aria-label="ერთით მეტი">
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      {party >= booking.maxParty ? <p className="-mt-3 text-xs text-muted">უფრო დიდი ჯგუფისთვის{phone ? ' დაურეკე რესტორანს' : ' მიუთითე კომენტარში'}.</p> : null}

      <fieldset>
        <legend className="label">დრო</legend>
        {noDays ? (
          <p className="rounded-xl bg-sunken p-3 text-sm text-muted">უახლოეს დღეებში თავისუფალი დრო ვერ მოიძებნა.</p>
        ) : slots.length ? (
          <div className="grid grid-cols-4 gap-2">
            {slots.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={time === s}
                onClick={() => {
                  setTime(s)
                  setFieldErrors((fe) => ({ ...fe, time: '' }))
                }}
                className="h-10 rounded-lg border border-line-2 text-sm font-semibold tabular-nums transition hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
              >
                {s}
              </button>
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-sunken p-3 text-sm text-muted">ამ დღეს თავისუფალი დრო აღარ არის.</p>
        )}
        {fieldErrors.time ? <p className="mt-1.5 text-sm text-accent">{fieldErrors.time}</p> : null}
      </fieldset>

      <div className="grid grid-cols-1 gap-3">
        <div>
          <label className="label" htmlFor="res-name">
            სახელი
          </label>
          <input id="res-name" className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} aria-invalid={Boolean(fieldErrors.name)} />
          {fieldErrors.name ? <p className="mt-1 text-sm text-accent">{fieldErrors.name}</p> : null}
        </div>
        <div>
          <label className="label" htmlFor="res-tel">
            ტელეფონი
          </label>
          <input id="res-tel" type="tel" className="field" value={tel} onChange={(e) => setTel(e.target.value)} autoComplete="tel" inputMode="tel" placeholder="5XX XX XX XX" maxLength={30} aria-invalid={Boolean(fieldErrors.tel)} />
          {fieldErrors.tel ? <p className="mt-1 text-sm text-accent">{fieldErrors.tel}</p> : null}
        </div>
        <div>
          <label className="label" htmlFor="res-note">
            კომენტარი <span className="font-normal text-faint">(არასავალდებულო)</span>
          </label>
          <textarea id="res-note" className="field min-h-20 resize-y" value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} placeholder="მაგ. ფანჯარასთან, ბავშვის სკამი" />
        </div>
      </div>

      {error ? (
        <p className="rounded-lg bg-accent-soft px-3 py-2 text-sm text-accent-hover" role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" className="btn btn-primary h-12 w-full text-base" disabled={step === 'sending' || noDays}>
        {step === 'sending' ? <LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> : <CalendarCheck className="size-5" aria-hidden="true" />}
        {step === 'sending' ? 'იგზავნება…' : 'დაჯავშნა'}
      </button>
      <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
        <Clock3 className="mt-px size-3.5 shrink-0" aria-hidden="true" />
        {booking.autoConfirm ? 'ეს რესტორანი ჯავშანს მაშინვე ადასტურებს.' : 'ჯავშანს რესტორანი ადასტურებს — სტატუსი ანგარიშში გამოჩნდება.'}
        {!signedIn && state.status !== 'loading' ? ' გაგზავნისას შესვლას ან რეგისტრაციას გთხოვთ.' : ''}
      </p>
    </form>
  )
}
