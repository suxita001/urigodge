'use client'

import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react'
import { Photo } from '../Photo'

export function Gallery({ photos, name }: { photos: string[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null)
  const n = photos.length
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open, step])

  if (!n) {
    return <Photo alt={name} className="aspect-[16/9] w-full rounded-[var(--radius-card)] sm:aspect-[21/9]" />
  }

  const side = photos.slice(1, 5)

  return (
    <>
      <div className={`relative grid gap-2 overflow-hidden rounded-[1.25rem] ${side.length >= 2 ? 'md:grid-cols-[2fr_1fr] lg:grid-cols-[2fr_1fr_1fr]' : ''}`}>
        <button type="button" onClick={() => setOpen(0)} className="group relative block overflow-hidden" aria-label={`${name} — ფოტოების ნახვა`}>
          <Photo src={photos[0]} alt={name} priority ratio={16 / 10} widths={[640, 960, 1280]} sizes="(min-width: 768px) 60vw, 100vw" className="aspect-[16/10] size-full transition-transform duration-500 group-hover:scale-[1.02] md:aspect-auto md:h-[26rem]" />
        </button>
        {side.length >= 2 ? (
          <>
            <div className="hidden grid-rows-2 gap-2 md:grid">
              {side.slice(0, 2).map((p, i) => (
                <button key={p} type="button" onClick={() => setOpen(i + 1)} className="group overflow-hidden" aria-label={`ფოტო ${i + 2}`}>
                  <Photo src={p} alt="" ratio={4 / 3} widths={[400, 600]} sizes="25vw" className="size-full transition-transform duration-500 group-hover:scale-[1.03]" />
                </button>
              ))}
            </div>
            <div className="hidden grid-rows-2 gap-2 lg:grid">
              {side.slice(2, 4).map((p, i) => (
                <button key={p} type="button" onClick={() => setOpen(i + 3)} className="group overflow-hidden" aria-label={`ფოტო ${i + 4}`}>
                  <Photo src={p} alt="" ratio={4 / 3} widths={[400, 600]} sizes="20vw" className="size-full transition-transform duration-500 group-hover:scale-[1.03]" />
                </button>
              ))}
            </div>
          </>
        ) : null}
        {n > 1 ? (
          <button type="button" onClick={() => setOpen(0)} className="btn btn-sm absolute right-3 bottom-3 bg-white text-ink shadow-card hover:bg-white">
            <Images className="size-4" aria-hidden="true" />
            ყველა ფოტო ({n})
          </button>
        ) : null}
      </div>

      {open !== null ? (
        <div className="fixed inset-0 z-[60] flex flex-col bg-night/95 text-white" role="dialog" aria-modal="true" aria-label={`${name} — ფოტოები`}>
          <div className="flex h-16 shrink-0 items-center justify-between px-4">
            <span className="text-sm text-white/70 tabular-nums">
              {open + 1} / {n}
            </span>
            <button type="button" onClick={() => setOpen(null)} className="grid size-11 place-items-center rounded-full hover:bg-white/10" aria-label="დახურვა" autoFocus>
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-6 sm:px-16" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
            <Photo src={photos[open]} alt={`${name} — ფოტო ${open + 1}`} widths={[960, 1600]} sizes="100vw" className="max-h-full max-w-full rounded-xl bg-transparent object-contain" />
            {n > 1 ? (
              <>
                <button type="button" onClick={() => step(-1)} className="absolute top-1/2 left-2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 hover:bg-black/60 sm:left-4" aria-label="წინა ფოტო">
                  <ChevronLeft className="size-7" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} className="absolute top-1/2 right-2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 hover:bg-black/60 sm:right-4" aria-label="შემდეგი ფოტო">
                  <ChevronRight className="size-7" aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  )
}
