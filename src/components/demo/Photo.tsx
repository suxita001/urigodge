import type { CSSProperties } from 'react'
import { asset } from '@/config/site'
import { photos, type PhotoKey } from './photos'

function srcSet(key: PhotoKey) {
  return photos[key].widths.map((w) => `${asset(`/photos/${key}-${w}.webp`)} ${w}w`).join(', ')
}

function fallback(key: PhotoKey) {
  const { widths } = photos[key]
  return asset(`/photos/${key}-${widths[Math.min(1, widths.length - 1)]}.webp`)
}

type Props = {
  src: PhotoKey
  alt: string
  /** Rendered width, so the phone downloads a small file: e.g. "(min-width: 1024px) 40vw, 92vw". */
  sizes: string
  className?: string
  style?: CSSProperties
  /** The first big photo on the screen: loads right away instead of lazily. */
  priority?: boolean
  /** A different crop for phones (under 768px), e.g. a tall version of a wide hero photo. */
  mobile?: PhotoKey
}

/** Responsive WebP photo: lazy by default, with real width/height so nothing jumps while it loads. */
export function Photo({ src, alt, sizes, className = '', style, priority, mobile }: Props) {
  const p = photos[src]
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={fallback(src)}
      srcSet={srcSet(src)}
      sizes={sizes}
      alt={alt}
      width={p.w}
      height={p.h}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      className={className}
      style={style}
    />
  )
  if (!mobile) return img
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={srcSet(mobile)} sizes="100vw" />
      {img}
    </picture>
  )
}
