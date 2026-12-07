import { Check } from 'lucide-react'
import { site, whatsappLink } from '@/config/site'
import { WhatsAppIcon } from '../icons'
import { buttonStyles, Container, delay, SectionHeading } from '../ui'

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

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
          {site.pricing.map((plan, i) => {
            const numeric = /^\d/.test(plan.price)
            return (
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
                      {numeric ? <span className="ml-1 text-3xl">₾</span> : null}
                    </span>
                    <span className="text-sm text-muted">{plan.period}</span>
                  </div>

                  <ul className="mt-7 flex-1 space-y-3 border-t border-line pt-7 text-[15px]">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-text">
                          <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {f}
                      </li>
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
            )
          })}
        </div>
      </Container>
    </section>
  )
}
