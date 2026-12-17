'use client'

import { useRef, useState } from 'react'
import { ImagePlus, Link2, LoaderCircle, Trash2 } from 'lucide-react'
import { Photo } from '../Photo'
import type { UploadKind } from '@/lib/firebase/admin'

export function Field({ label, hint, children, className = '' }: { label: string; hint?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="label">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </label>
  )
}

export function Card({ id, title, text, children, actions }: { id: string; title: string; text?: string; children: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-32 rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-6" aria-labelledby={`${id}-h`}>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id={`${id}-h`} className="text-lg font-extrabold">
            {title}
          </h2>
          {text ? <p className="mt-0.5 text-sm text-muted">{text}</p> : null}
        </div>
        {actions}
      </div>
      {children}
    </section>
  )
}

/** A price typed as text, so "12." or "1,5" can be typed before it becomes a number. */
export function PriceInput({ value, onChange, label = 'ფასი' }: { value: number; onChange: (n: number) => void; label?: string }) {
  const [text, setText] = useState(value ? String(value) : '')
  return (
    <div className="relative">
      <input
        className="field pr-8 tabular-nums"
        inputMode="decimal"
        aria-label={label}
        value={text}
        placeholder="0"
        onChange={(e) => {
          const t = e.target.value.replace(',', '.').replace(/[^0-9.]/g, '')
          setText(t)
          const n = Number.parseFloat(t)
          onChange(Number.isFinite(n) ? Math.round(n * 100) / 100 : 0)
        }}
      />
      <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted">₾</span>
    </div>
  )
}

export function ImageField({
  value,
  onChange,
  restaurantId,
  kind,
  label,
  size = 'md',
  compact = false,
}: {
  value?: string
  onChange: (src: string) => void
  restaurantId: string
  kind: UploadKind
  label: string
  /** Upload button shows only its icon (for narrow tiles). */
  compact?: boolean
  size?: 'sm' | 'md'
}) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const upload = async (file?: File) => {
    if (!file) return
    setBusy(true)
    setError('')
    try {
      const m = await import('@/lib/firebase/admin')
      onChange(await m.uploadImage(file, restaurantId, kind))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'ატვირთვა ვერ მოხერხდა.')
    }
    setBusy(false)
    if (input.current) input.current.value = ''
  }

  const box = size === 'sm' ? 'size-16' : 'aspect-[4/3] w-full max-w-60'
  return (
    <div>
      <div className={`relative overflow-hidden rounded-xl border border-line bg-sunken ${box}`}>
        {value ? <Photo src={value} alt={label} widths={[320]} className="size-full" /> : <span className="grid size-full place-items-center text-faint"><ImagePlus className="size-6" aria-hidden="true" /></span>}
        {busy ? (
          <span className="absolute inset-0 grid place-items-center bg-white/70">
            <LoaderCircle className="size-6 animate-spin" aria-label="იტვირთება" />
          </span>
        ) : null}
      </div>
      <div className="mt-2 flex flex-wrap gap-1">
        <input ref={input} type="file" accept="image/*" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} aria-label={`${label} — ფაილის არჩევა`} />
        <button type="button" className="btn btn-outline btn-sm px-2.5" onClick={() => input.current?.click()} disabled={busy || !restaurantId} title={restaurantId ? undefined : 'ჯერ მიუთითე ბმული (slug)'}>
          <ImagePlus className="size-4" aria-hidden="true" />
          {size === 'sm' || compact ? '' : 'ატვირთვა'}
          <span className="sr-only">{label} — ატვირთვა</span>
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => {
            const url = window.prompt('სურათის ბმული (https://…)', value ?? '')
            if (url === null) return
            if (url && !/^https:\/\//.test(url.trim())) return setError('ბმული https://-ით უნდა იწყებოდეს.')
            onChange(url.trim())
          }}
          aria-label={`${label} — ბმულით`}
          title="ბმულით"
        >
          <Link2 className="size-4" aria-hidden="true" />
        </button>
        {value ? (
          <button type="button" className="btn btn-ghost btn-sm text-accent" onClick={() => onChange('')} aria-label={`${label} — წაშლა`} title="წაშლა">
            <Trash2 className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>
      {error ? <p className="mt-1 text-xs text-accent">{error}</p> : null}
    </div>
  )
}

export function MoveButtons({ index, count, onMove, onRemove, label }: { index: number; count: number; onMove: (to: number) => void; onRemove: () => void; label: string }) {
  return (
    <div className="flex shrink-0 gap-0.5">
      <button type="button" className="btn btn-ghost btn-sm px-2" disabled={index === 0} onClick={() => onMove(index - 1)} aria-label={`${label} — ზემოთ`}>
        ↑
      </button>
      <button type="button" className="btn btn-ghost btn-sm px-2" disabled={index === count - 1} onClick={() => onMove(index + 1)} aria-label={`${label} — ქვემოთ`}>
        ↓
      </button>
      <button type="button" className="btn btn-ghost btn-sm px-2 text-accent" onClick={onRemove} aria-label={`${label} — წაშლა`}>
        <Trash2 className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}

export function move<T>(list: T[], from: number, to: number): T[] {
  const next = [...list]
  const [x] = next.splice(from, 1)
  next.splice(to, 0, x)
  return next
}

export const newId = () => Math.random().toString(36).slice(2, 10)
