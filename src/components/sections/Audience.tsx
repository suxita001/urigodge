import { ArrowUpRight, Coffee, Dumbbell, Mountain, Scissors, Smile, Sparkles, Wrench } from 'lucide-react'
import { whatsappLink } from '@/config/site'
import { Container, delay, SectionHeading } from '../ui'

const audiences = [
  { icon: Sparkles, title: 'სილამაზის სალონები', text: 'სერვისები, ფასები და ონლაინ ჯავშანი.' },
  { icon: Scissors, title: 'ბარბერები', text: 'ნამუშევრების გალერეა და სწრაფი ჩაწერა.' },
  { icon: Coffee, title: 'კაფეები', text: 'მენიუ, საათები და მისამართი რუკაზე.' },
  { icon: Smile, title: 'სტომატოლოგია', text: 'მომსახურება, ექიმები და ვიზიტზე ჩაწერა.' },
  { icon: Dumbbell, title: 'ფიტნესი', text: 'განრიგი, ტრენერები და აბონემენტები.' },
  { icon: Wrench, title: 'ხელოსნები', text: 'სერვისები, ფოტოები და ერთი შეხებით დარეკვა.' },
  { icon: Mountain, title: 'ტურიზმი', text: 'ტურები, ფასები და ადგილის დაჯავშნა.' },
]

export function Audience() {
  return (
    <section id="for" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="ვისთვის"
          title="პატარა ბიზნესებისთვის"
          lead="კლიენტები ბიზნესს Google-ში ეძებენ. საიტი გაჩენს იქ, სადაც გეძებენ, და ერთ გვერდზე აჩვენებს, რატომ უნდა აგირჩიონ. განსაკუთრებით კარგად ერგება:"
        />

        <ul className="mt-12 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {audiences.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              data-reveal
              style={delay((i % 4) * 70)}
              className="spot group rounded-3xl border border-line bg-card p-4 shadow-[var(--shadow)] transition duration-300 hover:-translate-y-1 hover:border-accent/30 min-[360px]:p-3.5 sm:p-6"
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-accent-soft text-accent-text transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[14.5px] leading-snug font-semibold min-[360px]:max-[399px]:text-[13.5px] sm:text-lg">{title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted sm:text-sm">{text}</p>
            </li>
          ))}

          <li data-reveal style={delay(210)}>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between rounded-3xl bg-fg p-4 text-bg transition duration-300 hover:-translate-y-1 sm:p-6"
            >
              <span className="text-[15px] leading-snug font-semibold sm:text-lg">შენი ბიზნესი სიაში არ არის?</span>
              <span className="mt-6 flex items-center justify-between gap-2 text-[13px] opacity-80 sm:text-sm">
                მოგვწერე, ერთად მოვიფიქრებთ
                <ArrowUpRight
                  className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </li>
        </ul>
      </Container>
    </section>
  )
}
