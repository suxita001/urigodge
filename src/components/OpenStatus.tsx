'use client'

import { useEffect, useState } from 'react'
import { openState, type OpenState } from '@/lib/hours'
import type { OpeningHours } from '@/lib/types'

/**
 * "Open until 23:00" / "Opens at 12:00". Pages are cached, so the label is worked out again in the
 * browser and then every minute; the first paint uses the server's answer to match the HTML.
 */
export function OpenStatus({ hours, initial, className = '' }: { hours?: OpeningHours; initial: OpenState | null; className?: string }) {
  const [state, setState] = useState(initial)
  useEffect(() => {
    const update = () => setState(openState(hours))
    update()
    const t = setInterval(update, 60_000)
    return () => clearInterval(t)
  }, [hours])
  if (!state) return null
  return (
    <span className={`inline-flex items-center gap-1.5 ${state.open ? 'text-green' : 'text-muted'} ${className}`}>
      <span className={`size-1.5 shrink-0 rounded-full ${state.open ? 'bg-green' : 'bg-faint'}`} aria-hidden="true" />
      {state.label}
    </span>
  )
}
