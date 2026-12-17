import type { MetadataRoute } from 'next'
import { posts } from '@/lib/blog'
import { absoluteUrl, venuePath } from '@/lib/site'
import { getVenues } from '@/lib/venues'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const venues = (await getVenues()).filter((v) => !v.demo)
  const pages = ['/', '/restaurants', '/categories', '/offers', '/blog', '/for-restaurants', '/about', '/terms', '/privacy']
  return [
    ...pages.map((p) => ({ url: absoluteUrl(p), changeFrequency: 'daily' as const, priority: p === '/' ? 1 : 0.7 })),
    ...venues.map((v) => ({ url: absoluteUrl(venuePath(v.slug)), changeFrequency: 'weekly' as const, priority: 0.8 })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: p.date, changeFrequency: 'monthly' as const, priority: 0.5 })),
  ]
}
