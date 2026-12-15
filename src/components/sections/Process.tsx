import { MessageCircle, MonitorSmartphone, Rocket, SlidersHorizontal } from 'lucide-react'
import { Container, delay, SectionHeading } from '../ui'

const steps = [
  {
    icon: MessageCircle,
    title: 'მოგვწერე',
    text: 'WhatsApp-ზე მოგვწერე, რა ბიზნესი გაქვს, და გამოგვიგზავნე ლოგო, რამდენიმე ფოტო, სერვისები და ფასები. 10 წუთი გჭირდება.',
  },
  {
    icon: MonitorSmartphone,
    title: 'ვაწყობთ 48 საათში',
    text: '„საიტს“ 48 საათში, „საიტს ჯავშნით“ 72 საათში ვაწყობთ. ტექსტებს ჩვენ ვწერთ, ფოტოებს ვარჩევთ და ვამუშავებთ.',
  },
  {
    icon: SlidersHorizontal,
    title: 'ნახავ და შეასწორებ',
    text: 'გიგზავნით ბმულს: საიტს ტელეფონზეც ნახავ და კომპიუტერზეც. შენიშვნებს სწრაფად ვასწორებთ.',
  },
  {
    icon: Rocket,
    title: 'გადაიხდი, თუ მოგეწონა',
    text: 'მხოლოდ ამის შემდეგ იხდი. საიტს იმავე დღეს ვუშვებთ შენს დომეინზე და Google-საც ვაცნობთ.',
  },
]

export function Process() {
  return (
    <section id="process" className="py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="როგორ ვმუშაობთ" title="მესიჯიდან მზა საიტამდე — 48 საათი" lead="ჯერ ნახავ მზა საიტს, მერე გადაწყვეტ. წინასწარი გადახდა არ არის." />

        <div data-reveal className="relative mt-14 lg:mt-16">
          <div aria-hidden="true" className="absolute top-6 left-6 hidden h-px w-[calc(75%+1.125rem)] bg-line lg:block">
            <div className="line-fill h-full w-full bg-accent" />
          </div>
          <div aria-hidden="true" className="absolute top-6 bottom-6 left-6 w-px bg-line lg:hidden">
            <div className="line-fill-y h-full w-full bg-accent" />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} data-reveal style={delay(150 + i * 220)} className="group relative flex gap-5 lg:block">
              <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full border border-line bg-card text-accent-text shadow-[var(--shadow)] transition duration-300 group-hover:scale-110 group-hover:border-accent/40">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="lg:mt-7 lg:pr-4">
                <p className="text-xs font-semibold tracking-[0.08em] text-muted">ნაბიჯი 0{i + 1}</p>
                <h3 className="mt-1.5 text-lg leading-snug font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
