import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function SectionHeader({ title, text, href, linkLabel = 'ყველას ნახვა', id }: { title: string; text?: string; href?: string; linkLabel?: string; id?: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div className="min-w-0">
        <h2 id={id} className="text-[1.5rem] leading-tight font-extrabold tracking-[-0.01em] sm:text-[1.75rem]">
          {title}
        </h2>
        {text ? <p className="mt-1.5 text-[0.9375rem] text-muted">{text}</p> : null}
      </div>
      {href ? (
        <Link href={href} className="group inline-flex shrink-0 items-center gap-1.5 text-[0.9375rem] font-semibold text-accent">
          <span className="hidden xs:inline">{linkLabel}</span>
          <span className="xs:hidden">ყველა</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  )
}

export function PageIntro({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) {
  return (
    <div className="container-x pt-8 pb-6 sm:pt-12 sm:pb-8">
      <h1 className="text-[1.875rem] leading-tight font-extrabold tracking-[-0.015em] sm:text-[2.5rem]">{title}</h1>
      {text ? <p className="mt-3 max-w-2xl text-base text-muted sm:text-lg">{text}</p> : null}
      {children}
    </div>
  )
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="ნავიგაცია" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={i} className="flex min-w-0 items-center gap-1.5">
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {it.href ? (
              <Link href={it.href} className="hover:text-ink">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="truncate text-ink-2">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
