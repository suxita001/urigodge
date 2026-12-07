'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

type Link = { href: string; label: string }

/**
 * Hamburger button + full-screen menu for phones. Each demo styles it its own way:
 * - buttonClassName: the round button in the header
 * - panelClassName: the menu background, font and colors
 * - linkClassName: the big links
 * - top: the logo shown in the menu's top row; footer: buttons under the links
 */
export function MobileMenu({
  links,
  top,
  footer,
  buttonClassName = '',
  panelClassName = '',
  linkClassName = '',
}: {
  links: Link[]
  top: ReactNode
  footer?: ReactNode
  buttonClassName?: string
  panelClassName?: string
  linkClassName?: string
}) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const openBtn = useRef<HTMLButtonElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    root.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => {
      root.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      openBtn.current?.focus()
    }
  }, [open])

  const lines = 'absolute left-1/2 h-[1.5px] w-5 -translate-x-1/2 rounded-full bg-current'

  return (
    <>
      <button
        ref={openBtn}
        type="button"
        aria-label="მენიუ"
        aria-expanded={open}
        aria-controls="demo-menu"
        onClick={() => setOpen(true)}
        className={`relative grid size-11 shrink-0 place-items-center rounded-full md:hidden ${buttonClassName}`}
      >
        <span className={`${lines} top-[17px]`} />
        <span className={`${lines} top-[22px] w-3.5 translate-x-[-0.2rem]`} />
        <span className={`${lines} top-[27px]`} />
      </button>
      {mounted
        ? createPortal(
            <div
              id="demo-menu"
              inert={!open}
              data-open={open || undefined}
              onClick={(e) => {
                if ((e.target as Element).closest('a[href^="#"], [data-demo-action]')) setOpen(false)
              }}
              className={`demo-menu fixed inset-0 z-[80] flex flex-col overflow-y-auto md:hidden ${panelClassName}`}
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3">
                {top}
                <button
                  ref={closeBtn}
                  type="button"
                  aria-label="მენიუს დახურვა"
                  onClick={() => setOpen(false)}
                  className="relative grid size-11 shrink-0 place-items-center rounded-full"
                >
                  <span className={`${lines} top-1/2 rotate-45`} />
                  <span className={`${lines} top-1/2 -rotate-45`} />
                </button>
              </div>
              <nav className="flex flex-1 flex-col justify-center px-6 py-8" aria-label="მენიუ">
                {links.map((l, i) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`demo-menu-link ${linkClassName}`}
                    style={{ '--i': i } as CSSProperties}
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
              {footer ? <div className="demo-menu-link px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]" style={{ '--i': links.length } as CSSProperties}>{footer}</div> : null}
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
