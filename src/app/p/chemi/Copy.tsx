'use client'

import { useState } from 'react'

/** Copies a link and says so for two seconds. */
export function Copy({ text, className = '' }: { text: string; className?: string }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
        } catch {
          window.prompt('დააკოპირე ბმული:', text)
        }
        setDone(true)
        setTimeout(() => setDone(false), 2000)
      }}
    >
      <span aria-live="polite">{done ? 'დაკოპირდა ✓' : 'ბმულის კოპირება'}</span>
    </button>
  )
}
