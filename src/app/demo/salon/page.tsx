import type { Metadata, Viewport } from 'next'
import type { CSSProperties } from 'react'
import { Cormorant_Garamond, Noto_Serif_Georgian } from 'next/font/google'
import { Clock, MapPin, Phone } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons'
import { delay } from '@/components/ui'
import { DemoRuntime } from '@/components/demo/DemoRuntime'
import { CallBar, DemoBar, DemoMap } from '@/components/demo/kit'
import { MobileMenu } from '@/components/demo/MobileMenu'
import { Photo } from '@/components/demo/Photo'
import type { PhotoKey } from '@/components/demo/photos'

const serif = Noto_Serif_Georgian({ subsets: ['georgian', 'latin'], variable: '--f-serif', display: 'swap' })
const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--f-display',
  display: 'swap',
  preload: false,
})

const title = 'ლუნა — სილამაზის სტუდია ვაკეში | დემო საიტი'
const description =
  'თმა, ფრჩხილები, მაკიაჟი და კოსმეტოლოგია ერთ მყუდრო სივრცეში. სილამაზის სალონის დემო საიტი urigod-ისგან.'

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true },
  alternates: { canonical: '/demo/salon' },
  openGraph: {
    type: 'website',
    locale: 'ka_GE',
    url: '/demo/salon',
    title,
    description,
    images: [{ url: '/og/salon.jpg', width: 1200, height: 630, alt: 'ლუნა — სილამაზის სტუდია' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/salon.jpg'] },
}

export const viewport: Viewport = { themeColor: '#fbf6f1' }

const nav = [
  { href: '#services', label: 'სერვისები' },
  { href: '#gallery', label: 'გალერეა' },
  { href: '#team', label: 'გუნდი' },
  { href: '#contact', label: 'კონტაქტი' },
]

const services: { title: string; photo: PhotoKey; alt: string; items: [string, string][] }[] = [
  {
    title: 'თმა',
    photo: 'salon/svc-hair',
    alt: 'სტილისტი თმას ფენით და სავარცხლით აშრობს',
    items: [
      ['ქალის თმის შეჭრა', '45₾-დან'],
      ['ბრაშინგი და ვარცხნილობა', '35₾-დან'],
      ['თმის შეღებვა', '120₾-დან'],
      ['ბალაიაჟი', '250₾-დან'],
      ['კერატინით აღდგენა', '180₾-დან'],
    ],
  },
  {
    title: 'ფრჩხილები',
    photo: 'salon/svc-nails',
    alt: 'ოსტატი მანიკიურს აკეთებს',
    items: [
      ['კლასიკური მანიკური', '30₾'],
      ['მანიკური გელ-ლაქით', '50₾'],
      ['ფრჩხილის დაგრძელება', '90₾-დან'],
      ['პედიკური გელ-ლაქით', '70₾'],
    ],
  },
  {
    title: 'მაკიაჟი და წარბები',
    photo: 'salon/svc-makeup',
    alt: 'ვიზაჟისტი თვალის მაკიაჟს აკეთებს',
    items: [
      ['დღის მაკიაჟი', '70₾'],
      ['საღამოს მაკიაჟი', '100₾'],
      ['საქორწილო მაკიაჟი', '200₾-დან'],
      ['წარბების კორექცია და შეღებვა', '35₾'],
    ],
  },
  {
    title: 'კოსმეტოლოგია',
    photo: 'salon/svc-skin',
    alt: 'სახის მოვლის პროცედურა როლერით',
    items: [
      ['სახის ღრმა წმენდა', '90₾'],
      ['ჰიდრაფეიშელი', '150₾'],
      ['ქიმიური პილინგი', '80₾-დან'],
      ['სახის მასაჟი', '60₾'],
    ],
  },
]

const gallery: { src: PhotoKey; alt: string }[] = [
  { src: 'salon/g1', alt: 'სტილისტი კლიენტს თმას უვარცხნის' },
  { src: 'salon/g2', alt: 'ნაზი ვარდისფერი მანიკური' },
  { src: 'salon/g3', alt: 'გრძელი, ტალღოვანი ქერა თმა' },
  { src: 'salon/g4', alt: 'პირსახოცი, კრემი და ვარდისფერი ტიტები' },
  { src: 'salon/g5', alt: 'სტილისტი კლიენტს თმას აშრობს' },
  { src: 'salon/g6', alt: 'ვიზაჟისტი სადღესასწაულო მაკიაჟს აკეთებს' },
  { src: 'salon/g7', alt: 'ნატურალური ფერის მანიკური' },
  { src: 'salon/g8', alt: 'სალონის ინტერიერი თაღოვანი სარკეებით' },
]

const team: { name: string; role: string; skills: string; photo: PhotoKey }[] = [
  { name: 'ანა', role: 'თმის სტილისტი', skills: 'შეჭრა, შეღებვა, ბალაიაჟი', photo: 'salon/team1' },
  { name: 'ნინო', role: 'მანიკიურის ოსტატი', skills: 'გელ-ლაქი, დაგრძელება, დიზაინი', photo: 'salon/team2' },
  { name: 'თამარ', role: 'კოსმეტოლოგი და ვიზაჟისტი', skills: 'კანის მოვლა, მაკიაჟი', photo: 'salon/team3' },
]

const hours = [
  ['ორშაბათი – პარასკევი', '10:00 – 20:00'],
  ['შაბათი', '10:00 – 18:00'],
  ['კვირა', '11:00 – 16:00'],
]

const serifCls = 'font-[family-name:var(--f-serif)]'
const displayCls = 'font-[family-name:var(--f-display)]'

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span className={`${displayCls} text-[1.9rem] font-medium italic ${light ? 'text-[#fbf6f1]' : 'text-[#3a2c28]'}`}>
        Luna
      </span>
      <span className={`mt-0.5 text-[8.5px] font-medium tracking-[0.34em] ${light ? 'text-[#e9cfc5]' : 'text-[#7d5f30]'}`}>
        BEAUTY STUDIO
      </span>
    </span>
  )
}

