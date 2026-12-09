import { ArrowRight, Check, Clapperboard, Globe, LayoutGrid } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { asset, from, packageValue, site } from '@/config/site'
import { cafePosts } from '../reels'
import { Container, delay, SectionHeading } from '../ui'

const { motion, posts, packages } = site.pricing

/** The biggest saving a monthly package gives over ordering the same things one by one, in %. */
const maxSaving = Math.round(Math.max(...packages.map((p) => (1 - p.price / packageValue(p)) * 100)))

export function Services() {
  const services: {
    icon: LucideIcon
    title: string
    text: string
    points: string[]
    price: ReactNode
    href: string
    link: string
    visual: ReactNode
  }[] = [
    {
      icon: Globe,
      title: 'საიტები',
      text: 'თანამედროვე საიტი, რომელიც ტელეფონზე კარგად გამოიყურება და კლიენტს ერთი შეხებით გაკავშირებს.',
      points: ['5 გვერდამდე, ან ჯავშნით და კატალოგით', 'WhatsApp, დარეკვა და Google Maps', 'ჰოსტინგი 1 წელი უფასოდ'],
      price: <>{from.site}₾-დან</>,
      href: '#works',
      link: 'ნახე საიტები',
      visual: <SiteVisual />,
    },
    {
      icon: Clapperboard,
      title: motion.name,
      text: 'მოკლე ანიმაციური ვიდეოები Reels-ის, Stories-ის და TikTok-ისთვის — შენი ბრენდის ფერებით.',
      points: ['ახალი პროდუქტი, აქცია ან ფასი', 'ვერტიკალური 9:16 ან კვადრატი', `${motion.revisions} რევიზია თითოეულზე`],
      price: (
        <>
          {motion.price}₾ <span className="text-base font-medium text-muted">/ ვიდეო</span>
        </>
      ),
      href: '#motion',
      link: 'ნახე ვიდეოები',
      visual: <MotionVisual />,
    },
    {
      icon: LayoutGrid,
      title: posts.name,
      text: 'Instagram-ისა და Facebook-ის პოსტები ერთიან სტილში, რომ შენი გვერდი პროფესიონალურად გამოიყურებოდეს.',
      points: [`${posts.perSet} პოსტი ერთ ნაკრებში`, 'შენი ლოგო, ფერები და ფოტოები', 'მზა ფაილები გამოსაქვეყნებლად'],
      price: (
        <>
          {posts.price}₾ <span className="text-base font-medium text-muted">/ {posts.unit}</span>
        </>
      ),
      href: '#posts',
      link: 'ნახე პოსტები',
      visual: <PostsVisual />,
    },
  ]

  return (
    <section id="services" className="border-y border-line bg-bg-2 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="სერვისები"
          title="საიტი, ვიდეო და დიზაინი ერთ ადგილას"
          lead="„ურიგოდ“ ნიშნავს რიგის გარეშე: შენი შეკვეთა რიგში არ დგება. უფასო დემოს 48 საათში ნახავ და გადაიხდი, თუ მოგეწონა."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:gap-5">
          {services.map(({ icon: Icon, title, text, points, price, href, link, visual }, i) => (
            <article
              key={title}
              data-reveal
              style={delay(i * 90)}
              className="spot group flex min-w-0 flex-col rounded-3xl border border-line bg-card p-3 shadow-[var(--shadow)] transition duration-300 hover:-translate-y-1 hover:border-accent/30"
            >
              <div aria-hidden="true" className="relative h-48 overflow-hidden rounded-2xl border border-line bg-bg">
                {visual}
              </div>
              <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
                <h3 className="flex items-center gap-2.5 text-xl font-semibold">
                  <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent-text">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  {title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{text}</p>
                <ul className="mt-5 space-y-2.5 text-[15px]">
                  {points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent-text" strokeWidth={3} aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-4">
                    <p className="text-2xl font-bold tracking-tight">{price}</p>
                    <a
                      href={href}
                      className="group/link inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-accent-text"
                    >
                      {link}
                      <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <a
          href="#pricing"
          data-reveal
          className="group mt-5 flex flex-col gap-4 rounded-3xl bg-fg p-6 text-bg transition duration-300 hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <span>
            <span className="block text-lg font-semibold sm:text-xl">ვიდეოები და პოსტები ყოველთვე?</span>
            <span className="mt-1.5 block text-[15px] text-pretty opacity-75 sm:text-base">
              თვიური პაკეტი {from.packages}₾-დან — ცალობით შეკვეთასთან შედარებით დაზოგავ {maxSaving}%-მდე.
            </span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-2 font-semibold">
            ნახე პაკეტები
            <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </a>
      </Container>
    </section>
  )
}

function SiteVisual() {
  return (
    <>
      <div className="absolute top-5 right-16 bottom-0 left-5 overflow-hidden rounded-t-xl border border-b-0 border-line bg-white shadow-[var(--shadow)]">
        <div className="flex items-center gap-1 border-b border-black/5 bg-[#f3f3f4] px-2.5 py-1.5">
          <span className="size-1.5 rounded-full bg-[#ff5f57]" />
          <span className="size-1.5 rounded-full bg-[#febc2e]" />
          <span className="size-1.5 rounded-full bg-[#28c840]" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset('/works/salon-desktop-640.webp')}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-[object-position] duration-[3.5s] ease-in-out group-hover:object-bottom"
        />
      </div>
      <div className="absolute right-5 -bottom-6 w-[23%] max-w-24 overflow-hidden rounded-[14px] border-[3px] border-[#111] bg-white shadow-xl transition-transform duration-500 group-hover:-translate-y-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset('/works/salon-phone.webp')} alt="" loading="lazy" decoding="async" className="aspect-[9/17] w-full object-cover object-top" />
      </div>
    </>
  )
}

/** A tiny video editor: a preview that animates and a playhead running over the tracks. */
function MotionVisual() {
  const tracks = [
    { label: 'ტექსტი', clips: [[30, 52, 'bg-accent'], [60, 30, 'bg-accent/60']] },
    { label: 'ფიგურა', clips: [[8, 70, 'bg-[#14b8a6]']] },
    { label: 'ფოტო', clips: [[0, 46, 'bg-fg/25'], [48, 52, 'bg-fg/15']] },
  ] as const

  return (
    <div className="flex h-full gap-3 p-4">
      <div className="relative h-full shrink-0 overflow-hidden rounded-xl bg-[#0c2733] [aspect-ratio:9/16] [container-type:inline-size]">
        <span className="tl-bounce absolute top-[22%] left-[27%] size-[46cqw] rounded-full bg-[#5eead4]" />
        <span className="tl-slide absolute inset-x-[12cqw] bottom-[26cqw] h-[9cqw] rounded-full bg-white" />
        <span className="tl-slide absolute bottom-[12cqw] left-[12cqw] h-[9cqw] w-[50cqw] rounded-full bg-white/50 [animation-delay:0.15s]" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col rounded-xl border border-line bg-card p-3">
        <div className="flex items-center justify-between font-mono text-[11px] text-muted">
          <span>00:00</span>
          <span className="rounded bg-fg/8 px-1.5 py-0.5">Reels 9:16</span>
        </div>
        <div className="relative mt-2.5 flex-1 space-y-1.5">
          {tracks.map((t) => (
            <div key={t.label} className="relative h-5 rounded-md bg-fg/5">
              {t.clips.map(([left, width, color]) => (
                <span key={left} className={`absolute inset-y-[3px] rounded-[4px] ${color}`} style={{ left: `${left}%`, width: `${width}%` }} />
              ))}
            </div>
          ))}
          <div className="relative h-5 rounded-md bg-[repeating-linear-gradient(90deg,var(--line)_0_2px,transparent_2px_5px)]" />
          <div className="tl-playhead pointer-events-none absolute -inset-y-1 left-0 w-full">
            <span className="absolute inset-y-0 left-0 w-0.5 bg-accent" />
            <span className="absolute -top-1 -left-[5px] size-3 rotate-45 rounded-[2px] bg-accent" />
          </div>
        </div>
      </div>
    </div>
  )
}

function PostsVisual() {
  const place = [
    '-translate-x-[66%] -rotate-[8deg] group-hover:-translate-x-[82%] group-hover:-rotate-[11deg]',
    'z-10 -translate-y-1 group-hover:-translate-y-3',
    'translate-x-[66%] rotate-[8deg] group-hover:translate-x-[82%] group-hover:rotate-[11deg]',
  ]
  return (
    <div className="flex h-full items-center justify-center">
      {cafePosts.map(({ id, Post }, i) => (
        <div
          key={id}
          className={`absolute w-[30%] max-w-[7.5rem] overflow-hidden rounded-lg shadow-[0_12px_30px_-12px_rgb(0_0_0/0.45)] ring-1 ring-black/10 transition-transform duration-500 ${place[i]}`}
        >
          <Post sizes="120px" />
        </div>
      ))}
    </div>
  )
}
