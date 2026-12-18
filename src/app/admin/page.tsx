'use client'

import Link from 'next/link'
import { CalendarCheck, Plus, Store } from 'lucide-react'
import { useAdmin } from '@/components/admin/AdminShell'
import { ReservationsBoard } from '@/components/admin/ReservationsBoard'
import { useRestaurants } from '@/components/admin/useRestaurants'

export default function AdminHome() {
  const { profile, isAdmin } = useAdmin()
  const { list } = useRestaurants()
  const published = list?.filter((r) => r.data.status === 'published').length ?? 0
  const bookable = list?.filter((r) => r.data.booking?.enabled).length ?? 0

  return (
    <div>
      <h1 className="text-2xl font-extrabold sm:text-3xl">გამარჯობა, {profile.name}</h1>
      <p className="mt-1 text-muted">{isAdmin ? 'აქ მართავ რესტორნებს, ჯავშნებს და წვდომებს.' : 'აქ მართავ შენი რესტორნის გვერდს და ჯავშნებს.'}</p>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { Icon: Store, label: isAdmin ? 'რესტორანი' : 'ჩემი რესტორანი', value: list ? list.length : '…', hint: isAdmin ? `${published} გამოქვეყნებული` : '' },
          { Icon: CalendarCheck, label: 'ონლაინ ჯავშანი ჩართულია', value: list ? bookable : '…', hint: 'რესტორნის პარამეტრებში' },
        ].map(({ Icon, label, value, hint }) => (
          <div key={label} className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
            <Icon className="size-5 text-accent" aria-hidden="true" />
            <p className="mt-3 text-3xl font-extrabold tabular-nums">{value}</p>
            <p className="text-sm font-semibold">{label}</p>
            {hint ? <p className="text-xs text-muted">{hint}</p> : null}
          </div>
        ))}
        {isAdmin ? (
          <Link href="/admin/restaurants/edit?new=1" className="flex flex-col justify-between rounded-[var(--radius-card)] bg-ink p-5 text-white hover:bg-black">
            <Plus className="size-6" aria-hidden="true" />
            <span>
              <span className="block text-lg font-bold">ახალი რესტორანი</span>
              <span className="block text-sm text-white/70">მენიუ, ფოტოები, საათები</span>
            </span>
          </Link>
        ) : list?.[0] ? (
          <Link href={`/admin/restaurants/edit?id=${list[0].id}`} className="flex flex-col justify-between rounded-[var(--radius-card)] bg-ink p-5 text-white hover:bg-black">
            <Store className="size-6" aria-hidden="true" />
            <span>
              <span className="block text-lg font-bold">გვერდის რედაქტირება</span>
              <span className="block text-sm text-white/70">მენიუ, ფოტოები, შეთავაზებები</span>
            </span>
          </Link>
        ) : null}
      </div>

      <section className="mt-10" aria-labelledby="pending-h">
        <h2 id="pending-h" className="mb-4 text-xl font-extrabold">
          დასადასტურებელი ჯავშნები
        </h2>
        <ReservationsBoard preview />
      </section>
    </div>
  )
}
