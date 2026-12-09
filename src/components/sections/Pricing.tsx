import { Check, Clock, Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { packageValue, site, whatsappLink } from '@/config/site'
import { WhatsAppIcon } from '../icons'
import { buttonStyles, Container, delay, SectionHeading } from '../ui'

const { sites, motion, posts, support, packages, custom, extras } = site.pricing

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

function Price({ value, period, size = 'lg' }: { value: number; period: string; size?: 'lg' | 'md' }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className={`font-bold tracking-tight ${size === 'lg' ? 'text-5xl' : 'text-4xl'}`}>
        {value}
        <span className={`ml-1 ${size === 'lg' ? 'text-3xl' : 'text-2xl'}`}>₾</span>
      </span>
      <span className="text-sm text-muted">{period}</span>
    </p>
  )
}

function Group({ title, text, className = '', children }: { title: string; text: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <div data-reveal className="mb-8 flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-4">
        <h3 className="text-2xl font-bold tracking-[-0.01em] sm:text-3xl">{title}</h3>
        <p className="text-[15px] text-muted sm:text-base">{text}</p>
      </div>
      {children}
    </div>
  )
}

const card = 'spot relative flex h-full min-w-0 flex-col rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1 sm:p-8'
const plain = 'border border-line bg-card shadow-[var(--shadow)]'

export function Pricing() {
  return (
    <section id="pricing" className="border-y border-line bg-bg-2 py-24 sm:py-32">
      <Container>
        <SectionHeading
          className="mx-auto text-center [&>p:first-child]:justify-center"
          eyebrow="ფასები"
          title="გამჭვირვალე ფასები"
          lead={`ცალობით ან თვიური პაკეტით. ${site.promise}`}
        />

        <Group className="mt-14 sm:mt-16" title="თვიური პაკეტები" text="ვიდეოები და პოსტები ყოველთვე — ცალობით შეკვეთაზე იაფად.">
          <div className="grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
            {packages.map((p, i) => {
              const value = packageValue(p)
              return (
                <div key={p.id} data-reveal style={delay(i * 110)} className={`min-w-0 ${p.featured ? 'lg:-my-4' : ''}`}>
                  <article
                    className={`${card} ${p.featured ? 'border-2 border-accent bg-card shadow-[0_30px_70px_-30px_var(--accent)]' : plain}`}
                  >
                    {p.featured ? (
                      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1.5 text-xs font-bold whitespace-nowrap text-[#111] shadow-lg">
                        ჩვენი რჩევა
                      </span>
                    ) : null}

                    <h4 className="text-lg font-semibold">{p.name}</h4>
                    <p className="mt-2 min-h-[3em] text-sm leading-relaxed text-muted">{p.description}</p>

                    <div className="mt-6">
                      <Price value={p.price} period="/თვე" />
                    </div>
                    <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                      <span className="text-muted">
                        ცალობით <s className="font-semibold decoration-2">{value}₾</s>
                      </span>
                      <span className="rounded-full bg-accent-soft px-3 py-1 text-[13px] font-semibold text-accent-text">
                        დაზოგავ {value - p.price}₾
                      </span>
                    </p>

                    <ul className="mt-7 flex-1 space-y-3 border-t border-line pt-7 text-[15px]">
                      <CheckItem>
                        <b className="font-semibold">{p.motion}</b> მოუშენ-ვიდეო
                      </CheckItem>
                      <CheckItem>
                        <b className="font-semibold">{p.posts}</b> პოსტის დიზაინი
                      </CheckItem>
                      {p.support ? <CheckItem>{support.name}</CheckItem> : null}
                      <CheckItem>შესრულება {p.time}</CheckItem>
                      <CheckItem>{motion.revisions} რევიზია თითოეულზე</CheckItem>
                    </ul>

                    <a
                      href={whatsappLink(`(პაკეტი: ${p.name})`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-8 w-full ${p.featured ? buttonStyles.primary : buttonStyles.secondary}`}
                    >
                      <WhatsAppIcon className="size-5" />
                      აირჩიე „{p.name}“
                    </a>
                  </article>
                </div>
              )
            })}
          </div>
          <p data-reveal className="mt-6 text-center text-sm text-pretty text-muted lg:mt-10">
            პაკეტი თვიურია, ხელშეკრულების გარეშე — გააუქმებ ან შეცვლი ნებისმიერ დროს.
          </p>
        </Group>

        <Group className="mt-20 sm:mt-24" title="ცალობით" text="ერთჯერადი შეკვეთა: საიტი, ვიდეო ან პოსტები.">
          <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {sites.map((s, i) => (
              <div key={s.id} data-reveal style={delay(i * 110)} className="min-w-0">
                <article className={`${card} ${plain}`}>
                  <h4 className="text-lg font-semibold">{s.name}</h4>
                  <p className="mt-2 min-h-[4.5em] text-sm leading-relaxed text-muted">{s.description}</p>
                  <div className="mt-6">
                    <Price value={s.price} period={s.period} />
                  </div>
                  <p className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-[13px] font-semibold text-accent-text">
                    <Clock className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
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
                    className={`mt-8 w-full ${buttonStyles.secondary}`}
                  >
                    <WhatsAppIcon className="size-5" />
                    აირჩიე „{s.name}“
                  </a>
                </article>
              </div>
            ))}

            <div data-reveal style={delay(220)} className="min-w-0 md:col-span-2 lg:col-span-1">
              <article className={`${card} ${plain}`}>
                <h4 className="text-lg font-semibold">ვიდეო, პოსტები, მხარდაჭერა</h4>
                <ul className="mt-5 flex-1 divide-y divide-line border-t border-line text-[15px]">
                  <PriceRow name={motion.name} note={`${motion.unit} · ${motion.revisions} რევიზია · ${motion.time}`} price={`${motion.price}₾`} />
                  <PriceRow name={posts.name} note={`${posts.unit} ერთ სტილში · ${posts.revisions} რევიზია`} price={`${posts.price}₾`} />
                  <PriceRow name={support.name} note={support.features.join(', ')} price={`${support.price}₾${support.period}`} />
                  {extras.map((e) => (
                    <PriceRow key={e.name} name={e.name} note={e.note} price={e.price} />
                  ))}
                </ul>
                <a
                  href={whatsappLink('(ვიდეო / პოსტები)')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 w-full ${buttonStyles.secondary}`}
                >
                  <WhatsAppIcon className="size-5" />
                  შეუკვეთე
                </a>
              </article>
            </div>
          </div>
        </Group>

        {/* ინდივიდუალური */}
        <div data-reveal className="mt-5 lg:mt-6">
          <article className="spot relative overflow-hidden rounded-[1.75rem] border border-line bg-card p-6 shadow-[var(--shadow)] sm:p-8 lg:flex lg:items-center lg:gap-10">
            <div className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />
            <div className="relative flex-1">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <h4 className="flex items-center gap-2 text-lg font-semibold">
                  <Sparkles className="size-5 text-accent-text" aria-hidden="true" />
                  {custom.name}
                </h4>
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
      </Container>
    </section>
  )
}

function PriceRow({ name, note, price }: { name: string; note: string; price: string }) {
  return (
    <li className="flex items-baseline justify-between gap-4 py-3.5 last:pb-0">
      <span className="min-w-0">
        <span className="font-medium">{name}</span>
        {note ? <span className="mt-0.5 block text-[13px] leading-snug text-muted">{note}</span> : null}
      </span>
      <span className="text-right font-semibold whitespace-nowrap">{price}</span>
    </li>
  )
}
