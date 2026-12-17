'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Heart, Menu, Plus, Search, User, X } from 'lucide-react'
import { Logo } from './Logo'
import { CollectionIcon } from './icons'
import { SearchDialog } from './SearchDialog'
import { useFavorites } from '@/lib/favorites-store'
import { neighborhoods, type CollectionId } from '@/lib/taxonomy'
import type { NeighborhoodId } from '@/lib/types'

export type NavCollection = { id: CollectionId; label: string; icon: string; count: number }

type Props = { districts: NeighborhoodId[]; collections: NavCollection[] }

function FavoritesLink({ className = '' }: { className?: string }) {
  const n = useFavorites().length
  return (
    <Link href="/favorites" className={`relative grid size-10 place-items-center rounded-full text-ink-2 transition hover:bg-sunken hover:text-ink ${className}`} aria-label={n ? `რჩეულები (${n})` : 'რჩეულები'}>
      <Heart className="size-[21px]" strokeWidth={1.9} aria-hidden="true" />
      {n > 0 ? (
        <span className="absolute top-1 right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[0.625rem] leading-none font-bold text-white" aria-hidden="true">
          {n > 99 ? '99+' : n}
        </span>
      ) : null}
    </Link>
  )
}

function Dropdown({ label, active, children, wide }: { label: string; active: boolean; children: (close: () => void) => React.ReactNode; wide?: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div
      ref={ref}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return
        clearTimeout(timer.current)
        setOpen(true)
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return
        timer.current = setTimeout(() => setOpen(false), 140)
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex h-10 items-center gap-1 rounded-lg px-3 text-[0.9375rem] font-medium transition hover:text-ink ${active ? 'text-accent' : 'text-ink-2'}`}
      >
        {label}
        <ChevronDown className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open ? (
        <div className={`absolute top-full left-1/2 z-50 -translate-x-1/2 pt-2 ${wide ? 'w-[34rem]' : 'w-[30rem]'}`}>
          <div className="rounded-2xl border border-line bg-surface p-5 shadow-pop">{children(close)}</div>
        </div>
      ) : null}
    </div>
  )
}

const plainLinks = [
  { href: '/offers', label: 'შეთავაზებები' },
  { href: '/blog', label: 'ბლოგი' },
]

export function Header({ districts, collections }: Props) {
  const path = usePathname()
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)

  useEffect(() => {
    document.documentElement.style.overflow = menu ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [menu])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      const typing = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault()
        setSearch(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const isActive = (href: string) => (href === '/' ? path === '/' : path.startsWith(href))
  const linkClass = (href: string) =>
    `flex h-10 items-center rounded-lg px-3 text-[0.9375rem] font-medium transition hover:text-ink ${isActive(href) ? 'text-accent' : 'text-ink-2'}`

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-sm supports-[backdrop-filter]:bg-bg/85">
      <div className="container-x flex h-[4.25rem] items-center gap-3">
        <Link href="/" className="shrink-0" aria-label="Urigod.ge — მთავარი გვერდი" onClick={() => setMenu(false)}>
          <Logo />
        </Link>

        <nav className="ml-6 hidden items-center xl:flex" aria-label="მთავარი მენიუ">
          <Link href="/" className={linkClass('/')} aria-current={path === '/' ? 'page' : undefined}>
            მთავარი
          </Link>
          <Dropdown label="რესტორნები" active={isActive('/restaurants')}>
            {(close) => (
              <div className="grid grid-cols-[1fr_1.15fr] gap-6">
                <div>
                  <p className="mb-2 text-xs font-semibold text-faint">აღმოაჩინე</p>
                  <ul className="space-y-0.5 text-[0.9375rem]">
                    {[
                      ['/restaurants', 'ყველა რესტორანი'],
                      ['/restaurants?open=1', 'ახლა ღიაა'],
                      ['/restaurants?sort=rating', 'საუკეთესო რეიტინგით'],
                      ['/restaurants?booking=1', 'მაგიდის დაჯავშნით'],
                      ['/offers', 'შეთავაზებებით'],
                    ].map(([href, label]) => (
                      <li key={href}>
                        <Link href={href} onClick={close} className="block rounded-lg px-2 py-1.5 text-ink-2 hover:bg-sunken hover:text-ink">
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-xs font-semibold text-faint">რაიონები</p>
                  <ul className="grid grid-cols-1 gap-0.5 text-[0.9375rem]">
                    {districts.slice(0, 8).map((d) => (
                      <li key={d}>
                        <Link href={`/restaurants?district=${d}`} onClick={close} className="block rounded-lg px-2 py-1.5 text-ink-2 hover:bg-sunken hover:text-ink">
                          {neighborhoods[d]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </Dropdown>
          <Dropdown label="კატეგორიები" active={isActive('/categories')} wide>
            {(close) => (
              <>
                <ul className="grid grid-cols-2 gap-1">
                  {collections.map((c) => (
                    <li key={c.id}>
                      <Link href={`/restaurants?cat=${c.id}`} onClick={close} className="flex items-center gap-3 rounded-lg px-2 py-2 text-[0.9375rem] text-ink-2 hover:bg-sunken hover:text-ink">
                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                          <CollectionIcon name={c.icon} className="size-[18px]" />
                        </span>
                        <span className="min-w-0 flex-1 truncate">{c.label}</span>
                        <span className="text-xs text-faint">{c.count}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/categories" onClick={close} className="mt-3 block border-t border-line pt-3 text-sm font-semibold text-accent hover:underline">
                  ყველა კატეგორია და რაიონი
                </Link>
              </>
            )}
          </Dropdown>
          {plainLinks.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)} aria-current={isActive(l.href) ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-0.5 sm:gap-1">
          <button
            type="button"
            onClick={() => setSearch(true)}
            className="grid size-10 place-items-center rounded-full text-ink-2 transition hover:bg-sunken hover:text-ink"
            aria-label="ძებნა"
            title="ძებნა (Ctrl K)"
          >
            <Search className="size-[21px]" strokeWidth={1.9} aria-hidden="true" />
          </button>
          <FavoritesLink />
          <Link href="/account" className="hidden size-10 place-items-center rounded-full text-ink-2 transition hover:bg-sunken hover:text-ink sm:grid" aria-label="ჩემი ანგარიში">
            <User className="size-[21px]" strokeWidth={1.9} aria-hidden="true" />
          </Link>
          <Link href="/for-restaurants" className="btn btn-primary btn-sm ml-2 hidden md:inline-flex">
            რესტორნის დამატება
            <Plus className="size-4" strokeWidth={2.5} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-ink transition hover:bg-sunken xl:hidden"
            aria-label="მენიუ"
            aria-expanded={menu}
            aria-controls="mobile-menu"
            onClick={() => setMenu(true)}
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      {menu ? (
        <div id="mobile-menu" className="fixed inset-0 z-50 overflow-y-auto bg-bg xl:hidden" role="dialog" aria-modal="true" aria-label="მენიუ">
          <div className="sticky top-0 z-10 border-b border-line bg-bg">
            <div className="container-x flex h-[4.25rem] items-center justify-between">
              <Link href="/" aria-label="Urigod.ge — მთავარი გვერდი" onClick={() => setMenu(false)}>
                <Logo />
              </Link>
              <button type="button" className="grid size-10 place-items-center rounded-full text-ink transition hover:bg-sunken" aria-label="მენიუს დახურვა" onClick={() => setMenu(false)}>
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>
          </div>
          <nav className="container-x py-3" aria-label="მობილური მენიუ">
            <ul className="divide-y divide-line border-b border-line text-lg font-semibold">
              {[
                ['/', 'მთავარი'],
                ['/restaurants', 'რესტორნები'],
                ['/categories', 'კატეგორიები'],
                ['/offers', 'შეთავაზებები'],
                ['/blog', 'ბლოგი'],
                ['/favorites', 'რჩეულები'],
                ['/account', 'ჩემი ანგარიში'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} onClick={() => setMenu(false)} className={`block py-3.5 ${isActive(href) ? 'text-accent' : ''}`}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 mb-3 text-sm font-semibold text-muted">სამზარეულო</p>
            <div className="flex flex-wrap gap-2">
              {collections.map((c) => (
                <Link key={c.id} href={`/restaurants?cat=${c.id}`} onClick={() => setMenu(false)} className="chip">
                  <CollectionIcon name={c.icon} className="size-4 text-accent" />
                  {c.label}
                </Link>
              ))}
            </div>
            <Link href="/for-restaurants" onClick={() => setMenu(false)} className="btn btn-primary mt-8 w-full">
              რესტორნის დამატება
              <Plus className="size-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      ) : null}

      {search ? <SearchDialog onClose={() => setSearch(false)} collections={collections} /> : null}
    </header>
  )
}
