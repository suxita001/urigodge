'use client'

import { Heart } from 'lucide-react'
import { toggleFavorite, useFavorites } from '@/lib/favorites-store'

type Props = { slug: string; name: string; variant?: 'overlay' | 'button' }

export function FavoriteButton({ slug, name, variant = 'overlay' }: Props) {
  const favorites = useFavorites()
  const on = favorites.includes(slug)
  const label = on ? `${name} — რჩეულებიდან ამოღება` : `${name} — რჩეულებში დამატება`

  if (variant === 'button') {
    return (
      <button type="button" className="btn btn-outline" aria-pressed={on} onClick={() => toggleFavorite(slug)}>
        <Heart className={`size-[18px] ${on ? 'fill-accent text-accent' : ''}`} aria-hidden="true" />
        <span>{on ? 'რჩეულებშია' : 'შენახვა'}</span>
        <span className="sr-only">: {name}</span>
      </button>
    )
  }

  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={label}
      title={on ? 'რჩეულებიდან ამოღება' : 'რჩეულებში დამატება'}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        void toggleFavorite(slug)
      }}
      className="grid size-9 place-items-center rounded-full bg-white/95 text-ink shadow-[0_1px_3px_rgb(0_0_0/0.15)] transition hover:scale-105 active:scale-95"
    >
      <Heart className={`size-[18px] ${on ? 'fill-accent text-accent' : ''}`} strokeWidth={2} aria-hidden="true" />
    </button>
  )
}
