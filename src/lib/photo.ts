/**
 * Photos are stored as a full URL (Cloudinary uploads, anything else) or as an Unsplash CDN name
 * ("photo-…", used by the demo restaurants). Both CDNs resize and crop on the fly.
 */
export function canResize(src: string): boolean {
  return src.startsWith('photo-') || (src.includes('res.cloudinary.com') && src.includes('/upload/'))
}

export function photoUrl(src: string, w: number, h?: number): string {
  if (src.startsWith('photo-')) {
    const crop = h ? `&h=${h}&fit=crop` : ''
    return `https://images.unsplash.com/${src}?w=${w}${crop}&auto=format&q=70`
  }
  if (src.includes('res.cloudinary.com') && src.includes('/upload/')) {
    const t = h ? `c_fill,g_auto,w_${w},h_${h}` : `c_limit,w_${w}`
    return src.replace('/upload/', `/upload/f_auto,q_auto,${t}/`)
  }
  return src
}
