import { DemoBar, Footer } from '@/components/Footer'
import { Header, type NavCollection } from '@/components/Header'
import { collections } from '@/lib/taxonomy'
import { countByCollection, getVenues } from '@/lib/venues'
import type { NeighborhoodId } from '@/lib/types'

/** Header, demo notice and footer around a page. Also used by the top-level 404 page. */
export async function SiteChrome({ children }: { children: React.ReactNode }) {
  const venues = await getVenues()
  const counts = await countByCollection()
  const perDistrict = new Map<NeighborhoodId, number>()
  for (const v of venues) if (v.district) perDistrict.set(v.district, (perDistrict.get(v.district) ?? 0) + 1)
  const districts = [...perDistrict.entries()].sort((a, b) => b[1] - a[1]).map(([d]) => d)
  const nav: NavCollection[] = collections.filter((c) => counts[c.id] > 0).map((c) => ({ id: c.id, label: c.label, icon: c.icon, count: counts[c.id] }))

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        მთავარ შინაარსზე გადასვლა
      </a>
      {venues.some((v) => v.demo) ? <DemoBar /> : null}
      <Header districts={districts} collections={nav} />
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}
