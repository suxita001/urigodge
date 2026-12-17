import type { Metadata } from 'next'
import { SiteChrome } from '@/components/SiteChrome'
import SiteNotFound from './(site)/not-found'

export const metadata: Metadata = { title: 'გვერდი ვერ მოიძებნა', robots: { index: false } }

export default function NotFound() {
  return (
    <SiteChrome>
      <SiteNotFound />
    </SiteChrome>
  )
}
