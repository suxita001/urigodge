import type { Metadata } from 'next'
import Link from 'next/link'
import { Photo } from '@/components/Photo'
import { PageIntro } from '@/components/Section'
import { posts } from '@/lib/blog'
import { longDate } from '@/lib/format'

export const metadata: Metadata = {
  title: 'ბლოგი — რჩევები და გზამკვლევები',
  description: 'როგორ ავირჩიოთ რესტორანი, როგორ მივირთვათ ხინკალი და როგორ მუშაობს მაგიდის დაჯავშნა — სტატიები Urigod-ისგან.',
  alternates: { canonical: '/blog' },
}

export default function BlogPage() {
  const [first, ...rest] = [...posts].sort((a, b) => b.date.localeCompare(a.date))
  return (
    <>
      <PageIntro title="ბლოგი" text="რჩევები, გზამკვლევები და სიახლეები თბილისის რესტორნების შესახებ." />
      <div className="container-x">
        <Link href={`/blog/${first.slug}`} className="group grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface md:grid-cols-[1.2fr_1fr]">
          <Photo src={first.cover} alt={first.coverAlt} ratio={16 / 10} widths={[640, 960]} sizes="(min-width: 768px) 55vw, 100vw" priority className="aspect-[16/10] w-full" />
          <div className="p-6 pt-0 md:p-8 md:pl-2">
            <p className="text-sm text-muted">
              {longDate(first.date)} · {first.minutes} წთ საკითხავი
            </p>
            <h2 className="mt-2 text-2xl leading-snug font-extrabold group-hover:text-accent sm:text-[1.75rem]">{first.title}</h2>
            <p className="mt-3 text-muted">{first.excerpt}</p>
          </div>
        </Link>
        <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {rest.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group block">
                <Photo src={p.cover} alt={p.coverAlt} ratio={16 / 10} widths={[480, 720]} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[16/10] w-full rounded-[var(--radius-card)]" />
                <p className="mt-3 text-sm text-muted">
                  {longDate(p.date)} · {p.minutes} წთ საკითხავი
                </p>
                <h2 className="mt-1 text-xl leading-snug font-bold group-hover:text-accent">{p.title}</h2>
                <p className="mt-2 text-[0.9375rem] text-muted">{p.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
