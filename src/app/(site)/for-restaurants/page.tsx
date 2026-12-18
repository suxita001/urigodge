import type { Metadata } from 'next'
import { BadgePercent, CalendarCheck, ChartNoAxesColumn, Image as ImageIcon, LayoutList, ShieldCheck } from 'lucide-react'
import { Breadcrumbs } from '@/components/Section'
import { PartnerForm } from '@/components/PartnerForm'

export const metadata: Metadata = {
  title: 'რესტორნის დამატება',
  description: 'დაამატე შენი რესტორანი, კაფე ან ბარი Urigod.ge-ზე: მენიუ ფოტოებით და ფასებით, შეთავაზებები და მაგიდის ონლაინ ჯავშანი.',
  alternates: { canonical: '/for-restaurants' },
}

const benefits = [
  { Icon: LayoutList, t: 'მენიუ ფასებით', d: 'კატეგორიები, კერძები, აღწერა და ფასი — სტუმარი წინასწარ ხედავს, რას შეუკვეთავს.' },
  { Icon: ImageIcon, t: 'ფოტოები', d: 'დარბაზის, ტერასის და კერძების ფოტოები გალერეაში და მენიუში.' },
  { Icon: CalendarCheck, t: 'ონლაინ ჯავშანი', d: 'მოთხოვნები მართვის პანელში მოდის — ადასტურებ ან უარყოფ ერთი დაჭერით.' },
  { Icon: BadgePercent, t: 'შეთავაზებები', d: 'ფასდაკლებები და ბიზნეს-ლანჩი შეთავაზებების გვერდზე და მთავარზე.' },
  { Icon: ShieldCheck, t: 'შენი მართვა', d: 'მენიუს, ფოტოებს და საათებს თავად ცვლი — ცვლილება საიტზე წუთებში ჩანს.' },
  { Icon: ChartNoAxesColumn, t: 'ძიებაში ჩანს', d: 'სამზარეულოს, რაიონის, ფასის და კერძების ძიებით სტუმრები პირდაპირ გპოულობენ.' },
]

const steps = [
  { t: 'გამოგვიგზავნე მოთხოვნა', d: 'შეავსე ფორმა — WhatsApp-ით ან ელფოსტით მოგვივა.' },
  { t: 'ვამზადებთ გვერდს', d: 'ვტვირთავთ მენიუს, ფოტოებს და სამუშაო საათებს შენი მასალით.' },
  { t: 'გაძლევთ წვდომას', d: 'შენს ელფოსტას ვაძლევთ მართვის პანელზე წვდომას შენი რესტორნისთვის.' },
  { t: 'სტუმრები გპოულობენ', d: 'გვერდი ქვეყნდება და ჯავშნები პანელში მოდის.' },
]

export default function ForRestaurantsPage() {
  return (
    <>
      <div className="container-x pt-6 sm:pt-8">
        <Breadcrumbs items={[{ href: '/', label: 'მთავარი' }, { label: 'რესტორნის დამატება' }]} />
      </div>
      <div className="container-x mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_28rem] lg:gap-16">
        <div>
          <p className="eyebrow">რესტორნებისთვის</p>
          <h1 className="mt-2 text-[2rem] leading-[1.15] font-extrabold tracking-[-0.02em] sm:text-[2.75rem]">დაამატე შენი რესტორანი Urigod-ზე</h1>
          <p className="mt-4 max-w-xl text-lg text-ink-2">სტუმრები აქ ეძებენ, სად ისადილონ: ხედავენ მენიუს, ფასებს, ფოტოებს და ჯავშნიან მაგიდას. მოგვწერე და გვერდს ერთად მოვამზადებთ.</p>
          <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
            {benefits.map(({ Icon, t, d }) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-bold">{t}</span>
                  <span className="mt-1 block text-[0.9375rem] text-muted">{d}</span>
                </span>
              </li>
            ))}
          </ul>

          <section id="how" className="mt-14 scroll-mt-24" aria-labelledby="how-h">
            <h2 id="how-h" className="text-[1.5rem] font-extrabold">
              როგორ მუშაობს
            </h2>
            <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s.t} className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
                  <span className="grid size-8 place-items-center rounded-full bg-ink text-sm font-bold text-white">{i + 1}</span>
                  <p className="mt-3 font-bold">{s.t}</p>
                  <p className="mt-1 text-[0.9375rem] text-muted">{s.d}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-card sm:p-7 lg:sticky lg:top-24" aria-labelledby="form-h">
          <h2 id="form-h" className="text-xl font-extrabold">
            მოთხოვნის გაგზავნა
          </h2>
          <p className="mt-1.5 mb-5 text-[0.9375rem] text-muted">მალე დაგიკავშირდებით.</p>
          <PartnerForm />
        </section>
      </div>
    </>
  )
}
