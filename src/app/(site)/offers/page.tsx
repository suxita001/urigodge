import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Clock3, Tag } from 'lucide-react'
import { Photo } from '@/components/Photo'
import { PageIntro } from '@/components/Section'
import { DemoTag } from '@/components/VenueCard'
import { dayMonth } from '@/lib/format'
import { venuePath } from '@/lib/site'
import { neighborhoods } from '@/lib/taxonomy'
import { getOffers } from '@/lib/venues'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'შეთავაზებები და ფასდაკლებები',
  description: 'თბილისის რესტორნების ფასდაკლებები, ბიზნეს-ლანჩები, „ბედნიერი საათი“ და სპეციალური შეთავაზებები ერთ გვერდზე.',
  alternates: { canonical: '/offers' },
}

export default async function OffersPage() {
  const offers = await getOffers()
  return (
    <>
      <PageIntro title="შეთავაზებები" text="ფასდაკლებები, ბიზნეს-ლანჩები და სპეციალური საღამოები თბილისის რესტორნებში." />
      <div className="container-x">
        {offers.length ? (
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {offers.map((o) => (
              <li key={`${o.venue.slug}-${o.id}`}>
                <Link href={`${venuePath(o.venue.slug)}#offers`} className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface shadow-card transition-shadow hover:shadow-lift">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Photo src={o.image ?? o.venue.cover} alt="" ratio={16 / 9} widths={[400, 640]} sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" className="size-full transition-transform duration-500 group-hover:scale-[1.03]" />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      {o.badge ? <span className="rounded-lg bg-accent px-2.5 py-1 text-base font-extrabold text-white">{o.badge}</span> : null}
                      {o.venue.demo ? <DemoTag className="py-1 text-xs" /> : null}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-sm font-semibold text-accent">
                      {o.venue.name}
                      {o.venue.district ? <span className="font-normal text-muted"> · {neighborhoods[o.venue.district]}</span> : null}
                    </p>
                    <h2 className="mt-1.5 text-lg leading-snug font-bold">{o.title}</h2>
                    {o.text ? <p className="mt-1.5 text-[0.9375rem] text-muted">{o.text}</p> : null}
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4 text-sm">
                      <span className="inline-flex items-center gap-1.5 font-medium text-ink-2">
                        <Clock3 className="size-4 text-muted" aria-hidden="true" />
                        {o.when ?? 'მუდმივი'}
                        {o.until ? ` · ${dayMonth(o.until)}-მდე` : ''}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-accent">
                        ნახვა
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center rounded-[var(--radius-card)] border border-dashed border-line-2 bg-surface px-6 py-16 text-center">
            <Tag className="size-10 text-faint" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold">აქტიური შეთავაზებები ჯერ არ არის</h2>
            <p className="mt-2 text-muted">შემოგვიარე მოგვიანებით — რესტორნები შეთავაზებებს რეგულარულად ამატებენ.</p>
            <Link href="/restaurants" className="btn btn-dark mt-6">
              რესტორნების ნახვა
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
