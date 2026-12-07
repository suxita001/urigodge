import type { Metadata, Viewport } from 'next'
import type { CSSProperties, ReactNode } from 'react'
import { IBM_Plex_Mono, Noto_Sans_Georgian } from 'next/font/google'
import { ArrowDown, ArrowRight, Bus, Check, Clock, Compass, MapPin, Phone, Plus, Users } from 'lucide-react'
import { delay } from '@/components/ui'
import { WhatsAppIcon } from '@/components/icons'
import { DemoRuntime } from '@/components/demo/DemoRuntime'
import { CallBar, DemoBar } from '@/components/demo/kit'
import { MobileMenu } from '@/components/demo/MobileMenu'
import { Photo } from '@/components/demo/Photo'
import type { PhotoKey } from '@/components/demo/photos'

// Condensed, heavy and in capitals (Mtavruli): the poster voice of this demo.
const display = Noto_Sans_Georgian({ subsets: ['georgian', 'latin'], axes: ['wdth'], variable: '--f-tour', display: 'swap' })
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--f-mono', display: 'swap', preload: false })

const title = 'ქარავანი — ტურები საქართველოში | დემო საიტი'
const description = 'ყაზბეგი, სვანეთი, კახეთი და ბათუმი — მცირე ჯგუფებით და ადგილობრივი გიდებით. ტურისტული კომპანიის დემო საიტი urigod-ისგან.'

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true },
  alternates: { canonical: '/demo/tour' },
  openGraph: {
    type: 'website',
    locale: 'ka_GE',
    url: '/demo/tour',
    title,
    description,
    images: [{ url: '/og/tour.jpg', width: 1200, height: 630, alt: 'ქარავანი — ტურები საქართველოში' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/tour.jpg'] },
}

export const viewport: Viewport = { themeColor: '#0a0d0b' }

const big = 'font-[family-name:var(--f-tour)] font-black uppercase [font-stretch:68%] leading-[0.92] tracking-[0.005em]'
const monoCls = 'font-[family-name:var(--f-mono)] uppercase tracking-[0.14em]'
// The mono face is Latin only, so Georgian labels get the display face, small and spaced out.
const labelCls = 'font-[family-name:var(--f-tour)] font-bold uppercase [font-stretch:85%] tracking-[0.1em] text-[13px]'

const nav = [
  { href: '#tours', label: 'ტურები' },
  { href: '#details', label: 'დეტალები' },
  { href: '#gallery', label: 'გალერეა' },
  { href: '#book', label: 'ჯავშანი' },
]

type Level = 1 | 2 | 3
const levelName: Record<Level, string> = { 1: 'მარტივი', 2: 'საშუალო', 3: 'რთული' }

const tours: {
  id: string
  photo: PhotoKey
  alt: string
  name: string
  sub: string
  coords: string
  days: string
  level: Level
  price: string
  route: string[]
  includes: string[]
  start: string
}[] = [
  {
    id: 'kazbegi',
    photo: 'tour/kazbegi',
    alt: 'გერგეტის სამება მწვანე ბორცვზე, ღრუბლებში',
    name: 'ყაზბეგი',
    sub: 'გერგეტის სამება და ჯვრის უღელტეხილი',
    coords: '42.66° N · 44.64° E',
    days: '1 დღე',
    level: 1,
    price: '120',
    route: [
      'ჟინვალის წყალსაცავი და ანანურის ციხე-სიმაგრე',
      'ჯვრის უღელტეხილი და მეგობრობის თაღი',
      'გერგეტის სამება — ფეხით ან ჯიპით',
      'ქართული სადილი სტეფანწმინდაში',
    ],
    includes: ['ტრანსფერი თბილისიდან', 'ადგილობრივი გიდი', 'სადილი'],
    start: 'გასვლა 08:00, თბილისიდან',
  },
  {
    id: 'svaneti',
    photo: 'tour/svaneti',
    alt: 'სვანური კოშკი თოვლიანი მთების ფონზე',
    name: 'სვანეთი',
    sub: 'მესტია, უშგული და ჩალაადის მყინვარი',
    coords: '43.05° N · 42.73° E',
    days: '3 დღე',
    level: 2,
    price: '690',
    route: [
      'I დღე — გზა მესტიისკენ, ენგურის ხეობა',
      'II დღე — უშგული და კოშკების სოფელი',
      'III დღე — ლაშქრობა ჩალაადის მყინვარამდე',
      'სვანური ვახშამი და კუბდარი',
    ],
    includes: ['ტრანსპორტი', '2 ღამე სასტუმროში', 'საუზმე და ვახშამი', 'მთის გიდი'],
    start: 'გასვლა პარასკევს, 07:00',
  },
  {
    id: 'kakheti',
    photo: 'tour/kakheti',
    alt: 'ქვევრები ძველი მარნის ეზოში',
    name: 'კახეთი',
    sub: 'ღვინის ტური: სიღნაღი და ოჯახური მარნები',
    coords: '41.92° N · 45.47° E',
    days: '1 დღე',
    level: 1,
    price: '150',
    route: [
      'ბოდბის მონასტერი',
      'სიღნაღი — გალავანი და ალაზნის ველის ხედი',
      'ქვევრის ღვინის დეგუსტაცია ოჯახურ მარანში',
      'კახური სუფრა და მწვადი',
    ],
    includes: ['ტრანსფერი', 'დეგუსტაცია', 'სადილი', 'გიდი'],
    start: 'გასვლა 09:00, თბილისიდან',
  },
  {
    id: 'batumi',
    photo: 'tour/batumi',
    alt: 'ღამის ბათუმი, განათებული სანაპირო და ეშმაკის ბორბალი',
    name: 'ბათუმი',
    sub: 'ზღვა, ბოტანიკური ბაღი და აჭარის მთები',
    coords: '41.64° N · 41.64° E',
    days: '2 დღე',
    level: 1,
    price: '420',
    route: [
      'ბოტანიკური ბაღი და მწვანე კონცხი',
      'ძველი ბულვარი და ღამის ბათუმი',
      'მახუნცეთის ჩანჩქერი და თამარის თაღოვანი ხიდი',
      'აჭარული ხაჭაპური ზღვის პირას',
    ],
    includes: ['ტრანსპორტი', '1 ღამე სასტუმროში', 'საუზმე', 'გიდი'],
    start: 'გასვლა შაბათს, 07:30',
  },
]

const gallery: { src: PhotoKey; alt: string; caption: string; className: string; sizes: string }[] = [
  { src: 'tour/g1', alt: 'მოგზაური მწვანე ხეობას და თოვლიან მწვერვალებს გაჰყურებს', caption: 'ხედი, რომლისთვისაც ღირს', className: 'col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto', sizes: '(min-width: 1024px) 50vw, 100vw' },
  { src: 'tour/g2', alt: 'ცხენები მთის სოფელთან', caption: 'ცხენით ლაშქრობა', className: 'aspect-square', sizes: '(min-width: 1024px) 25vw, 50vw' },
  { src: 'tour/g3', alt: 'ვარდისფერი მზის ჩასვლა ვენახზე', caption: 'კახური მზის ჩასვლა', className: 'aspect-square', sizes: '(min-width: 1024px) 25vw, 50vw' },
  { src: 'tour/g4', alt: 'სოფელი სვანური კოშკებით, ტყიან ფერდობზე', caption: 'კოშკების სოფელი', className: 'aspect-square', sizes: '(min-width: 1024px) 25vw, 50vw' },
  { src: 'tour/g5', alt: 'მდინარე მთის სოფელში', caption: 'მდინარის ხეობა', className: 'aspect-square', sizes: '(min-width: 1024px) 25vw, 50vw' },
  { src: 'tour/g6', alt: 'მოგზაური კლდის კიდეზე, ნისლში', caption: 'ნისლში', className: 'aspect-square lg:col-span-2 lg:aspect-auto', sizes: '50vw' },
  { src: 'tour/g7', alt: 'გერგეტის სამება თოვლში', caption: 'გერგეტი ზამთარში', className: 'aspect-square lg:col-span-2 lg:aspect-auto', sizes: '50vw' },
]

function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 34 24" className="h-6 w-8 text-[#e8b04b]" aria-hidden="true">
        <path d="M1 22 12 5l6 9 4-5 11 13Z" fill="currentColor" />
        <path d="m12 5 3.2 4.9-2 1.6L11 9.4Z" fill="#0a0d0b" opacity=".35" />
      </svg>
      <span className={`${big} text-[1.75rem] leading-none`}>ქარავანი</span>
    </span>
  )
}

function Difficulty({ level }: { level: Level }) {
  return (
    <span className="flex items-center gap-2">
      <span className="flex gap-1" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span key={n} className={`h-3 w-1.5 rounded-full ${n <= level ? 'bg-[#e8b04b]' : 'bg-white/25'}`} />
        ))}
      </span>
      {levelName[level]}
    </span>
  )
}

