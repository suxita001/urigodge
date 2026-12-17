import { canResize, photoUrl } from '@/lib/photo'

type Props = {
  src?: string
  alt: string
  /** Width / height of the box, e.g. 4/3. Sets the crop when the CDN can crop. */
  ratio?: number
  /** Widths to offer the browser. */
  widths?: number[]
  sizes?: string
  priority?: boolean
  className?: string
}

/** A photo from Unsplash or Cloudinary, resized by the CDN, with a quiet placeholder while it loads. */
export function Photo({ src, alt, ratio, widths = [400, 640, 960], sizes = '100vw', priority, className = '' }: Props) {
  if (!src) {
    return (
      <div className={`flex items-center justify-center bg-sunken text-faint ${className}`} role="img" aria-label={alt}>
        <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M7 3v8a2 2 0 0 0 4 0V3M9 11v10M17 21V3c-2 0-3.5 2.5-3.5 6s1.5 5 3.5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    )
  }
  const resizable = canResize(src)
  const h = (w: number) => (ratio ? Math.round(w / ratio) : undefined)
  const largest = widths[widths.length - 1]
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photoUrl(src, largest, h(largest))}
      srcSet={resizable ? widths.map((w) => `${photoUrl(src, w, h(w))} ${w}w`).join(', ') : undefined}
      sizes={resizable ? sizes : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={`bg-sunken object-cover ${className}`}
    />
  )
}
