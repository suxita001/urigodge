import type { Metadata } from 'next'
import { FavoritesView } from '@/components/account/FavoritesView'
import { PageIntro } from '@/components/Section'
import { tbilisiNow } from '@/lib/hours'
import { getSummaries } from '@/lib/venues'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'რჩეულები',
  description: 'შენი შენახული რესტორნები, კაფეები და ბარები.',
  robots: { index: false, follow: true },
}

export default async function FavoritesPage() {
  const venues = await getSummaries()
  return (
    <>
      <PageIntro title="რჩეულები" text="ადგილები, რომლებიც შეინახე." />
      <div className="container-x">
        <FavoritesView venues={venues} now={tbilisiNow()} />
      </div>
    </>
  )
}
