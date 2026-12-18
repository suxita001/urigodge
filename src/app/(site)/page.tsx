import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CalendarCheck, Check, Star } from 'lucide-react'
import { HeroSearch } from '@/components/home/HeroSearch'
import { NearbySection } from '@/components/home/NearbySection'
import { CollectionIcon } from '@/components/icons'
import { Photo } from '@/components/Photo'
import { SectionHeader } from '@/components/Section'
import { DemoTag, VenueCard } from '@/components/VenueCard'
import { posts } from '@/lib/blog'
import { photoUrl } from '@/lib/photo'
import { heroPhoto } from '@/lib/demo'
import { gel, longDate } from '@/lib/format'
import { tbilisiNow } from '@/lib/hours'
import { venuePath } from '@/lib/site'
import { collections, neighborhoods } from '@/lib/taxonomy'
import type { NeighborhoodId } from '@/lib/types'
import { toSummary } from '@/lib/venue-model'
import { countByCollection, getOffers, getPopularDishes, getTopRated, getVenues } from '@/lib/venues'

export const revalidate = 60

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default async function HomePage() {
  const [venues, offers, dishes, top, counts] = await Promise.all([getVenues(), getOffers(), getPopularDishes(10), getTopRated(5), countByCollection()])
  const now = tbilisiNow()
  const summaries = venues.map(toSummary)
  const popular = summaries.slice(0, 8)
  const perDistrict = new Map<NeighborhoodId, number>()
  for (const v of venues) if (v.district) perDistrict.set(v.district, (perDistrict.get(v.district) ?? 0) + 1)
  const districts = [...perDistrict.entries()].sort((a, b) => b[1] - a[1]).map(([d]) => d)
  const featuredOffer = offers.find((o) => o.image) ?? offers[0]
  const shownCollections = collections.filter((c) => counts[c.id] > 0)

  return (
    <>
      {/* Hero */}
      <div className="container-x pt-3 sm:pt-5">
        <section className="relative isolate overflow-hidden rounded-[1.25rem] bg-night text-white sm:rounded-[1.75rem]">
          {/* Tall crop on phones, wide crop on larger screens. */}
          <picture>
            <source media="(max-width: 639px)" srcSet={[480, 800, 1080].map((w) => `${photoUrl(heroPhoto, w, Math.round(w * 1.9))} ${w}w`).join(', ')} sizes="100vw" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoUrl(heroPhoto, 1440, 720)}
              srcSet={[1024, 1440, 1920].map((w) => `${photoUrl(heroPhoto, w, w / 2)} ${w}w`).join(', ')}
              sizes="(min-width: 1280px) 1216px, 100vw"
              alt=""
              fetchPriority="high"
              className="absolute inset-0 -z-10 size-full bg-night object-cover object-[70%_50%]"
            />
          </picture>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(16_11_8/0.92)_0%,rgb(16_11_8/0.72)_42%,rgb(16_11_8/0.2)_100%)]" aria-hidden="true" />
          <div className="px-5 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <p className="text-sm font-semibold text-white/75">თბილისი · {venues.length} ადგილი · მენიუები ფასებით</p>
            <h1 className="mt-3 max-w-[48rem] text-[2.125rem] leading-[1.12] font-extrabold tracking-[-0.02em] xs:text-[2.5rem] sm:text-[3.25rem] lg:text-[3.75rem]">
              აღმოაჩინე თბილისის <span className="text-[#ff4f5a]">საუკეთესო</span> რესტორნები
            </h1>
            <p className="mt-4 max-w-[32rem] text-base leading-relaxed text-white/80 sm:text-lg">ნახე მენიუ და ფასები, გაიგე ღიაა თუ არა და დაჯავშნე მაგიდა — ყველაფერი ერთ ადგილას.</p>
            <HeroSearch districts={districts} />
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="პოპულარული სამზარეულო">
              {shownCollections.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/restaurants?cat=${c.id}`}
                    className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/20 bg-black/25 px-3.5 text-sm font-medium text-white transition hover:border-white/60 hover:bg-black/40"
                  >
                    <CollectionIcon name={c.icon} className="size-4" />
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Popular */}
      <section className="container-x mt-14 sm:mt-16" aria-labelledby="popular">
        <SectionHeader id="popular" title="პოპულარული რესტორნები" text="ადგილები, რომლებსაც სტუმრები ყველაზე ხშირად ათვალიერებენ" href="/restaurants" />
        <ul className="scroller -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {popular.map((v, i) => (
            <li key={v.slug} className="w-[78%] shrink-0 xs:w-[62%] sm:w-auto">
              <VenueCard venue={v} now={now} priority={i < 2} />
            </li>
          ))}
        </ul>
      </section>

      {/* Offer + ranking + owners */}
      <section className="container-x mt-14 grid grid-cols-1 gap-5 sm:mt-16 lg:grid-cols-2 xl:grid-cols-[1.25fr_1fr_0.9fr]" aria-label="შეთავაზებები და რეიტინგი">
        {featuredOffer ? (
          <Link href={`${venuePath(featuredOffer.venue.slug)}#offers`} className="group relative isolate flex min-h-[20rem] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] bg-night p-6 text-white sm:p-8">
            <Photo src={featuredOffer.image ?? featuredOffer.venue.cover} alt="" widths={[480, 720, 960]} sizes="(min-width: 1024px) 480px, 100vw" className="absolute inset-0 -z-10 size-full transition-transform duration-700 group-hover:scale-[1.03]" />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(16_11_8/0.9)_0%,rgb(16_11_8/0.55)_50%,rgb(16_11_8/0.1)_100%)]" aria-hidden="true" />
            <div className="absolute top-6 left-6 flex gap-2 sm:top-8 sm:left-8">
              <span className="rounded-lg bg-accent px-3 py-1.5 text-sm font-bold">შეთავაზება</span>
              {featuredOffer.venue.demo ? <DemoTag className="py-1.5 text-sm" /> : null}
            </div>
            {featuredOffer.badge ? <p className="text-[3.25rem] leading-none font-extrabold tracking-[-0.03em] sm:text-[4rem]">{featuredOffer.badge}</p> : null}
            <h2 className="mt-2 text-[1.375rem] leading-snug font-bold sm:text-2xl">{featuredOffer.title}</h2>
            <p className="mt-1.5 text-white/80">
              {featuredOffer.venue.name}
              {featuredOffer.when ? ` · ${featuredOffer.when}` : ''}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 font-semibold">
              შეთავაზების ნახვა
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        ) : null}

        <div className="card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold">საუკეთესო რეიტინგით</h2>
            <Link href="/restaurants?sort=rating" className="shrink-0 text-sm font-semibold whitespace-nowrap text-accent hover:underline">
              სრული სია
            </Link>
          </div>
          <ol className="mt-4 divide-y divide-line">
            {top.map((v, i) => (
              <li key={v.slug}>
                <Link href={venuePath(v.slug)} className="group flex items-center gap-3 py-2.5">
                  <span className={`w-5 shrink-0 text-center text-lg font-extrabold ${i === 0 ? 'text-accent' : 'text-faint'}`}>{i + 1}</span>
                  <Photo src={v.cover} alt="" ratio={1} widths={[112]} className="size-12 shrink-0 rounded-xl" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold group-hover:text-accent">{v.name}</span>
                    <span className="block truncate text-sm text-muted">{v.district ? neighborhoods[v.district] : ''}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-sm font-bold">
                    <Star className="size-4 fill-star text-star" aria-hidden="true" />
                    {v.rating?.toFixed(1)}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          {top.some((v) => v.demo) ? <p className="mt-3 text-xs text-faint">რეიტინგი ჯერ მხოლოდ სადემონსტრაციო რესტორნებს აქვს.</p> : null}
        </div>

        <div className="flex flex-col rounded-[var(--radius-card)] bg-accent-soft p-6 sm:p-7 lg:col-span-2 xl:col-span-1">
          <span className="grid size-11 place-items-center rounded-xl bg-accent text-white">
            <CalendarCheck className="size-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-xl leading-snug font-extrabold">რესტორნის მფლობელი ხარ?</h2>
          <p className="mt-2 text-[0.9375rem] text-ink-2">დაამატე შენი ადგილი Urigod-ზე და მიიღე ჯავშნები პირდაპირ.</p>
          <ul className="mt-4 space-y-2 text-[0.9375rem] text-ink-2">
            {['მენიუ ფოტოებით და ფასებით', 'შეთავაზებები მთავარ გვერდზე', 'ჯავშნების მართვა ერთ პანელში'].map((t) => (
              <li key={t} className="flex gap-2">
                <Check className="mt-0.5 size-[18px] shrink-0 text-accent" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-6">
            <Link href="/for-restaurants" className="btn btn-primary">
              რესტორნის დამატება
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-x mt-14 sm:mt-16" aria-labelledby="categories">
        <SectionHeader id="categories" title="რას მიირთმევ დღეს?" text="აირჩიე სამზარეულო ან კერძის ტიპი" href="/categories" linkLabel="ყველა კატეგორია" />
        <ul className="grid grid-cols-2 gap-3 xs:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7">
          {shownCollections.slice(0, 14).map((c) => (
            <li key={c.id}>
              <Link href={`/restaurants?cat=${c.id}`} className="group flex h-full flex-col items-start gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-4 transition hover:border-ink/25 hover:shadow-card">
                <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent transition group-hover:bg-accent group-hover:text-white">
                  <CollectionIcon name={c.icon} className="size-[22px]" />
                </span>
                <span>
                  <span className="block text-[0.9375rem] leading-snug font-semibold">{c.label}</span>
                  <span className="mt-0.5 block text-sm text-muted">{counts[c.id]} ადგილი</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Dishes */}
      {dishes.length ? (
        <section className="mt-14 sm:mt-16" aria-labelledby="dishes">
          <div className="container-x">
            <SectionHeader id="dishes" title="ღირს გასინჯვა" text="კერძები, რომლებსაც რესტორნები თავად გირჩევენ" />
          </div>
          <ul className="scroller container-x flex gap-4 overflow-x-auto pb-2">
            {dishes.map((d) => (
              <li key={`${d.venue.slug}-${d.id}`} className="w-[15.5rem] shrink-0">
                <Link href={`${venuePath(d.venue.slug)}#menu`} className="group block">
                  <div className="relative aspect-square overflow-hidden rounded-[var(--radius-card)]">
                    <Photo src={d.image} alt={d.name} ratio={1} widths={[320, 480]} sizes="248px" className="size-full transition-transform duration-500 group-hover:scale-[1.04]" />
                    <span className="absolute bottom-3 left-3 rounded-lg bg-white px-2.5 py-1 text-sm font-bold shadow-card">{gel(d.price)}</span>
                  </div>
                  <h3 className="mt-3 leading-snug font-bold group-hover:text-accent">{d.name}</h3>
                  <p className="mt-0.5 truncate text-sm text-muted">{d.venue.name}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Nearby */}
      {districts.length ? (
        <section className="container-x mt-14 sm:mt-16" aria-labelledby="nearby">
          <SectionHeader id="nearby" title="რესტორნები შენთან ახლოს" text="აირჩიე რაიონი ან გაგვიზიარე მდებარეობა" />
          <NearbySection venues={summaries} districts={districts.slice(0, 7)} now={now} />
        </section>
      ) : null}

      {/* Blog */}
      <section className="container-x mt-14 sm:mt-16" aria-labelledby="blog">
        <SectionHeader id="blog" title="ბლოგიდან" text="რჩევები, გზამკვლევები და სიახლეები" href="/blog" linkLabel="ყველა სტატია" />
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group block">
                <Photo src={p.cover} alt={p.coverAlt} ratio={16 / 10} widths={[400, 640]} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[16/10] w-full rounded-[var(--radius-card)]" />
                <p className="mt-3 text-sm text-muted">
                  {longDate(p.date)} · {p.minutes} წთ
                </p>
                <h3 className="mt-1 text-lg leading-snug font-bold group-hover:text-accent">{p.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
