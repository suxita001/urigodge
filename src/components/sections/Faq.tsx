import { Plus } from 'lucide-react'
import { site } from '@/config/site'
import { Container, SectionHeading, WhatsAppButton } from '../ui'

export function Faq() {
  return (
    <section id="faq" className="border-t border-line bg-bg-2 py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="ხშირი კითხვები" title="კითხვები და პასუხები" lead="ვერ იპოვე პასუხი? მომწერე და მალე გიპასუხებ." />
          <div data-reveal className="mt-8">
            <WhatsAppButton>დასვი კითხვა</WhatsAppButton>
          </div>
        </div>

        <div data-reveal className="border-t border-line">
          {site.faq.map((item) => (
            <details key={item.q} name="faq" className="faq border-b border-line">
              <summary className="flex items-center justify-between gap-6 py-6 text-base font-semibold sm:text-lg">
                {item.q}
                <span className="faq-icon grid size-9 shrink-0 place-items-center rounded-full border border-line bg-card">
                  <Plus className="size-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="pr-12 pb-6 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}
