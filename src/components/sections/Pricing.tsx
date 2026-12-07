import { Check, Clock, Plus, ShieldCheck, Sparkles } from 'lucide-react'
import { site, whatsappLink } from '@/config/site'
import { WhatsAppIcon } from '../icons'
import { buttonStyles, Container, delay, SectionHeading } from '../ui'

const { plans, custom, care, extras } = site.pricing

function CheckItem({ children }: { children: string }) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-text">
        <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
      </span>
      {children}
    </li>
  )
}

export function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          className="mx-auto text-center [&>p:first-child]:justify-center"
          eyebrow="ფასები"
          title="მარტივი და გამჭვირვალე ფასები"
          lead="გადაიხდი მხოლოდ მაშინ, როცა საიტი მოგეწონება."
        />

        {/* ტარიფები */}
        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
          {plans.map((plan, i) => (
            <div key={plan.id} data-reveal style={delay(i * 110)} className={plan.popular ? 'lg:-my-4' : ''}>
              <article
                className={`spot relative flex h-full flex-col rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-1 sm:p-8 ${
                  plan.popular
                    ? 'border-2 border-accent bg-card shadow-[0_30px_70px_-30px_var(--accent)]'
                    : 'border border-line bg-card shadow-[var(--shadow)]'
                }`}
              >
                {plan.popular ? (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1.5 text-xs font-bold whitespace-nowrap text-[#111] shadow-lg">
                    ყველაზე პოპულარული
                  </span>
                ) : null}

                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p className="mt-2 min-h-[3em] text-sm leading-relaxed text-muted">{plan.description}</p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-5xl font-bold tracking-tight">
                    {plan.price}
                    <span className="ml-1 text-3xl">₾</span>
                  </span>
                  <span className="text-sm text-muted">{plan.period}</span>
                </div>

                <p className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-[13px] font-semibold text-accent-text">
                  <Clock className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                  მზადაა {plan.time}
                </p>

                <ul className="mt-7 flex-1 space-y-3 border-t border-line pt-7 text-[15px]">
                  {plan.features.map((f) => (
                    <CheckItem key={f}>{f}</CheckItem>
                  ))}
                </ul>

                <a
                  href={whatsappLink(`(პაკეტი: ${plan.name})`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 w-full ${plan.popular ? buttonStyles.primary : buttonStyles.secondary}`}
                >
                  <WhatsAppIcon className="size-5" />
                  აირჩიე „{plan.name}“
                </a>
              </article>
            </div>
          ))}
        </div>

        {/* ინდივიდუალური */}
        <div data-reveal className="mt-5 lg:mt-10">
          <article className="spot relative overflow-hidden rounded-[1.75rem] border border-line bg-card p-7 shadow-[var(--shadow)] sm:p-8 lg:flex lg:items-center lg:gap-10">
            <div
              className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-accent/15 blur-3xl"
              aria-hidden="true"
            />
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
              className={`relative mt-6 w-full shrink-0 sm:w-auto lg:mt-0 ${buttonStyles.secondary}`}
            >
              <WhatsAppIcon className="size-5" />
              {custom.cta}
            </a>
          </article>
        </div>

        {/* მოვლა და დამატებითი მომსახურება */}
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:gap-6">
          <article
            data-reveal
            className="spot min-w-0 rounded-[1.75rem] border border-line bg-card p-6 shadow-[var(--shadow)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <ShieldCheck className="size-5 text-accent-text" aria-hidden="true" />
                {care.name}
              </h3>
              <p className="flex items-baseline gap-1 whitespace-nowrap">
                <span className="text-3xl font-bold tracking-tight">
                  {care.price}
                  <span className="ml-0.5 text-xl">₾</span>
                </span>
                <span className="text-sm text-muted">{care.period}</span>
              </p>
            </div>
            <ul className="mt-6 grid gap-3 border-t border-line pt-6 text-[15px] sm:grid-cols-2">
              {care.features.map((f) => (
                <CheckItem key={f}>{f}</CheckItem>
              ))}
            </ul>
          </article>

          <article
            data-reveal
            style={delay(110)}
            className="spot min-w-0 rounded-[1.75rem] border border-line bg-card p-6 shadow-[var(--shadow)] sm:p-8"
          >
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Plus className="size-5 text-accent-text" aria-hidden="true" />
              {extras.title}
            </h3>
            <ul className="mt-6 divide-y divide-line border-t border-line text-[15px]">
              {extras.items.map((item) => (
                <li key={item.name} className="flex items-baseline justify-between gap-4 py-3.5 last:pb-0">
                  <span>
                    {item.name}
                    {item.note ? <span className="mt-0.5 block text-[13px] text-muted">{item.note}</span> : null}
                  </span>
                  <span className="text-right font-semibold whitespace-nowrap">{item.price}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  )
}
