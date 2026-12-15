import { Check, Sparkles, Timer } from 'lucide-react'
import type { ReactNode } from 'react'
import { site, whatsappLink } from '@/config/site'
import { WhatsAppIcon } from '../icons'
import { buttonStyles, Container, delay, SectionHeading } from '../ui'

const { sites, custom, extras } = site.pricing

function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-text">
        <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
      </span>
      <span>{children}</span>
    </li>
  )
}

const card = 'spot relative flex h-full min-w-0 flex-col rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 sm:p-8'

export function Pricing() {
  return (
    <section id="pricing" className="border-y border-line bg-bg-2 py-24 sm:py-32">
      <Container>
        <SectionHeading
          className="mx-auto text-center [&>p:first-child]:justify-center"
          eyebrow="ფასები"
          title="ორი ვარიანტი, ფარული ხარჯების გარეშე"
          lead={`ფასი ერთჯერადია და ჰოსტინგი პირველი წელი უფასოა. ${site.promise}`}
        />

        <div className="mx-auto mt-14 grid max-w-4xl items-stretch gap-5 sm:mt-16 md:grid-cols-2 lg:gap-6">
          {sites.map((s, i) => (
            <div key={s.id} data-reveal style={delay(i * 110)} className="min-w-0">
              <article
                className={`${card} ${
                  s.featured
                    ? 'border-2 border-accent bg-card shadow-[0_30px_70px_-30px_var(--accent)]'
                    : 'border border-line bg-card shadow-[var(--shadow)]'
                }`}
              >
                {s.featured ? (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1.5 text-xs font-bold whitespace-nowrap text-[#111] shadow-lg">
                    საუკეთესო დასაწყისად
                  </span>
                ) : null}

                <h3 className="text-lg font-semibold">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pretty text-muted md:min-h-[4.5em]">{s.description}</p>

                <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-5xl font-bold tracking-tight">
                    {s.price}
                    <span className="ml-1 text-3xl">₾</span>
                  </span>
                  <span className="text-sm text-muted">{s.period}</span>
                </p>
                <p className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-[13px] font-semibold text-accent-text">
                  <Timer className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                  მზადაა {s.time}
                </p>

                <ul className="mt-7 flex-1 space-y-3 border-t border-line pt-7 text-[15px]">
                  {s.features.map((f) => (
                    <CheckItem key={f}>{f}</CheckItem>
                  ))}
                  <CheckItem>{s.revisions} რაუნდი ცვლილება</CheckItem>
                </ul>

                <a
                  href={whatsappLink(`(${s.name}, ${s.price}₾)`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 w-full ${s.featured ? buttonStyles.primary : buttonStyles.secondary}`}
                >
                  <WhatsAppIcon className="size-5 max-[379px]:hidden" />
                  <span className="whitespace-nowrap">მინდა „{s.name}“</span>
                </a>
              </article>
            </div>
          ))}
        </div>

        <div data-reveal className="mx-auto mt-5 max-w-4xl lg:mt-6">
          <div className="rounded-[1.75rem] border border-line bg-card p-6 shadow-[var(--shadow)] sm:p-8">
            <h3 className="text-lg font-semibold">დამატებით, თუ დაგჭირდება</h3>
            <ul className="mt-4 divide-y divide-line border-t border-line text-[15px]">
              {extras.map((e) => (
                <li key={e.name} className="py-3.5 last:pb-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-medium">{e.name}</span>
                    <span className={`text-right font-semibold ${e.price.includes(' ') ? 'text-balance' : 'whitespace-nowrap'}`}>{e.price}</span>
                  </div>
                  {e.note ? <p className="mt-0.5 text-[13px] leading-snug text-muted">{e.note}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ინდივიდუალური */}
        <div data-reveal className="mx-auto mt-5 max-w-4xl lg:mt-6">
          <article className="spot relative overflow-hidden rounded-[1.75rem] border border-line bg-card p-6 shadow-[var(--shadow)] sm:p-8 md:flex md:items-center md:gap-10">
            <div className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />
            <div className="relative flex-1">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <Sparkles className="size-5 text-accent-text" aria-hidden="true" />
                  {custom.name}
                </h3>
                <span className="rounded-full border border-line px-3 py-1 text-[13px] font-semibold">{custom.price}</span>
              </div>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-pretty text-muted sm:text-base">{custom.text}</p>
            </div>
            <a
              href={whatsappLink(undefined, custom.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`relative mt-6 w-full shrink-0 sm:w-auto md:mt-0 ${buttonStyles.secondary}`}
            >
              <WhatsAppIcon className="size-5" />
              {custom.cta}
            </a>
          </article>
        </div>
      </Container>
    </section>
  )
}
