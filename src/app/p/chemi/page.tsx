import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { offer, personal, personalUrl, pitchLink, pitchText } from '@/config/personal'
import { WhatsAppIcon } from '@/components/icons'
import { Copy } from './Copy'

export const metadata: Metadata = {
  title: 'პერსონალური დემოები',
  robots: { index: false, follow: false },
}

const date = (d: string) =>
  new Intl.DateTimeFormat('ka-GE', { day: 'numeric', month: 'long', timeZone: 'Asia/Tbilisi' }).format(new Date(`${d}T12:00:00+04:00`))

/** Private list of personal demos: open one, copy its link, or send it to the owner on WhatsApp with a ready message. */
export default function PersonalList() {
  const list = [...personal].sort((a, b) => b.created.localeCompare(a.created))
  return (
    <main className="mx-auto min-h-dvh w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="text-sm font-semibold text-accent-text">urigod · მხოლოდ შენთვის</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">პერსონალური დემოები</h1>
      <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-muted">
        ეს გვერდი მთავარ საიტზე არსად ჩანს და Google-ში არ ინდექსირდება. თითო დემოს ბმული მხოლოდ იმას აქვს, ვისაც გაუგზავნი.
        შეთავაზება: <span className="font-semibold text-fg">{offer.price}₾</span>, მზად {offer.time}, დომეინი შედის.
      </p>

      <ul className="mt-10 grid gap-4">
        {list.map((p) => (
          <li key={p.slug} className="rounded-2xl border border-line bg-card p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="text-xl font-bold">{p.name}</h2>
              <span className="text-[13.5px] text-muted">{date(p.created)}</span>
            </div>
            <p className="mt-1 text-[15px] text-muted">{p.niche}</p>
            <p className="mt-3 font-mono text-[13.5px] break-all text-fg/80">{personalUrl(p.slug).replace('https://', '')}</p>

            <div className="mt-5 grid gap-2 sm:flex sm:flex-wrap">
              <a
                href={`/p/${p.slug}`}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-fg px-5 text-[14.5px] font-semibold text-bg transition hover:opacity-90"
              >
                გახსნა
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={pitchLink(p)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-wa px-4 text-[14.5px] whitespace-nowrap font-semibold text-[#06281a] transition hover:brightness-105"
              >
                <WhatsAppIcon className="size-[18px]" />
                გაუგზავნე მფლობელს
              </a>
              <Copy
                text={personalUrl(p.slug)}
                className="inline-flex h-11 items-center justify-center rounded-full border border-line px-5 text-[14.5px] font-semibold transition hover:bg-fg/5"
              />
            </div>

            <details className="mt-4 text-[14px]">
              <summary className="cursor-pointer py-1.5 text-muted">რა ტექსტი გაეგზავნება</summary>
              <p className="mt-2 rounded-xl bg-bg-2 p-4 leading-relaxed whitespace-pre-line">{pitchText(p)}</p>
            </details>
          </li>
        ))}
      </ul>
    </main>
  )
}