function Label({ children }: { children: ReactNode }) {
  return (
    <p className={`${labelCls} flex items-center gap-3 text-[#e8b04b]`}>
      <span className="h-px w-8 bg-[#e8b04b]/70" aria-hidden="true" />
      {children}
    </p>
  )
}

export default function TourDemo() {
  return (
    <div className={`demo-root demo-tour ${display.variable} ${mono.variable} min-h-dvh bg-[#0a0d0b] pb-[76px] font-sans text-[#f1efe8] md:pb-0`}>
      <DemoBar />

      <header className="tour-header sticky top-0 z-40 -mb-16 lg:-mb-20">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 lg:h-20 lg:px-10">
          <a href="#top">
            <Logo />
          </a>
          <nav className="hidden items-center gap-9 text-[14.5px] font-medium md:flex" aria-label="მთავარი მენიუ">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="text-white/75 transition hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#book"
            className="hidden h-11 items-center gap-2 rounded-full bg-[#e8b04b] px-6 text-[14.5px] font-semibold text-[#0a0d0b] transition hover:bg-[#f2c265] md:inline-flex"
          >
            ტურის დაჯავშნა
          </a>
          <MobileMenu
            links={nav}
            top={<Logo />}
            buttonClassName="bg-black/30 text-white ring-1 ring-white/25 backdrop-blur"
            panelClassName="bg-[#0a0d0b] text-[#f1efe8]"
            linkClassName={`${big} block py-2.5 text-[3.4rem]`}
            footer={
              <div>
                <p className={`${monoCls} text-[11px] text-white/50`}>small-group tours · georgia</p>
                <a
                  href="#book"
                  className="mt-4 flex h-14 w-full items-center justify-center rounded-full bg-[#e8b04b] text-[15.5px] font-semibold text-[#0a0d0b]"
                >
                  ტურის დაჯავშნა
                </a>
              </div>
            }
          />
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden lg:min-h-[100svh]">
          <Photo
            src="tour/hero"
            mobile="tour/hero-m"
            priority
            alt="გერგეტის სამება მწვანე მთებსა და თოვლიან მწვერვალებს შორის"
            sizes="100vw"
            className="kenburns absolute inset-0 -z-10 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#0a0d0b_2%,rgb(10_13_11/0.55)_45%,rgb(10_13_11/0.15)_75%,rgb(10_13_11/0.5))]" aria-hidden="true" />
          <div className="mx-auto w-full max-w-7xl px-5 pt-32 pb-10 lg:px-10 lg:pb-16">
            <p className={`${monoCls} fade-up text-[11.5px] text-white/70`} style={delay(150)}>
              small-group tours · georgia
            </p>
            <h1 className={`${big} mt-4 text-[clamp(2.6rem,13.6vw,9.5rem)]`}>
              <span className="line-up">
                <span style={delay(200)}>აღმოაჩინე</span>
              </span>
              <span className="line-up">
                <span style={delay(320)} className="text-[#e8b04b]">
                  საქართველო
                </span>
              </span>
              <span className="line-up">
                <span style={delay(440)}>ახლოდან</span>
              </span>
            </h1>
            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <p className="fade-up max-w-xl text-[16.5px] leading-relaxed text-pretty text-white/80 sm:text-lg" style={delay(650)}>
                მცირე ჯგუფები, ადგილობრივი გიდები და მარშრუტები, სადაც ტურისტული ავტობუსი ვერ მიდის — ყაზბეგიდან ბათუმამდე.
              </p>
              <div className="fade-up flex flex-col gap-3 sm:flex-row" style={delay(780)}>
                <a
                  href="#tours"
                  className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#e8b04b] px-8 text-[15.5px] font-semibold text-[#0a0d0b] transition hover:bg-[#f2c265]"
                >
                  ტურების ნახვა
                  <ArrowDown className="size-[18px] transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                </a>
                <a
                  href="#book"
                  className="inline-flex h-14 items-center justify-center rounded-full px-8 text-[15.5px] font-semibold ring-1 ring-white/35 backdrop-blur-sm transition hover:bg-white/10"
                >
                  ადგილის დაჯავშნა
                </a>
              </div>
            </div>
            <div className={`${monoCls} fade-up mt-12 flex items-center justify-between gap-4 border-t border-white/15 pt-5 text-[10.5px] text-white/55`} style={delay(900)}>
              <span>42.66° N · 44.64° E — gergeti</span>
              <span className="relative hidden h-10 w-px overflow-hidden bg-white/15 sm:block" aria-hidden="true">
                <span className="tour-scroll-line absolute inset-x-0 top-0 h-1/2 bg-[#e8b04b]" />
              </span>
              <span className="hidden sm:inline">scroll</span>
            </div>
          </div>
        </section>

        {/* ---------- How we travel ---------- */}
        <section className="border-b border-white/10 bg-[#0f1a14]">
          <ul className="mx-auto grid max-w-7xl gap-px bg-white/10 sm:grid-cols-3 lg:px-10">
            {[
              [Users, 'მცირე ჯგუფი', 'მაქსიმუმ 12 მოგზაური — ყველას ესმის გიდის'],
              [Compass, 'ადგილობრივი გიდი', 'ადამიანი, რომელიც ამ მთებში გაიზარდა'],
              [Bus, 'ტრანსფერი თბილისიდან', 'სასტუმროსთან აგიყვანთ და დაგაბრუნებთ'],
            ].map(([Icon, t, d], i) => {
              const I = Icon as typeof Users
              return (
                <li key={t as string} data-reveal style={delay(i * 120)} className="flex items-start gap-4 bg-[#0f1a14] px-5 py-7 sm:px-8 lg:py-10">
                  <I className="mt-0.5 size-6 shrink-0 text-[#e8b04b]" aria-hidden="true" />
                  <div>
                    <h2 className="text-[16.5px] font-semibold">{t as string}</h2>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-white/60">{d as string}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        {/* ---------- Tours ---------- */}
        <section id="tours" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <div data-reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <Label>04 მარშრუტი</Label>
                <h2 className={`${big} mt-4 text-[3.3rem] sm:text-[5rem]`}>აირჩიე გზა</h2>
              </div>
              <p className="max-w-md text-[16px] leading-relaxed text-white/65">ფასი ერთ ადამიანზეა. ყველა ტურში შედის ტრანსპორტი და გიდი — დეტალები ქვემოთ.</p>
            </div>
          </div>
          <ul className="no-scrollbar mx-auto mt-12 flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-10">
            {tours.map((t, i) => (
              <li key={t.id} className="w-[80%] shrink-0 snap-center sm:w-[46%] lg:w-auto">
                <a href={`#${t.id}`} className="group relative block aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-[#0f1a14]">
                  <div data-reveal style={delay(i * 120)} className="clip absolute inset-0">
                    <Photo src={t.photo} alt={t.alt} sizes="(min-width: 1024px) 22vw, 80vw" className="size-full object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.06]" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d0b] via-[#0a0d0b]/35 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                    <span className={`${monoCls} text-[11px] text-white/80`}>0{i + 1}</span>
                    <span className="rounded-full bg-black/35 px-3 py-1.5 text-[13px] font-semibold backdrop-blur">{t.days}</span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className={`${monoCls} text-[10px] text-[#e8b04b]`}>{t.coords}</p>
                    <h3 className={`${big} mt-2 text-[2.9rem] lg:text-[clamp(2rem,2.9vw,2.9rem)]`}>{t.name}</h3>
                    <p className="mt-1.5 text-[14px] leading-snug text-white/75">{t.sub}</p>
                    <div className="mt-4 flex items-end justify-between gap-3 border-t border-white/15 pt-4 text-[13.5px]">
                      <Difficulty level={t.level} />
                      <span className="text-right">
                        <span className="text-[1.5rem] leading-none font-bold">{t.price}</span> ₾
                      </span>
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Tour details ---------- */}
        <section id="details" className="bg-[#0f1a14] py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:px-10">
            <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
              <Label>რა გელოდება</Label>
              <h2 className={`${big} mt-4 text-[3.3rem] sm:text-[5rem]`}>ტურის დეტალები</h2>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-white/65">
                მარშრუტი, რა შედის ფასში და როდის ვიწყებთ. კითხვა თუ გაქვს — მოგვწერე და გიდი თავად გიპასუხებს.
              </p>
              <button
                type="button"
                data-demo-action="whatsapp"
                className="mt-8 inline-flex h-12 items-center gap-2.5 rounded-full px-6 text-[15px] font-semibold ring-1 ring-white/25 transition hover:bg-white/10"
              >
                <WhatsAppIcon className="size-[18px] text-[#e8b04b]" />
                კითხვა გიდთან
              </button>
            </div>
            <div data-reveal className="border-t border-white/12">
              {tours.map((t, i) => (
                <details key={t.id} id={t.id} className="demo-acc group scroll-mt-24 border-b border-white/12" open={i === 0}>
                  <summary className="flex min-h-20 items-center gap-4 py-5">
                    <span className={`${monoCls} w-7 shrink-0 text-[11px] text-white/45`}>0{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className={`${big} block text-[2.1rem] sm:text-[2.6rem]`}>{t.name}</span>
                      <span className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[13.5px] text-white/60">
                        <span className="flex items-center gap-1.5">
                          <Clock className="size-3.5" aria-hidden="true" />
                          {t.days}
                        </span>
                        <Difficulty level={t.level} />
                        <span className="font-semibold text-white">{t.price} ₾</span>
                      </span>
                    </span>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full ring-1 ring-white/20 transition group-open:bg-[#e8b04b] group-open:text-[#0a0d0b] group-open:ring-[#e8b04b]">
                      <Plus className="acc-icon size-5" aria-hidden="true" />
                    </span>
                  </summary>
                  <div className="grid gap-8 pb-8 pl-0 sm:grid-cols-2 sm:pl-11">
                    <div>
                      <h3 className={`${labelCls} text-[#e8b04b]`}>მარშრუტი</h3>
                      <ol className="mt-4 space-y-4 border-l border-white/15 pl-5">
                        {t.route.map((r) => (
                          <li key={r} className="relative text-[15px] leading-relaxed text-white/85">
                            <span className="absolute top-2 -left-[1.6rem] size-2 rounded-full bg-[#e8b04b] ring-4 ring-[#0f1a14]" aria-hidden="true" />
                            {r}
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <h3 className={`${labelCls} text-[#e8b04b]`}>ფასში შედის</h3>
                      <ul className="mt-4 space-y-2.5">
                        {t.includes.map((x) => (
                          <li key={x} className="flex items-center gap-2.5 text-[15px] text-white/85">
                            <Check className="size-4 shrink-0 text-[#e8b04b]" aria-hidden="true" />
                            {x}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-5 flex items-center gap-2.5 text-[14.5px] text-white/60">
                        <MapPin className="size-4 shrink-0" aria-hidden="true" />
                        {t.start}
                      </p>
                      <button
                        type="button"
                        data-demo-action="book"
                        className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#e8b04b] text-[15px] font-semibold text-[#0a0d0b] transition hover:bg-[#f2c265] sm:w-auto sm:px-7"
                      >
                        დაჯავშნე · {t.price} ₾
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Gallery ---------- */}
        <section id="gallery" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <div data-reveal>
              <Label>გალერეა</Label>
              <h2 className={`${big} mt-4 text-[3.3rem] sm:text-[5rem]`}>კადრები გზიდან</h2>
            </div>
            <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-[15rem_15rem_15rem]">
              {gallery.map((g, i) => (
                <li key={g.src} className={`group relative overflow-hidden rounded-[1rem] bg-[#0f1a14] ${g.className}`}>
                  <div data-reveal style={delay((i % 3) * 110)} className="clip absolute inset-0">
                    <Photo
                      src={g.src}
                      alt={g.alt}
                      sizes={g.sizes}
                      className="size-full object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10 text-[13px] font-medium text-white/90 sm:p-4 sm:pt-12">
                    {g.caption}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Booking CTA ---------- */}
        <section id="book" className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <Photo src="tour/cta" alt="" sizes="100vw" className="parallax size-full object-cover object-[50%_55%]" />
          </div>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#0a0d0b,rgb(10_13_11/0.3)_45%,rgb(10_13_11/0.7))]" aria-hidden="true" />
          <div className="mx-auto max-w-7xl px-5 py-28 text-center sm:py-40 lg:px-10">
            <div data-reveal>
              <p className={`${monoCls} text-[11.5px] text-[#e8b04b]`}>next departure · this weekend</p>
              <h2 className={`${big} mx-auto mt-5 max-w-4xl text-[clamp(2.3rem,10.6vw,6.5rem)]`}>შემდეგი თავგადასავალი შენია</h2>
              <p className="mx-auto mt-6 max-w-lg text-[16.5px] leading-relaxed text-white/75">
                დაჯავშნე ადგილი რამდენიმე წამში. ჯგუფი პატარაა, ამიტომ ადგილები სწრაფად ივსება.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  data-demo-action="book"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#e8b04b] px-9 text-[16px] font-semibold text-[#0a0d0b] transition hover:bg-[#f2c265]"
                >
                  ტურის დაჯავშნა
                  <ArrowRight className="size-[18px]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  data-demo-action="whatsapp"
                  className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full px-9 text-[16px] font-semibold ring-1 ring-white/35 backdrop-blur-sm transition hover:bg-white/10"
                >
                  <WhatsAppIcon className="size-5" />
                  WhatsApp
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#070908]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-[1fr_auto_auto] sm:items-center lg:px-10">
          <Logo />
          <p className="flex items-center gap-2.5 text-[14.5px] text-white/65">
            <MapPin className="size-4 shrink-0 text-[#e8b04b]" aria-hidden="true" />
            რუსთაველის გამზირი, თბილისი
          </p>
          <button type="button" data-demo-action="call" className="flex items-center gap-2.5 text-left text-[14.5px] font-semibold transition hover:text-[#e8b04b]">
            <Phone className="size-4 shrink-0 text-[#e8b04b]" aria-hidden="true" />
            +995 5XX XX XX XX
          </button>
          <p className="text-[12.5px] text-white/60 sm:col-span-3">
            © ქარავანი ·{' '}
            <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              ფოტოები: Unsplash
            </a>
          </p>
        </div>
      </footer>

      <CallBar
        className="bg-[#0a0d0b]/92 backdrop-blur"
        callClassName="text-white ring-1 ring-white/25"
        whatsappClassName="bg-[#e8b04b] text-[#0a0d0b]"
      />
      <DemoRuntime demo="ქარავანი" />
    </div>
  )
}
