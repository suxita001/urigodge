'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createContext, useContext, useEffect, useState } from 'react'
import { ExternalLink, LoaderCircle, LogOut, ShieldAlert } from 'lucide-react'
import type { User } from 'firebase/auth'
import { AuthForm } from '../account/AuthForm'
import { Logo } from '../Logo'
import type { Profile } from '@/lib/types'
import { isAdminRole, isManagerRole, useAuth } from '@/lib/use-auth'

export type AdminCtx = { user: User; profile: Profile; isAdmin: boolean; managedIds: string[] }

const Ctx = createContext<AdminCtx | null>(null)

export function useAdmin(): AdminCtx {
  const c = useContext(Ctx)
  if (!c) throw new Error('useAdmin outside AdminShell')
  return c
}

const signOut = async () => (await import('@/lib/firebase/auth')).signOut()

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-bg px-4 py-10">
      <Link href="/" className="mb-8" aria-label="Urigod.ge — მთავარი გვერდი">
        <Logo />
      </Link>
      <div className="w-full max-w-md rounded-[var(--radius-card)] border border-line bg-surface p-6 shadow-card sm:p-8">{children}</div>
    </div>
  )
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { state } = useAuth()
  const path = usePathname()
  // The site owner is recognised by the sign-in token, not by the profile, so ask the database directly.
  const [probe, setProbe] = useState<'idle' | 'checking' | 'admin' | 'no'>('idle')

  const profile = state.status === 'in' ? state.profile : null
  const roleAdmin = isAdminRole(profile)
  const manager = isManagerRole(profile)

  useEffect(() => {
    if (state.status !== 'in' || !profile || roleAdmin || probe !== 'idle') return
    setProbe('checking')
    import('@/lib/firebase/admin')
      .then((m) => m.listAllRestaurants())
      .then(() => setProbe('admin'))
      .catch(() => setProbe('no'))
  }, [state.status, profile, roleAdmin, probe])

  if (state.status === 'loading' || (state.status === 'in' && !profile && !state.profileError) || probe === 'checking') {
    return (
      <div className="flex min-h-dvh items-center justify-center" aria-busy="true">
        <LoaderCircle className="size-8 animate-spin text-muted" aria-label="იტვირთება" />
      </div>
    )
  }

  if (state.status === 'out') {
    return (
      <Centered>
        <h1 className="mb-1 text-xl font-extrabold">მართვის პანელი</h1>
        <p className="mb-5 text-sm text-muted">შედი ანგარიშით, რომელსაც რესტორნის მართვის უფლება აქვს.</p>
        <AuthForm />
      </Centered>
    )
  }

  const isAdmin = roleAdmin || probe === 'admin'
  if (!profile || (!isAdmin && !manager)) {
    return (
      <Centered>
        <ShieldAlert className="size-10 text-accent" aria-hidden="true" />
        <h1 className="mt-3 text-xl font-extrabold">წვდომა არ გაქვს</h1>
        <p className="mt-2 text-[0.9375rem] text-muted">
          {state.status === 'in' ? state.user.email : ''} — ამ ანგარიშს მართვის პანელზე წვდომა არ აქვს. თუ რესტორნის მენეჯერი ხარ, მოგვწერე და წვდომას მოგცემთ.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/for-restaurants" className="btn btn-primary">
            მოთხოვნის გაგზავნა
          </Link>
          <button type="button" className="btn btn-outline" onClick={signOut}>
            სხვა ანგარიშით შესვლა
          </button>
        </div>
      </Centered>
    )
  }

  const ctx: AdminCtx = { user: state.user, profile, isAdmin, managedIds: profile.managedRestaurantIds }
  const tabs = [
    { href: '/admin', label: 'მიმოხილვა' },
    { href: '/admin/reservations', label: 'ჯავშნები' },
    { href: '/admin/restaurants', label: isAdmin ? 'რესტორნები' : 'ჩემი რესტორანი' },
    ...(isAdmin ? [{ href: '/admin/users', label: 'მომხმარებლები' }] : []),
  ]
  const active = (href: string) => (href === '/admin' ? path === '/admin' : path.startsWith(href))

  return (
    <Ctx.Provider value={ctx}>
      <div className="min-h-dvh bg-bg">
        <header className="sticky top-0 z-30 border-b border-line bg-surface">
          <div className="container-x flex h-16 items-center gap-4">
            <Link href="/admin" aria-label="მართვის პანელი">
              <Logo />
            </Link>
            <span className="hidden rounded-md bg-ink px-2 py-1 text-xs font-semibold text-white sm:inline">{isAdmin ? 'ადმინი' : 'მენეჯერი'}</span>
            <div className="ml-auto flex items-center gap-1">
              <span className="mr-2 hidden max-w-56 truncate text-sm text-muted md:inline">{state.user.email}</span>
              <Link href="/" className="btn btn-ghost btn-sm" target="_blank">
                <ExternalLink className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">საიტი</span>
              </Link>
              <button type="button" className="btn btn-ghost btn-sm" onClick={signOut}>
                <LogOut className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">გასვლა</span>
              </button>
            </div>
          </div>
          <nav className="container-x scroller flex gap-1 overflow-x-auto" aria-label="პანელის მენიუ">
            {tabs.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                aria-current={active(t.href) ? 'page' : undefined}
                className={`shrink-0 border-b-2 px-3 pt-1 pb-3 text-[0.9375rem] font-semibold whitespace-nowrap transition ${active(t.href) ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'}`}
              >
                {t.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="container-x py-6 sm:py-8">{children}</main>
      </div>
    </Ctx.Provider>
  )
}
