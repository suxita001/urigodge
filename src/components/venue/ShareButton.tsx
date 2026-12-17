'use client'

import { useState } from 'react'
import { Check, Share2 } from 'lucide-react'

export function ShareButton({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false)
  const share = async () => {
    const url = new URL(path, window.location.origin).toString()
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      try {
        await navigator.share({ title, url })
        return
      } catch {
        return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('დააკოპირე ბმული:', url)
    }
  }
  return (
    <button type="button" className="btn btn-outline" onClick={share} aria-live="polite">
      {copied ? <Check className="size-[18px] text-green" aria-hidden="true" /> : <Share2 className="size-[18px]" aria-hidden="true" />}
      {copied ? 'ბმული დაკოპირდა' : 'გაზიარება'}
    </button>
  )
}
