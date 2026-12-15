import { Check, X } from 'lucide-react'
import { site } from '@/config/site'
import { Container, delay, SectionHeading } from '../ui'

const [basic, pro] = site.pricing.sites

/** "How it usually goes" next to "how it goes with us". */
const rows = [
  { label: 'ვადა', usual: '2–4 კვირა', us: `${basic.time} (ჯავშნით — ${pro.time})` },
  { label: 'გადახდა', usual: 'ნაწილი წინასწარ', us: 'მხოლოდ მას შემდეგ, რაც საიტი მოგეწონება' },
  { label: 'ფასი', usual: 'ცნობილი ხდება შეხვედრის შემდეგ', us: `${basic.price}₾ ან ${pro.price}₾ — წინასწარ იცი` },
  { label: 'შედეგს ნახავ', usual: 'ბოლოს, როცა უკვე გადახდილია', us: 'გადახდამდე, ტელეფონზეც და კომპიუტერზეც' },
  { label: 'ჰოსტინგი', usual: 'ცალკე გადასახდელი', us: 'პირველი წელი უფასოდ' },
]

export function Compare() {
  return (
    <section id="why" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="რატომ ურიგოდ"
          title="რიგი, წინასწარი გადახდა და ლოდინი — არა"
          lead="საიტის შეკვეთა ხშირად კვირებს და წინასწარ გადახდას ნიშნავს. ჩვენთან ჯერ ნახავ, მერე იხდი."
        />

        <div data-reveal className="mt-12 overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-[var(--shadow)]">
          <div className="hidden grid-cols-[0.8fr_1fr_1.2fr] border-b border-line text-sm font-semibold md:grid">
            <span className="px-7 py-4 text-muted" />
            <span className="px-7 py-4 text-muted">ჩვეულებრივ</span>
            <span className="bg-accent-soft px-7 py-4 text-accent-text">{site.name}</span>
          </div>
          <ul className="divide-y divide-line">
            {rows.map((r, i) => (
              <li key={r.label} data-reveal style={delay(i * 80)} className="grid gap-3 p-5 sm:p-6 md:grid-cols-[0.8fr_1fr_1.2fr] md:gap-0 md:p-0">
                <span className="text-[15px] font-semibold md:px-7 md:py-5">{r.label}</span>
                <span className="flex items-start gap-2.5 text-[15px] text-muted md:px-7 md:py-5">
                  <X className="mt-0.5 size-[18px] shrink-0 text-[#d14343]" aria-hidden="true" />
                  <span>
                    <span className="sr-only">ჩვეულებრივ: </span>
                    {r.usual}
                  </span>
                </span>
                <span className="flex items-start gap-2.5 rounded-xl bg-accent-soft/70 p-3 text-[15px] font-medium md:rounded-none md:bg-accent-soft md:px-7 md:py-5">
                  <Check className="mt-0.5 size-[18px] shrink-0 text-accent-text" strokeWidth={2.75} aria-hidden="true" />
                  <span>
                    <span className="sr-only">{site.name}: </span>
                    {r.us}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
