import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CalendarX, Clock3, ExternalLink, Globe, MapPin, Phone, Tag, UtensilsCrossed } from 'lucide-react'
import { FavoriteButton } from '@/components/FavoriteButton'
import { FacebookIcon, InstagramIcon } from '@/components/icons'
import { OpenStatus } from '@/components/OpenStatus'
import { Photo } from '@/components/Photo'
import { Breadcrumbs, SectionHeader } from '@/components/Section'
import { DemoTag, Rating, VenueCard } from '@/components/VenueCard'
import { Gallery } from '@/components/venue/Gallery'
import { MenuView } from '@/components/venue/MenuView'
import { ReservationPanel } from '@/components/venue/ReservationPanel'
import { ShareButton } from '@/components/venue/ShareButton'
import { avgCheckLabel, priceSigns } from '@/lib/format'
import { hasHours, openState, tbilisiNow } from '@/lib/hours'
import { photoUrl } from '@/lib/photo'
import { absoluteUrl, venuePath } from '@/lib/site'
import { categories, cuisines, dayKeys, dayNames, features, neighborhoods, priceLabels } from '@/lib/taxonomy'
import type { OpeningHours, Venue } from '@/lib/types'
import { toSummary } from '@/lib/venue-model'
import { getVenue, getVenues, similarVenues } from '@/lib/venues'

export const revalidate = 60

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getVenues()).map((v) => ({ slug: v.slug }))
}

const describe = (v: Venue) =>
  (v.tagline || v.description || `${v.name} — ${v.cuisines.map((c) => cuisines[c]).join(', ')} თბილისში.`).slice(0, 155) +
  ' მენიუ ფასებით, სამუშაო საათები და მისამართი.'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = await getVenue(decodeURIComponent((await params).slug))
  if (!v) return { title: 'რესტორანი ვერ მოიძებნა' }
  const title = `${v.name} — მენიუ, ფასები${v.booking.enabled && !v.demo ? ' და ჯავშანი' : ''}`
  return {
    title,
    description: describe(v),
    alternates: { canonical: venuePath(v.slug) },
    openGraph: { title, description: describe(v), url: venuePath(v.slug), images: v.cover ? [{ url: photoUrl(v.cover, 1200, 630), width: 1200, height: 630 }] : undefined },
    // Sample restaurants are not real places, so search engines should not list them.
    robots: v.demo ? { index: false, follow: true } : undefined,
  }
}

