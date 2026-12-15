import type { CSSProperties } from 'react'
import { preload } from 'react-dom'

/**
 * A photo served straight from Unsplash's image CDN (free licence: https://unsplash.com/license),
 * cropped to the given ratio, in the sizes the screen needs. Used by personal demos, so no files go into the repo.
 * `photo` is the CDN name, e.g. "photo-1646297226339-febd1eaee532".
 */
type Props = {
  photo: string
  alt: string
  /** Width : height of the crop, e.g. [4, 5]. */
  ratio: [number, number]
  sizes: string
  widths?: number[]
  /** Focal point 0–1 (x, y) the crop keeps in view. */
  focus?: [number, number]
  className?: string
  style?: CSSProperties
  /** The first big photo on the screen: preloaded and loaded right away. */
  priority?: boolean
}

const cdn = 'https://images.unsplash.com/'

function url(photo: string, w: number, [rw, rh]: [number, number], focus?: [number, number]) {
  const h = Math.round((w * rh) / rw)
  const fp = focus ? `&crop=focalpoint&fp-x=${focus[0]}&fp-y=${focus[1]}` : ''
  return `${cdn}${photo}?w=${w}&h=${h}&fit=crop${fp}&auto=format&q=68`
}

export function Unsplash({ photo, alt, ratio, sizes, widths = [480, 800, 1200], focus, className = '', style, priority }: Props) {
  const srcSet = widths.map((w) => `${url(photo, w, ratio, focus)} ${w}w`).join(', ')
  const src = url(photo, widths[Math.min(1, widths.length - 1)], ratio, focus)
  if (priority) preload(src, { as: 'image', imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: 'high' })
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={ratio[0] * 100}
      height={ratio[1] * 100}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      className={className}
      style={style}
    />
  )
}
