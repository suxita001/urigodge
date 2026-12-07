'use client'

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

type Tab = { id: string; label: ReactNode; content: ReactNode }

/** Accessible tabs (arrow keys work). All panels are in the HTML; only the chosen one is shown. */
export function Tabs({
  tabs,
  label,
  listClassName = '',
  tabClassName = '',
  activeClassName = '',
  inactiveClassName = '',
  panelClassName = '',
}: {
  tabs: Tab[]
  label: string
  listClassName?: string
  tabClassName?: string
  activeClassName?: string
  inactiveClassName?: string
  panelClassName?: string
}) {
  const [active, setActive] = useState(tabs[0].id)
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKey = (e: KeyboardEvent, i: number) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (i + step + tabs.length) % tabs.length
    setActive(tabs[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div>
      <div role="tablist" aria-label={label} className={listClassName}>
        {tabs.map((t, i) => {
          const on = t.id === active
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={on}
              aria-controls={`panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={`${tabClassName} ${on ? activeClassName : inactiveClassName}`}
            >
              {t.label}
            </button>
          )
        })}
      </div>
      {tabs.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`panel-${t.id}`}
          aria-labelledby={`tab-${t.id}`}
          hidden={t.id !== active}
          className={`tab-panel ${panelClassName}`}
        >
          {t.content}
        </div>
      ))}
    </div>
  )
}