function HoursTable({ hours, today }: { hours: OpeningHours; today: string }) {
  return (
    <table className="w-full text-sm">
      <tbody>
        {dayKeys.map((d) => {
          const h = hours[d]
          const isToday = d === today
          return (
            <tr key={d} className={isToday ? 'font-semibold text-ink' : 'text-ink-2'}>
              <th scope="row" className="py-1 text-left font-[inherit]">
                {dayNames[d]}
                {isToday ? <span className="ml-1.5 text-xs font-medium text-accent">დღეს</span> : null}
              </th>
              <td className="py-1 text-right tabular-nums">{!h || h.closed ? 'დაკეტილია' : `${h.open} – ${h.close}`}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

function jsonLd(v: Venue) {
  const dayIds: Record<string, string> = { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' }
  return {
    '@context': 'https://schema.org',
    '@type': v.category === 'cafe' || v.category === 'coffee' ? 'CafeOrCoffeeShop' : v.category === 'bar' ? 'BarOrPub' : 'Restaurant',
    name: v.name,
    description: v.description || v.tagline || undefined,
    url: absoluteUrl(venuePath(v.slug)),
    image: v.cover ? [photoUrl(v.cover, 1200)] : undefined,
    telephone: v.phone,
    servesCuisine: v.cuisines.map((c) => cuisines[c]),
    priceRange: priceSigns(v.priceLevel),
    address: { '@type': 'PostalAddress', streetAddress: v.address, addressLocality: 'თბილისი', addressCountry: 'GE' },
    geo: v.coords ? { '@type': 'GeoCoordinates', latitude: v.coords.lat, longitude: v.coords.lng } : undefined,
    hasMenu: v.menu.length ? absoluteUrl(`${venuePath(v.slug)}#menu`) : undefined,
    acceptsReservations: v.booking.enabled ? 'True' : 'False',
    openingHoursSpecification: v.hours
      ? dayKeys
          .filter((d) => v.hours?.[d] && !v.hours[d]!.closed)
          .map((d) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: dayIds[d], opens: v.hours![d]!.open, closes: v.hours![d]!.close }))
      : undefined,
  }
}

export default async function VenuePage({ params }: Props) {
  const v = await getVenue(decodeURIComponent((await params).slug))
  if (!v) notFound()
  const now = tbilisiNow()
  const similar = (await similarVenues(v, 4)).map(toSummary)
  const photos = [v.cover, ...v.gallery].filter((x): x is string => Boolean(x))
  const bookable = v.booking.enabled && !v.demo
  const mapsHref = v.mapsUrl || (v.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${v.address}, თბილისი`)}` : undefined)
  const dishCount = v.menu.reduce((n, s) => n + s.items.length, 0)

  return (
    <>
      {!v.demo ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(v)).replace(/</g, '\\u003c') }} /> : null}
      <div className="container-x pt-5">
        <Breadcrumbs items={[{ href: '/', label: 'მთავარი' }, { href: '/restaurants', label: 'რესტორნები' }, { label: v.name }]} />

        <div className="mt-4">
          <Gallery photos={photos} name={v.name} />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_23.5rem] xl:gap-14">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-semibold text-accent">{categories[v.category]}</span>
              {v.demo ? <DemoTag /> : null}
            </div>
            <h1 className="mt-2 text-[2rem] leading-[1.15] font-extrabold tracking-[-0.02em] sm:text-[2.625rem]">{v.name}</h1>
            {v.tagline ? <p className="mt-2 text-lg text-ink-2">{v.tagline}</p> : null}

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.9375rem] text-ink-2">
              <Rating value={v.rating} />
              {v.cuisines.length ? <span>{v.cuisines.map((c) => cuisines[c]).join(', ')}</span> : null}
              {v.district ? (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-4 text-muted" aria-hidden="true" />
                  {neighborhoods[v.district]}
                </span>
              ) : null}
              <span title={priceLabels[v.priceLevel]}>
                <span className="font-semibold tracking-wider">{priceSigns(v.priceLevel)}</span>
                {v.avgCheck ? <span className="text-muted"> · {avgCheckLabel(v.avgCheck)} ერთ სტუმარზე</span> : null}
              </span>
              <OpenStatus hours={v.hours} initial={openState(v.hours, now)} className="font-medium" />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {bookable ? (
                <a href="#reserve" className="btn btn-primary lg:hidden">
                  მაგიდის დაჯავშნა
                </a>
              ) : null}
              <FavoriteButton slug={v.slug} name={v.name} variant="button" />
              <ShareButton title={v.name} path={venuePath(v.slug)} />
              {v.phone ? (
                <a href={`tel:${v.phone.replace(/\s/g, '')}`} className="btn btn-outline">
                  <Phone className="size-[18px]" aria-hidden="true" />
                  დარეკვა
                </a>
              ) : null}
            </div>

            <nav className="scroller mt-8 flex gap-6 overflow-x-auto border-b border-line text-[0.9375rem] font-semibold" aria-label="გვერდის ნაწილები">
              {[
                ['#menu', 'მენიუ'],
                ...(v.offers.length ? [['#offers', 'შეთავაზებები']] : []),
                ['#about', 'ინფორმაცია'],
              ].map(([href, label]) => (
                <a key={href} href={href} className="shrink-0 border-b-2 border-transparent pb-3 whitespace-nowrap text-ink-2 hover:border-ink hover:text-ink">
                  {label}
                </a>
              ))}
            </nav>

            {v.description ? <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-2">{v.description}</p> : null}
            {v.features.length ? (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="მახასიათებლები">
                {v.features.map((f) => (
                  <li key={f} className="rounded-full bg-sunken px-3 py-1.5 text-sm text-ink-2">
                    {features[f] ?? f}
                  </li>
                ))}
              </ul>
            ) : null}

            {v.offers.length ? (
              <section id="offers" className="mt-10 scroll-mt-24" aria-labelledby="offers-h">
                <h2 id="offers-h" className="text-[1.375rem] font-extrabold">
                  შეთავაზებები
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {v.offers.map((o) => (
                    <li key={o.id} className="flex gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-4">
                      {o.image ? (
                        <Photo src={o.image} alt="" ratio={1} widths={[160, 240]} sizes="96px" className="size-20 shrink-0 rounded-xl sm:size-24" />
                      ) : (
                        <span className="grid size-20 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent sm:size-24">
                          <Tag className="size-7" aria-hidden="true" />
                        </span>
                      )}
                      <div className="min-w-0">
                        {o.badge ? <span className="inline-block rounded-md bg-accent px-2 py-0.5 text-sm font-bold text-white">{o.badge}</span> : null}
                        <h3 className="mt-1.5 leading-snug font-bold">{o.title}</h3>
                        {o.text ? <p className="mt-1 text-sm text-muted">{o.text}</p> : null}
                        {o.when ? (
                          <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-ink-2">
                            <Clock3 className="size-4 text-muted" aria-hidden="true" />
                            {o.when}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section id="menu" className="mt-10 scroll-mt-20" aria-labelledby="menu-title">
              <div className="flex items-baseline justify-between gap-4">
                <h2 id="menu-title" className="text-[1.375rem] font-extrabold">
                  მენიუ
                </h2>
                {dishCount ? <span className="text-sm text-muted">{dishCount} კერძი</span> : null}
              </div>
              {v.menu.length ? (
                <>
                  <MenuView sections={v.menu} />
                  <p className="mt-4 text-xs text-faint">ფასები ლარშია. ადგილზე ფასი და ხელმისაწვდომობა შეიძლება განსხვავდებოდეს.</p>
                </>
              ) : (
                <div className="mt-4 flex items-center gap-4 rounded-[var(--radius-card)] border border-dashed border-line-2 bg-surface p-6">
                  <UtensilsCrossed className="size-8 shrink-0 text-faint" aria-hidden="true" />
                  <p className="text-muted">მენიუ ჯერ არ არის ატვირთული.{v.phone ? ' კერძებსა და ფასებზე რესტორანს დაურეკე.' : ''}</p>
                </div>
              )}
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start" aria-label="ჯავშანი და ინფორმაცია">
            <section id="reserve" className="scroll-mt-24 rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-6" aria-labelledby="reserve-h">
              <h2 id="reserve-h" className="mb-4 text-lg font-extrabold">
                მაგიდის დაჯავშნა
              </h2>
              {bookable ? (
                <ReservationPanel restaurantId={v.id} restaurantName={v.name} hours={v.hours} booking={v.booking} phone={v.phone} now={now} />
              ) : (
                <div className="flex gap-3">
                  <CalendarX className="mt-0.5 size-5 shrink-0 text-muted" aria-hidden="true" />
                  <div className="text-[0.9375rem] text-ink-2">
                    {v.demo ? (
                      <p>ეს სადემონსტრაციო რესტორანია, ამიტომ ჯავშანი გამორთულია.</p>
                    ) : (
                      <p>ამ რესტორანში ონლაინ ჯავშანი ჯერ არ მუშაობს.{v.phone ? ' მაგიდის დასაჯავშნად დაურეკე პირდაპირ.' : ''}</p>
                    )}
                    {v.phone ? (
                      <a href={`tel:${v.phone.replace(/\s/g, '')}`} className="btn btn-dark mt-4 w-full">
                        <Phone className="size-[18px]" aria-hidden="true" />
                        {v.phone}
                      </a>
                    ) : null}
                  </div>
                </div>
              )}
            </section>

            <section id="about" className="scroll-mt-24 rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-6" aria-labelledby="about-h">
              <h2 id="about-h" className="text-lg font-extrabold">
                ინფორმაცია
              </h2>
              <ul className="mt-4 space-y-3 text-[0.9375rem]">
                {v.address ? (
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 size-5 shrink-0 text-muted" aria-hidden="true" />
                    <div>
                      <p>{v.address}</p>
                      {mapsHref ? (
                        <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
                          რუკაზე ნახვა
                          <ExternalLink className="size-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </li>
                ) : null}
                {v.phone ? (
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 size-5 shrink-0 text-muted" aria-hidden="true" />
                    <a href={`tel:${v.phone.replace(/\s/g, '')}`} className="hover:text-accent">
                      {v.phone}
                    </a>
                  </li>
                ) : null}
                {v.website ? (
                  <li className="flex gap-3">
                    <Globe className="mt-0.5 size-5 shrink-0 text-muted" aria-hidden="true" />
                    <a href={v.website} target="_blank" rel="noopener noreferrer" className="truncate hover:text-accent">
                      {v.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                    </a>
                  </li>
                ) : null}
                {v.instagram || v.facebook ? (
                  <li className="flex gap-2 pl-8">
                    {v.instagram ? (
                      <a href={v.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-9 place-items-center rounded-full border border-line hover:border-ink">
                        <InstagramIcon className="size-[18px]" />
                      </a>
                    ) : null}
                    {v.facebook ? (
                      <a href={v.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid size-9 place-items-center rounded-full border border-line hover:border-ink">
                        <FacebookIcon className="size-[18px]" />
                      </a>
                    ) : null}
                  </li>
                ) : null}
              </ul>
              {hasHours(v.hours) ? (
                <div className="mt-5 border-t border-line pt-4">
                  <h3 className="mb-2 flex items-center gap-2 text-sm font-bold">
                    <Clock3 className="size-4 text-muted" aria-hidden="true" />
                    სამუშაო საათები
                  </h3>
                  <HoursTable hours={v.hours!} today={now.day} />
                </div>
              ) : null}
              {v.branches.length > 1 ? (
                <div className="mt-5 border-t border-line pt-4">
                  <h3 className="mb-2 text-sm font-bold">ფილიალები</h3>
                  <ul className="space-y-2.5 text-sm">
                    {v.branches.map((b) => (
                      <li key={b.id}>
                        <p className="font-semibold">{b.name || b.address}</p>
                        {b.name && b.address ? <p className="text-muted">{b.address}</p> : null}
                        {b.phone ? (
                          <a href={`tel:${b.phone.replace(/\s/g, '')}`} className="text-accent hover:underline">
                            {b.phone}
                          </a>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          </aside>
        </div>

        {similar.length ? (
          <section className="mt-16" aria-labelledby="similar">
            <SectionHeader id="similar" title="შეიძლება მოგეწონოს" href="/restaurants" />
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {similar.map((s) => (
                <li key={s.slug}>
                  <VenueCard venue={s} now={now} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      <div data-bottom-bar className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-bold">{v.name}</p>
            <OpenStatus hours={v.hours} initial={openState(v.hours, now)} className="max-w-full text-sm" />
          </div>
          {bookable ? (
            <a href="#reserve" className="btn btn-primary">
              დაჯავშნა
            </a>
          ) : v.phone ? (
            <a href={`tel:${v.phone.replace(/\s/g, '')}`} className="btn btn-dark">
              <Phone className="size-[18px]" aria-hidden="true" />
              დარეკვა
            </a>
          ) : (
            <a href="#menu" className="btn btn-dark">
              მენიუ
            </a>
          )}
        </div>
      </div>
    </>
  )
}