function Heading({ kicker, title, text, center = true }: { kicker: string; title: string; text?: string; center?: boolean }) {
  return (
    <div data-reveal className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`flex items-center gap-3 text-[12px] font-medium tracking-[0.28em] text-[#7d5f30] ${center ? 'justify-center' : ''}`}>
        <span className="h-px w-8 bg-[#b4925a]/60" aria-hidden="true" />
        {kicker}
        <span className="h-px w-8 bg-[#b4925a]/60" aria-hidden="true" />
      </p>
      <h2 className={`${serifCls} mt-5 text-[2.05rem] leading-[1.2] font-light text-balance sm:text-5xl sm:leading-[1.15]`}>{title}</h2>
      {text ? <p className="mt-4 text-[15.5px] leading-relaxed text-pretty text-[#7b6a64] sm:text-[17px]">{text}</p> : null}
    </div>
  )
}

export default function SalonDemo() {
  return (
    <div
      className={`demo-root demo-salon ${serif.variable} ${display.variable} min-h-dvh bg-[#fbf6f1] pb-[76px] font-sans text-[#3a2c28] md:pb-0`}
    >
      <DemoBar />

      <header className="salon-header sticky top-0 z-40 bg-[#fbf6f1]/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 lg:h-20 lg:px-8">
          <a href="#top">
            <Wordmark />
          </a>
          <nav className="hidden items-center gap-9 text-[14.5px] md:flex" aria-label="მთავარი მენიუ">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="relative py-2 text-[#3a2c28]/80 transition hover:text-[#3a2c28] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-[#b4925a] after:transition-transform after:duration-500 hover:after:scale-x-100">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#booking"
              className="hidden h-11 items-center rounded-full border border-[#3a2c28]/80 px-6 text-[14px] font-medium transition duration-300 hover:bg-[#3a2c28] hover:text-[#fbf6f1] md:inline-flex"
            >
              დაჯავშნე
            </a>
            <MobileMenu
              links={nav.concat({ href: '#booking', label: 'ჯავშანი' })}
              top={<Wordmark />}
              buttonClassName="text-[#3a2c28] border border-[#3a2c28]/15"
              panelClassName="bg-[#fbf6f1] text-[#3a2c28]"
              linkClassName={`${serifCls} block border-b border-[#b4925a]/25 py-4 text-center text-[1.9rem] font-light`}
              footer={
                <div className="text-center">
                  <a
                    href="#booking"
                    className="flex h-14 w-full items-center justify-center rounded-full bg-[#3a2c28] text-[15px] font-medium text-[#fbf6f1]"
                  >
                    დაჯავშნე ვიზიტი
                  </a>
                  <p className="mt-4 text-[13px] text-[#7b6a64]">ორშ–შაბ 10:00–20:00 · ვაკე, თბილისი</p>
                </div>
              }
            />
          </div>
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="relative overflow-hidden pt-7 pb-20 lg:pt-12 lg:pb-28">
          <div
            className="pointer-events-none absolute -top-40 -right-40 size-[34rem] rounded-full bg-[#f3e4dd] blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
            <div className="text-center lg:text-left">
              <p className="salon-hero-in text-[12px] font-medium tracking-[0.3em] text-[#7d5f30]" style={delay(100)}>
                სილამაზის სტუდია ვაკეში
              </p>
              <h1
                className={`${serifCls} salon-hero-in mt-5 text-[2.55rem] leading-[1.14] font-light tracking-[-0.01em] text-balance sm:text-6xl lg:text-[4.3rem] lg:leading-[1.08]`}
                style={delay(200)}
              >
                სილამაზე, რომელიც <span className="text-[#a07a42]">შენ</span> გიხდება
              </h1>
              <p
                className="salon-hero-in mx-auto mt-6 max-w-md text-[16px] leading-relaxed text-pretty text-[#7b6a64] sm:text-lg lg:mx-0"
                style={delay(320)}
              >
                თმა, ფრჩხილები, მაკიაჟი და კანის მოვლა ერთ მყუდრო სივრცეში. მოდი დასასვენებლად — წახვალ გაბრწყინებული.
              </p>
              <div
                className="salon-hero-in mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
                style={delay(440)}
              >
                <a
                  href="#booking"
                  className="inline-flex h-14 w-full items-center justify-center rounded-full bg-[#3a2c28] px-9 text-[15px] font-medium text-[#fbf6f1] shadow-[0_18px_40px_-18px_#3a2c28] transition duration-300 hover:-translate-y-0.5 hover:bg-[#2c211e] sm:w-auto"
                >
                  დაჯავშნე ვიზიტი
                </a>
                <a
                  href="#services"
                  className="inline-flex h-14 items-center justify-center px-6 text-[15px] font-medium text-[#3a2c28] underline decoration-[#b4925a] decoration-1 underline-offset-[6px] transition hover:decoration-2"
                >
                  სერვისები და ფასები
                </a>
              </div>
              <ul
                className="salon-hero-in mt-10 flex flex-wrap justify-center gap-x-7 gap-y-2 text-[13.5px] text-[#7b6a64] lg:justify-start"
                style={delay(560)}
              >
                <li className="flex items-center gap-2">
                  <Clock className="size-4 text-[#b4925a]" aria-hidden="true" />
                  ორშ–შაბ, 10:00–20:00
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="size-4 text-[#b4925a]" aria-hidden="true" />
                  ვაკე, თბილისი
                </li>
              </ul>
            </div>

            <div className="relative order-first mx-auto w-[76%] max-w-[19rem] sm:max-w-[24rem] lg:order-none lg:w-full lg:max-w-none">
              <div className="salon-arch-in relative aspect-[4/5] overflow-hidden rounded-t-full bg-[#f3e4dd]">
                <Photo
                  src="salon/hero"
                  priority
                  alt="ქალი ტალღოვანი, მბზინავი თმით"
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 24rem, 76vw"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div
                className="salon-hero-in absolute -bottom-5 -left-9 size-[6.5rem] overflow-hidden rounded-full border-[5px] border-[#fbf6f1] shadow-[0_20px_40px_-20px_rgb(58_44_40/0.5)] sm:size-36 lg:-bottom-7 lg:-left-10 lg:size-40"
                style={delay(700)}
              >
                <Photo src="salon/curl" alt="თმის დახვევა" sizes="10rem" className="size-full object-cover" />
              </div>
              <div className="absolute -top-2 -right-9 grid size-[6.5rem] place-items-center sm:size-32 lg:-top-3 lg:-right-6" aria-hidden="true">
                <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 size-full">
                  <defs>
                    <path id="luna-ring" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                  </defs>
                  <text className={displayCls} fontSize="10.5" letterSpacing="2.6" fill="#7d5f30">
                    <textPath href="#luna-ring">LUNA · BEAUTY STUDIO · TBILISI ·</textPath>
                  </text>
                </svg>
                <span className="grid size-10 place-items-center rounded-full bg-[#3a2c28] text-[#e9cfc5] sm:size-11">✦</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Ribbon ---------- */}
        <section aria-hidden="true" className="overflow-hidden border-y border-[#b4925a]/25 bg-[#f3e4dd] py-4">
          <div className="marquee" style={{ '--speed': '38s' } as CSSProperties}>
            {[0, 1].map((k) => (
              <div key={k} className={`${serifCls} flex shrink-0 items-center gap-8 pr-8 text-[1.35rem] font-light text-[#3a2c28]/80`}>
                {['თმა', 'ფრჩხილები', 'მაკიაჟი', 'კოსმეტოლოგია', 'წარბები', 'ვარცხნილობა', 'კანის მოვლა'].map((w) => (
                  <span key={w} className="flex items-center gap-8">
                    {w}
                    <span className="text-[0.8rem] text-[#b4925a]">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Services ---------- */}
        <section id="services" className="py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <Heading
              kicker="სერვისები"
              title="ყველაფერი შენი სილამაზისთვის"
              text="ფასები საორიენტაციოა: საბოლოო ღირებულება თმის სიგრძესა და პროცედურის სირთულეზეა დამოკიდებული."
            />
            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:gap-6">
              {services.map((s, i) => (
                <article
                  key={s.title}
                  data-reveal
                  style={delay((i % 2) * 120)}
                  className="rounded-[2rem] border border-[#3a2c28]/[0.08] bg-white/70 p-6 shadow-[0_30px_60px_-45px_rgb(58_44_40/0.45)] sm:p-8"
                >
                  <div className="flex items-center gap-5">
                    <div className="size-[4.5rem] shrink-0 overflow-hidden rounded-full ring-1 ring-[#b4925a]/40 ring-offset-4 ring-offset-white sm:size-20">
                      <Photo src={s.photo} alt={s.alt} sizes="80px" className="zoom-in size-full object-cover" />
                    </div>
                    <div>
                      <p className={`${displayCls} text-[15px] text-[#b4925a] italic`}>0{i + 1}</p>
                      <h3 className={`${serifCls} text-[1.6rem] leading-tight font-normal`}>{s.title}</h3>
                    </div>
                  </div>
                  <ul className="mt-6 text-[15px]">
                    {s.items.map(([name, price]) => (
                      <li key={name} className="flex items-baseline gap-3 py-[11px]">
                        <span>{name}</span>
                        <span className="min-w-6 flex-1 translate-y-[-3px] border-b border-dotted border-[#b4925a]/60" aria-hidden="true" />
                        <span className={`${serifCls} shrink-0 font-medium whitespace-nowrap text-[#7d5f30]`}>{price}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Gallery ---------- */}
        <section id="gallery" className="pb-24 sm:pb-32">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <Heading kicker="გალერეა" title="ჩვენი ნამუშევრები" text="ცოტა რამ იმისგან, რასაც ყოველდღე ვაკეთებთ." />
            <div className="mt-14 columns-2 gap-3 sm:gap-4 lg:columns-3 lg:gap-5">
              {gallery.map((g, i) => (
                <figure
                  key={g.src}
                  data-reveal
                  style={delay((i % 3) * 100)}
                  className="group relative mb-3 break-inside-avoid overflow-hidden rounded-[1.4rem] bg-[#f3e4dd] sm:mb-4 lg:mb-5"
                >
                  <Photo
                    src={g.src}
                    alt={g.alt}
                    sizes="(min-width: 1024px) 360px, 46vw"
                    className="h-auto w-full transition duration-[1.2s] ease-out group-hover:scale-[1.05]"
                  />
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3a2c28]/70 to-transparent p-4 pt-10 text-[13px] text-[#fbf6f1] opacity-0 transition duration-500 group-hover:opacity-100">
                    {g.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Team ---------- */}
        <section id="team" className="bg-[#f3e4dd] py-24 sm:py-32">
          <div className="mx-auto max-w-6xl lg:px-8">
            <div className="px-5 lg:px-0">
              <Heading
                kicker="გუნდი"
                title="ხელები, რომლებსაც ენდობი"
                text="თითოეული ოსტატი საქმეს გულით აკეთებს და ახალ ტექნიკებს მუდმივად სწავლობს."
              />
            </div>
            <div className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
              {team.map((m, i) => (
                <article key={m.name} data-reveal style={delay(i * 130)} className="group w-[74%] shrink-0 snap-start sm:w-[46%] md:w-auto">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-[#e9cfc5]">
                    <Photo
                      src={m.photo}
                      alt={`${m.name} — ${m.role}`}
                      sizes="(min-width: 768px) 30vw, 74vw"
                      className="zoom-in size-full object-cover grayscale-[0.85] transition duration-700 group-hover:grayscale-0"
                    />
                  </div>
                  <h3 className={`${serifCls} mt-5 text-[1.7rem] font-light`}>{m.name}</h3>
                  <p className="mt-1 text-[14px] font-medium text-[#7d5f30]">{m.role}</p>
                  <p className="mt-1 text-[14px] text-[#7b6a64]">{m.skills}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 px-5 text-center text-[12.5px] text-[#65544e] md:hidden" aria-hidden="true">
              ← გადაფურცლე →
            </p>
          </div>
        </section>

        {/* ---------- Hours + map ---------- */}
        <section id="contact" className="py-24 sm:py-32">
          <div className="mx-auto grid max-w-6xl items-stretch gap-6 px-5 lg:grid-cols-2 lg:gap-8 lg:px-8">
            <div data-reveal className="rounded-[2rem] border border-[#3a2c28]/[0.08] bg-white/70 p-7 sm:p-10">
              <p className="text-[12px] font-medium tracking-[0.28em] text-[#7d5f30]">კონტაქტი</p>
              <h2 className={`${serifCls} mt-4 text-[2rem] leading-tight font-light sm:text-[2.6rem]`}>გელოდებით ვაკეში</h2>
              <h3 className="mt-8 flex items-center gap-2 text-[13px] font-semibold tracking-wide text-[#3a2c28]">
                <Clock className="size-4 text-[#b4925a]" aria-hidden="true" />
                სამუშაო საათები
              </h3>
              <dl className="mt-3 text-[15px]">
                {hours.map(([d, h]) => (
                  <div key={d} className="flex items-baseline justify-between gap-4 border-b border-[#3a2c28]/[0.08] py-3">
                    <dt className="text-[#7b6a64]">{d}</dt>
                    <dd className={`${serifCls} font-medium whitespace-nowrap`}>{h}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 grid gap-3 text-[15px]">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-[18px] shrink-0 text-[#b4925a]" aria-hidden="true" />
                  ჭავჭავაძის გამზირი, ვაკე, თბილისი
                </p>
                <button type="button" data-demo-action="call" className="flex items-center gap-3 text-left transition hover:text-[#7d5f30]">
                  <Phone className="size-[18px] shrink-0 text-[#b4925a]" aria-hidden="true" />
                  +995 5XX XX XX XX
                </button>
              </div>
            </div>
            <div data-reveal style={delay(120)} className="min-h-[20rem] overflow-hidden rounded-[2rem] border border-[#3a2c28]/[0.08]">
              <DemoMap
                className="h-full min-h-[20rem]"
                label="ლუნა"
                query="ვაკე, თბილისი"
                colors={{
                  land: '#f7ede7',
                  block: '#efdcd3',
                  road: '#ffffff',
                  park: '#e4e4d0',
                  water: '#eadbe0',
                  pin: '#3a2c28',
                  pinText: '#fbf6f1',
                }}
              />
            </div>
          </div>
        </section>

        {/* ---------- Booking ---------- */}
        <section id="booking" className="px-3 pb-20 sm:px-5 sm:pb-28">
          <div
            data-reveal
            className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-[#3a2c28] px-6 py-20 text-center text-[#fbf6f1] sm:px-12 sm:py-28"
          >
            <Photo
              src="salon/interior"
              alt=""
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="zoom-in absolute inset-0 size-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#3a2c28]/40 via-[#3a2c28]/70 to-[#3a2c28]" aria-hidden="true" />
            <div className="relative mx-auto max-w-2xl">
              <p className={`${displayCls} text-[1.5rem] text-[#e9cfc5] italic`}>your moment</p>
              <h2 className={`${serifCls} mt-3 text-[2.4rem] leading-[1.15] font-light text-balance sm:text-6xl`}>დაჯავშნე შენი დრო</h2>
              <p className="mx-auto mt-5 max-w-lg text-[16px] leading-relaxed text-pretty text-[#fbf6f1]/75 sm:text-lg">
                მოგვწერე, რომელი სერვისი გაინტერესებს და როდის გინდა მოსვლა — უახლოეს თავისუფალ დროს შეგითანხმებთ.
              </p>
              <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  data-demo-action="whatsapp"
                  className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#e9cfc5] px-8 text-[15px] font-semibold text-[#3a2c28] transition duration-300 hover:-translate-y-0.5 hover:bg-[#f3e4dd]"
                >
                  <WhatsAppIcon className="size-5" />
                  დაჯავშნე WhatsApp-ით
                </button>
                <button
                  type="button"
                  data-demo-action="call"
                  className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-[#fbf6f1]/35 px-8 text-[15px] font-medium transition duration-300 hover:bg-[#fbf6f1]/10"
                >
                  <Phone className="size-[18px]" aria-hidden="true" />
                  დარეკვა
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#3a2c28]/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-12 text-center md:flex-row md:justify-between md:text-left lg:px-8">
          <Wordmark />
          <p className="text-[13.5px] text-[#7b6a64]">ჭავჭავაძის გამზირი, ვაკე · ორშ–შაბ 10:00–20:00 · +995 5XX XX XX XX</p>
          <p className="text-[12.5px] text-[#7b6a64]">
            © ლუნა ·{' '}
            <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              ფოტოები: Unsplash
            </a>
          </p>
        </div>
      </footer>

      <CallBar
        className="border-t border-[#3a2c28]/10 bg-[#fbf6f1]/95"
        callClassName="border border-[#3a2c28]/25 text-[#3a2c28]"
        whatsappClassName="bg-[#3a2c28] text-[#fbf6f1]"
      />
      <DemoRuntime demo="ლუნა" />
    </div>
  )
}
