'use client'

import { useCallback, useEffect, useState } from 'react'
import { LoaderCircle, Search } from 'lucide-react'
import { useAdmin } from '@/components/admin/AdminShell'
import { useRestaurants } from '@/components/admin/useRestaurants'
import type { UserRow } from '@/lib/firebase/admin'
import { errorMessage } from '@/lib/firebase/errors'
import type { Role } from '@/lib/types'

const roleLabels: Record<Role, string> = { user: 'მომხმარებელი', restaurant_manager: 'რესტორნის მენეჯერი', admin: 'ადმინისტრატორი', super_admin: 'მფლობელი' }

function UserEditor({ u, restaurants, onSaved }: { u: UserRow; restaurants: { id: string; name: string }[]; onSaved: (u: UserRow) => void }) {
  const [role, setRole] = useState<Role>(u.role)
  const [ids, setIds] = useState<string[]>(u.managedRestaurantIds)
  const [status, setStatus] = useState(u.status)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const changed = role !== u.role || status !== u.status || ids.join() !== u.managedRestaurantIds.join()

  const save = async () => {
    setBusy(true)
    setMsg('')
    try {
      const m = await import('@/lib/firebase/admin')
      const managed = role === 'restaurant_manager' ? ids : []
      await m.updateUserAccess(u.uid, { role, managedRestaurantIds: managed, status })
      onSaved({ ...u, role, status, managedRestaurantIds: managed })
      setMsg('შენახულია')
    } catch (e) {
      setMsg(errorMessage(e))
    }
    setBusy(false)
  }

  return (
    <div className="mt-3 grid grid-cols-1 gap-3 border-t border-line pt-3 md:grid-cols-[14rem_10rem_1fr_auto] md:items-start">
      <select className="field h-10" value={role} onChange={(e) => setRole(e.target.value as Role)} aria-label="როლი">
        {(['user', 'restaurant_manager', 'admin'] as const).map((r) => (
          <option key={r} value={r}>
            {roleLabels[r]}
          </option>
        ))}
      </select>
      <select className="field h-10" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="სტატუსი">
        <option value="active">აქტიური</option>
        <option value="blocked">დაბლოკილი</option>
      </select>
      {role === 'restaurant_manager' ? (
        <fieldset className="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto">
          <legend className="sr-only">რესტორნები</legend>
          {restaurants.map((r) => (
            <button key={r.id} type="button" className="chip min-h-8 px-3 text-xs" aria-pressed={ids.includes(r.id)} onClick={() => setIds(ids.includes(r.id) ? ids.filter((x) => x !== r.id) : [...ids, r.id])}>
              {r.name}
            </button>
          ))}
        </fieldset>
      ) : (
        <span />
      )}
      <div className="flex items-center gap-2">
        {msg ? <span className="text-xs text-muted">{msg}</span> : null}
        <button type="button" className="btn btn-dark btn-sm" onClick={save} disabled={!changed || busy || (role === 'restaurant_manager' && ids.length === 0)}>
          {busy ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : null}
          შენახვა
        </button>
      </div>
    </div>
  )
}

export default function AdminUsers() {
  const { isAdmin, user } = useAdmin()
  const { list: restaurants } = useRestaurants()
  const [users, setUsers] = useState<UserRow[] | null>(null)
  const [error, setError] = useState('')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState('')

  const load = useCallback(async () => {
    try {
      const m = await import('@/lib/firebase/admin')
      setUsers(await m.listUsers())
    } catch (e) {
      setError(errorMessage(e, 'მომხმარებლები ვერ ჩაიტვირთა.'))
      setUsers([])
    }
  }, [])

  useEffect(() => {
    if (isAdmin) void load()
  }, [isAdmin, load])

  if (!isAdmin) return <p className="text-muted">ეს გვერდი მხოლოდ ადმინისტრატორისთვისაა.</p>

  const names = (restaurants ?? []).map((r) => ({ id: r.id, name: r.data.name?.ka || r.id }))
  const shown = (users ?? []).filter((u) => !q.trim() || `${u.email} ${u.name}`.toLowerCase().includes(q.trim().toLowerCase()))

  return (
    <div>
      <h1 className="text-2xl font-extrabold">მომხმარებლები</h1>
      <p className="mt-1 mb-6 max-w-2xl text-muted">რესტორნის მენეჯერს მიეცი წვდომა: იპოვე მისი ანგარიში (ჯერ საიტზე უნდა დარეგისტრირდეს), აირჩიე როლი „რესტორნის მენეჯერი“ და მონიშნე მისი რესტორანი.</p>
      <label className="relative mb-4 block max-w-sm">
        <span className="sr-only">ძებნა</span>
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input type="search" className="field h-11 pl-9" placeholder="ელფოსტა ან სახელი" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      {error ? (
        <p className="mb-4 rounded-lg bg-accent-soft px-3 py-2 text-sm text-accent-hover" role="alert">
          {error}
        </p>
      ) : null}
      {users === null ? (
        <div className="skeleton h-40 rounded-xl" aria-busy="true" />
      ) : (
        <ul className="divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
          {shown.map((u) => {
            const locked = u.uid === user.uid || u.role === 'super_admin'
            return (
              <li key={u.uid} className="p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{u.email || u.uid}</p>
                    <p className="text-sm text-muted">
                      {u.name} · {roleLabels[u.role] ?? u.role}
                      {u.status === 'blocked' ? ' · დაბლოკილი' : ''}
                      {u.role === 'restaurant_manager' && u.managedRestaurantIds.length ? ` · ${u.managedRestaurantIds.map((id) => names.find((n) => n.id === id)?.name ?? id).join(', ')}` : ''}
                    </p>
                  </div>
                  {locked ? (
                    <span className="text-xs text-muted">{u.uid === user.uid ? 'ეს შენ ხარ' : 'დაცული'}</span>
                  ) : (
                    <button type="button" className="btn btn-outline btn-sm" aria-expanded={open === u.uid} onClick={() => setOpen(open === u.uid ? '' : u.uid)}>
                      {open === u.uid ? 'დახურვა' : 'წვდომის შეცვლა'}
                    </button>
                  )}
                </div>
                {open === u.uid && !locked ? <UserEditor u={u} restaurants={names} onSaved={(nu) => setUsers((l) => l?.map((x) => (x.uid === nu.uid ? nu : x)) ?? null)} /> : null}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
