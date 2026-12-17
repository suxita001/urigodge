import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { Photo } from '@/components/Photo'
import { Breadcrumbs } from '@/components/Section'
import { postBySlug, posts } from '@/lib/blog'
import { longDate } from '@/lib/format'
import { photoUrl } from '@/lib/photo'
import { absoluteUrl, site } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = postBySlug((await params).slug)
  if (!p) return {}
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: 'article', title: p.title, description: p.excerpt, publishedTime: p.date, images: [{ url: photoUrl(p.cover, 1200, 630), width: 1200, height: 630 }] },
  }
}

export default async function PostPage({ params }: Props) {
  const p = postBySlug((await params).slug)
  if (!p) notFound()
  const others = posts.filter((x) => x.slug !== p.slug)
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    image: photoUrl(p.cover, 1200, 630),
    url: absoluteUrl(`/blog/${p.slug}`),
    inLanguage: 'ka',
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
  }

  return (
    <article className="pt-6 sm:pt-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <div className="container-x max-w-3xl">
        <Breadcrumbs items={[{ href: '/', label: 'მთავარი' }, { href: '/blog', label: 'ბლოგი' }, { label: p.title }]} />
        <p className="mt-6 text-sm text-muted">
          {longDate(p.date)} · {p.minutes} წთ საკითხავი
        </p>
        <h1 className="mt-2 text-[1.875rem] leading-[1.2] font-extrabold tracking-[-0.015em] sm:text-[2.5rem]">{p.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-2">{p.excerpt}</p>
      </div>
      <div className="container-x mt-8 max-w-4xl">
        <Photo src={p.cover} alt={p.coverAlt} ratio={16 / 9} widths={[640, 960, 1280]} sizes="(min-width: 896px) 832px, 100vw" priority className="aspect-[16/9] w-full rounded-[1.25rem]" />
      </div>
      <div className="prose-ka container-x mt-4 max-w-3xl text-[1.0625rem]">
        {p.body.map((b, i) =>
          'h2' in b ? (
            <h2 key={i}>{b.h2}</h2>
          ) : 'ul' in b ? (
            <ul key={i}>
              {b.ul.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          ) : (
            <p key={i}>{b.p}</p>
          ),
        )}
        <div className="mt-10 rounded-[var(--radius-card)] bg-accent-soft p-6">
          <p className="font-bold text-ink">იპოვე ადგილი დღევანდელი საღამოსთვის</p>
          <Link href="/restaurants" className="btn btn-primary mt-4 no-underline">
            რესტორნების ნახვა
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <aside className="container-x mt-14 max-w-3xl" aria-labelledby="more-h">
        <h2 id="more-h" className="text-xl font-extrabold">
          სხვა სტატიები
        </h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/blog/${o.slug}`} className="group flex items-center gap-4 py-4">
                <Photo src={o.cover} alt="" ratio={1} widths={[160]} className="size-16 shrink-0 rounded-xl" />
                <span className="font-semibold group-hover:text-accent">{o.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </article>
  )
}
