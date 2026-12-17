import type { Metadata } from 'next'
import { Explorer } from '@/components/explore/Explorer'
import { Breadcrumbs } from '@/components/Section'
import { filtersTitle, parseFilters } from '@/lib/filters'
import { tbilisiNow } from '@/lib/hours'
import type { NeighborhoodId } from '@/lib/types'
import { getSummaries } from '@/lib/venues'

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const f = parseFilters(await searchParams)
  const title = f.cat || f.district ? `${filtersTitle(f)} — რესტორნები` : 'რესტორნები, კაფეები და ბარები თბილისში'
  const filtered = Object.keys(await searchParams).length > 0
  return {
    title,
    description: 'მოძებნე რესტორანი სამზარეულოს, რაიონის, ფასის და რეიტინგის მიხედვით. მენიუები ფასებით, სამუშაო საათები და მაგიდის დაჯავშნა.',
    alternates: { canonical: '/restaurants' },
    // Filtered combinations are endless; let search engines index the main list only.
    robots: filtered ? { index: false, follow: true } : undefined,
  }
}

export default async function RestaurantsPage({ searchParams }: Props) {
  const params = await searchParams
  const initial = parseFilters(params)
  const venues = await getSummaries()
  const perDistrict = new Map<NeighborhoodId, number>()
  for (const v of venues) if (v.district) perDistrict.set(v.district, (perDistrict.get(v.district) ?? 0) + 1)
  const districts = [...perDistrict.keys()]

  return (
    <>
      <div className="container-x pt-6 sm:pt-8">
        <Breadcrumbs items={[{ href: '/', label: 'მთავარი' }, { label: 'რესტორნები' }]} />
      </div>
      <Explorer key={JSON.stringify(initial)} venues={venues} initial={initial} now={tbilisiNow()} districts={districts} />
    </>
  )
}
