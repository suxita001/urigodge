import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { CollectionIcon } from '@/components/icons'
import { Photo } from '@/components/Photo'
import { PageIntro } from '@/components/Section'
import { collections, inCollection, neighborhoods } from '@/lib/taxonomy'
import type { NeighborhoodId } from '@/lib/types'
import { getVenues } from '@/lib/venues'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'კატეგორიები — სამზარეულო და რაიონები',
  description: 'ქართული, იტალიური, სუში, ბურგერები, ვეგანური და სხვა — აირჩიე სამზარეულო ან თბილისის რაიონი და იპოვე შესაფერისი ადგილი.',
  alternates: { canonical: '/categories' },
}

export default async function CategoriesPage() {
  const venues = await getVenues()
  const groups = collections
    .map((c) => {
      const list = venues.filter((v) => inCollection(v, c.id))
      return { ...c, count: list.length, cover: list.find((v) => v.cover)?.cover }
    })
    .filter((c) => c.count > 0)
  const perDistrict = new Map<NeighborhoodId, number>()
  for (const v of venues) if (v.district) perDistrict.set(v.district, (perDistrict.get(v.district) ?? 0) + 1)
  const districts = [...perDistrict.entries()].sort((a, b) => b[1] - a[1])

  return (
    <>
      <PageIntro title="კატეგორიები" text="აირჩიე სამზარეულო, კერძის ტიპი ან რაიონი." />
      <section className="container-x" aria-labelledby="cuisine-h">
        <h2 id="cuisine-h" className="sr-only">
          სამზარეულო
        </h2>
        <ul className="grid grid-cols-1 gap-4 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {groups.map((c) => (
            <li key={c.id}>
              <Link href={`/restaurants?cat=${c.id}`} className="group relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] bg-night p-5 text-white">
                <Photo src={c.cover} alt="" ratio={4 / 3} widths={[360, 540]} sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw" className="absolute inset-0 -z-10 size-full transition-transform duration-500 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(16_11_8/0.85)_0%,rgb(16_11_8/0.25)_60%,rgb(16_11_8/0)_100%)]" aria-hidden="true" />
                <span className="mb-3 grid size-10 place-items-center rounded-xl bg-white text-accent">
                  <CollectionIcon name={c.icon} className="size-5" />
                </span>
                <span className="text-xl font-bold">{c.label}</span>
                <span className="text-sm text-white/80">{c.count} ადგილი</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x mt-14" aria-labelledby="districts-h">
        <h2 id="districts-h" className="text-[1.5rem] font-extrabold sm:text-[1.75rem]">
          რაიონების მიხედვით
        </h2>
        <ul className="mt-5 grid grid-cols-1 gap-3 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {districts.map(([d, n]) => (
            <li key={d}>
              <Link href={`/restaurants?district=${d}`} className="flex items-center gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-4 transition hover:border-ink/25 hover:shadow-card">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sunken text-ink-2">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{neighborhoods[d]}</span>
                  <span className="block text-sm text-muted">{n} ადგილი</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
