import type { Metadata, Viewport } from 'next'
import type { CSSProperties, ReactNode } from 'react'
import { Caveat, Noto_Serif_Georgian } from 'next/font/google'
import { CakeSlice, Clock, Coffee, Egg, MapPin, Phone, Wifi } from 'lucide-react'
import { delay } from '@/components/ui'
import { DemoRuntime } from '@/components/demo/DemoRuntime'
import { CallBar, DemoBar, DemoMap } from '@/components/demo/kit'
import { MobileMenu } from '@/components/demo/MobileMenu'
import { Photo } from '@/components/demo/Photo'
import type { PhotoKey } from '@/components/demo/photos'
import { Tabs } from '@/components/demo/Tabs'

const serif = Noto_Serif_Georgian({ subsets: ['georgian', 'latin'], axes: ['wdth'], variable: '--f-cafe', display: 'swap' })
const hand = Caveat({ subsets: ['latin'], weight: ['500', '700'], variable: '--f-hand', display: 'swap', preload: false })

const title = 'ბუნი — ყავა და ცომეული ძველ თბილისში | დემო საიტი'
const description = 'სპეციალითი ყავა, ახლად გამომცხვარი კრუასანები და მყუდრო კუთხე. კაფეს დემო საიტი urigod-ისგან.'

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true },
  alternates: { canonical: '/demo/cafe' },
  openGraph: {
    type: 'website',
    locale: 'ka_GE',
    url: '/demo/cafe',
    title,
    description,
    images: [{ url: '/og/cafe.jpg', width: 1200, height: 630, alt: 'ბუნი — ყავა და ცომეული' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/cafe.jpg'] },
}

export const viewport: Viewport = { themeColor: '#2a1c15' }

const heading = 'font-[family-name:var(--f-cafe)] font-extrabold [font-stretch:78%] tracking-[-0.01em]'
const handCls = 'font-[family-name:var(--f-hand)]'

const nav = [
  { href: '#menu', label: 'მენიუ' },
  { href: '#gallery', label: 'ატმოსფერო' },
  { href: '#about', label: 'ჩვენ შესახებ' },
  { href: '#visit', label: 'მისამართი' },
]

type Item = { name: string; note: string; price: string; pick?: boolean }

const menu: { id: string; label: string; icon: typeof Coffee; photo: PhotoKey; alt: string; caption: string; hint: string; items: Item[] }[] = [
  {
    id: 'coffee',
    label: 'ყავა',
    icon: Coffee,
    photo: 'cafe/menu-coffee',
    alt: 'ლატე ხის მაგიდაზე, ფინჯანზე ლატე-არტით',
    caption: 'latte art, every time',
    hint: 'ნებისმიერი ყავა — მცენარეული რძით, უფასოდ',
    items: [
      { name: 'ესპრესო', note: 'მკვრივი, შოკოლადისა და თხილის ნოტებით', price: '4' },
      { name: 'ამერიკანო', note: 'ესპრესო ცხელ წყალთან ერთად', price: '5' },
      { name: 'კაპუჩინო', note: 'ხავერდოვანი რძის ქაფით', price: '7', pick: true },
      { name: 'ფლეტ უაიტი', note: 'ორმაგი რისტრეტო, ნაკლები ქაფი', price: '8' },
      { name: 'ლატე', note: 'ვანილის ან კარამელის სიროფით +1₾', price: '8' },
      { name: 'ფილტრ-ყავა V60', note: 'სეზონური მარცვალი, ხელით მოდუღებული', price: '9' },
    ],
  },
  {
    id: 'dessert',
    label: 'დესერტები',
    icon: CakeSlice,
    photo: 'cafe/menu-dessert',
    alt: 'ფენოვანი ნამცხვარი კაკაოთი',
    caption: 'baked last night',
    hint: 'დესერტებს ყოველ დილით ვაცხობთ',
    items: [
      { name: 'ტირამისუ', note: 'მასკარპონე, ესპრესო, კაკაო', price: '11', pick: true },
      { name: 'ჩიზქეიქი ჟოლოთი', note: 'კრემისებრი, ქვიშის ცომზე', price: '12' },
      { name: 'ნუშის კრუასანი', note: 'ფრანგული კარაქის ცომი, ნუშის კრემი', price: '7' },
      { name: 'შოკოლადის ბრაუნი', note: 'ნიგვზით, ოდნავ ნესტიანი შუაგულით', price: '8' },
      { name: 'ნაპოლეონი', note: 'ბებიის რეცეპტით', price: '9' },
    ],
  },
  {
    id: 'breakfast',
    label: 'საუზმე',
    icon: Egg,
    photo: 'cafe/menu-breakfast',
    alt: 'კვერცხი ტოსტზე, ყვავილებიან თეფშზე',
    caption: 'until 1 pm',
    hint: 'საუზმე — ყოველდღე 13:00-მდე',
    items: [
      { name: 'კვერცხი ტოსტზე', note: 'ავოკადო, პომიდორი, მწვანილი', price: '16', pick: true },
      { name: 'ომლეტი', note: 'ყველით და ახალი მწვანილით', price: '14' },
      { name: 'სირნიკი', note: 'არაჟნით და სახლის მურაბით', price: '13' },
      { name: 'გრანოლა', note: 'იოგურტით, თაფლით და სეზონური ხილით', price: '12' },
      { name: 'კრუასანი ლორით და ყველით', note: 'თბილად, ღუმელიდან', price: '13' },
    ],
  },
]

const gallery: { src: PhotoKey; alt: string; caption: string; r: number }[] = [
  { src: 'cafe/g1', alt: 'ნათელი კაფე ხის სკამებით და მცენარეებით', caption: 'slow mornings', r: -3 },
  { src: 'cafe/g2', alt: 'კაპუჩინო და ჩიზქეიქი თეთრ მაგიდაზე', caption: 'cheesecake o’clock', r: 2 },
  { src: 'cafe/g3', alt: 'ბარისტა ყავას ასხამს', caption: 'pour-over ritual', r: -1.5 },
  { src: 'cafe/g4', alt: 'კრუასანები და ლატე ზემოდან', caption: 'fresh batch', r: 2.5 },
  { src: 'cafe/g5', alt: 'თბილი შუქი აგურის კედელთან', caption: 'golden hour', r: -2 },
  { src: 'cafe/g6', alt: 'ფილტრ-ყავის მომზადება', caption: 'the bar', r: 1.5 },
  { src: 'cafe/g7', alt: 'ჩიზქეიქი ჟოლოთი ხელში', caption: 'sweet tooth', r: -2.5 },
]

function Doodle({ className = '', d }: { className?: string; d: string }) {
  return (
    <svg viewBox="0 0 120 60" fill="none" className={`doodle ${className}`} aria-hidden="true">
      <path d={d} pathLength={1} stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <g className="steam" stroke="#e8b27c" strokeWidth="1.8" strokeLinecap="round" fill="none">
          <path d="M12 9c-1.5-1.6 1.5-2.6 0-4.4" />
          <path d="M17 9c-1.5-1.6 1.5-2.6 0-4.4" style={{ animationDelay: '0.9s' }} />
        </g>
        <path d="M6 13h17v6a7 7 0 0 1-7 7h-3a7 7 0 0 1-7-7v-6Z" fill="currentColor" />
        <path d="M23 15h1.5a3 3 0 0 1 0 6H22" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
      <span className={`${heading} text-[1.7rem] leading-none`}>ბუნი</span>
      <span className={`${handCls} -ml-0.5 mt-1 text-[1.05rem] leading-none text-[#e8b27c]`}>coffee & bakery</span>
    </span>
  )
}

function SectionTitle({ hand: h, title, text, light = false }: { hand: string; title: string; text?: ReactNode; light?: boolean }) {
  return (
    <div data-reveal className="max-w-2xl">
      <p className={`${handCls} text-[1.55rem] leading-none ${light ? 'text-[#e8b27c]' : 'text-[#b5562f]'}`}>{h}</p>
      <h2 className={`${heading} mt-2 text-[2.9rem] leading-[0.98] sm:text-7xl`}>{title}</h2>
      {text ? (
        <p className={`mt-4 max-w-xl text-[16px] leading-relaxed text-pretty ${light ? 'text-[#f5ece0]/70' : 'text-[#6d5a4d]'}`}>{text}</p>
      ) : null}
    </div>
  )
}

function MenuPanel({ m }: { m: (typeof menu)[number] }) {
  return (
    <div className="grid items-start gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
      <figure className="polaroid relative mx-auto w-[78%] max-w-[19rem] bg-white p-3 pb-12 shadow-[0_22px_40px_-22px_rgb(42_28_21/0.55)] md:w-full" style={{ '--r': '-2.5deg' } as CSSProperties}>
        <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-4deg] bg-[#e8d6bf]/80" aria-hidden="true" />
        <div className="aspect-[4/5] overflow-hidden bg-[#e8d6bf]">
          <Photo src={m.photo} alt={m.alt} sizes="(min-width: 768px) 19rem, 70vw" className="size-full object-cover" />
        </div>
        <figcaption className={`${handCls} absolute inset-x-0 bottom-2.5 text-center text-[1.45rem] text-[#3b2a20]`}>{m.caption}</figcaption>
      </figure>
      <div>
        <p className="flex items-center gap-2 rounded-2xl bg-[#e8d6bf]/60 px-4 py-3 text-[14px] text-[#3b2a20]">
          <span aria-hidden="true">✺</span>
          {m.hint}
        </p>
        <ul className="mt-4">
          {m.items.map((it) => (
            <li key={it.name} className="border-b border-dashed border-[#3b2a20]/20 py-4">
              <div className="flex items-baseline gap-3">
                <span className="text-[17px] font-semibold">{it.name}</span>
                {it.pick ? (
                  <span className={`${handCls} -rotate-3 rounded-full bg-[#c8773a] px-2.5 text-[1.05rem] leading-6 text-[#2a1c15]`}>barista’s pick</span>
                ) : null}
                <span className="flex-1" />
                <span className={`${heading} shrink-0 text-[1.45rem] leading-none text-[#8f4a24]`}>
                  {it.price}
                  <span className="ml-0.5 text-[1rem]">₾</span>
                </span>
              </div>
              <p className="mt-1 text-[14.5px] text-[#6d5a4d]">{it.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function CafeDemo() {
  return (
    <div className={`demo-root demo-cafe ${serif.variable} ${hand.variable} min-h-dvh bg-[#f5ece0] pb-[76px] font-sans text-[#3b2a20] md:pb-0`}>
      <DemoBar />

      <header className="cafe-header sticky top-0 z-40 -mb-16 text-[#f5ece0] lg:-mb-20">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 lg:h-20 lg:px-8">
          <a href="#top">
            <Logo />
          </a>
          <nav className="hidden items-center gap-8 text-[15px] md:flex" aria-label="მთავარი მენიუ">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="text-[#f5ece0]/80 transition hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#visit"
            className="hidden h-11 items-center rounded-full bg-[#c8773a] px-6 text-[14.5px] font-semibold text-[#2a1c15] transition hover:-translate-y-0.5 hover:bg-[#d98a4c] md:inline-flex"
          >
            გვესტუმრე
          </a>
          <MobileMenu
            links={nav}
            top={<Logo className="text-[#f5ece0]" />}
            buttonClassName="bg-[#2a1c15]/40 text-[#f5ece0] ring-1 ring-[#f5ece0]/25"
            panelClassName="bg-[#2a1c15] text-[#f5ece0]"
            linkClassName={`${heading} block py-3 text-[2.9rem] leading-none`}
            footer={
              <div>
                <p className={`${handCls} text-[1.5rem] text-[#e8b27c]`}>open every day</p>
                <p className="mt-1 text-[15px] text-[#f5ece0]/70">ორშ–პარ 08:00–22:00 · შაბ–კვ 09:00–23:00</p>
                <a
                  href="#visit"
                  className="mt-5 flex h-14 w-full items-center justify-center rounded-full bg-[#c8773a] text-[15px] font-semibold text-[#2a1c15]"
                >
                  როგორ მოგვაგნოთ
                </a>
              </div>
            }
          />
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="relative isolate flex min-h-[86svh] items-end overflow-hidden bg-[#2a1c15] text-[#f5ece0] lg:min-h-[92vh]">
          <Photo
            src="cafe/hero"
            mobile="cafe/hero-m"
            priority
            alt="მყუდრო კაფე თბილი ნათურებით, ხის მაგიდებით და ფანჯრით"
            sizes="100vw"
            className="absolute inset-0 -z-10 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#2a1c15] via-[#2a1c15]/60 to-[#2a1c15]/25" aria-hidden="true" />
          <div className="mx-auto w-full max-w-6xl px-5 pt-28 pb-12 lg:px-8 lg:pb-20">
            <div className="max-w-2xl">
              <p className={`${handCls} relative inline-block text-[1.7rem] text-[#e8b27c]`}>
                good morning, tbilisi
                <Doodle className="absolute top-3 -right-24 w-20 text-[#e8b27c]" d="M4 8 C 30 4, 60 14, 76 34 M76 34 L 64 30 M76 34 L 74 21" />
              </p>
              <h1 className={`${heading} mt-3 text-[3.35rem] leading-[0.95] text-balance sm:text-[5.5rem] lg:text-[6.6rem]`}>
                ყავა, რომლითაც დილა{' '}
                <span className="relative inline-block whitespace-nowrap">
                  იწყება
                  <Doodle
                    className="absolute -bottom-2 left-0 w-full text-[#c8773a]"
                    d="M3 40 C 30 30, 70 52, 117 34"
                  />
                </span>
              </h1>
              <p className="mt-6 max-w-lg text-[16.5px] leading-relaxed text-pretty text-[#f5ece0]/80 sm:text-lg">
                სპეციალითი ყავა, ყოველ დილით გამომცხვარი კრუასანები და მშვიდი კუთხე ძველ თბილისში — წიგნით, მეგობრით ან უბრალოდ შენთვის.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#menu"
                  className="inline-flex h-14 items-center justify-center rounded-full bg-[#c8773a] px-8 text-[15.5px] font-semibold text-[#2a1c15] shadow-[0_16px_36px_-16px_#c8773a] transition duration-300 hover:-translate-y-0.5 hover:bg-[#d98a4c]"
                >
                  მენიუს ნახვა
                </a>
                <a
                  href="#visit"
                  className="inline-flex h-14 items-center justify-center rounded-full px-8 text-[15.5px] font-medium ring-1 ring-[#f5ece0]/40 transition hover:bg-[#f5ece0]/10"
                >
                  როგორ მოგვაგნოთ
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2 text-[13.5px]">
                {[
                  [Clock, 'ყოველდღე 08:00-დან'],
                  [Wifi, 'უფასო Wi-Fi'],
                  [Coffee, 'წასაღებადაც'],
                ].map(([Icon, label]) => {
                  const I = Icon as typeof Clock
                  return (
                    <li key={label as string} className="flex items-center gap-2 rounded-full bg-[#f5ece0]/10 px-3.5 py-2 ring-1 ring-[#f5ece0]/15">
                      <I className="size-4 text-[#e8b27c]" aria-hidden="true" />
                      {label as string}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- Ribbon ---------- */}
        <section aria-hidden="true" className="overflow-hidden bg-[#c8773a] py-3.5 text-[#2a1c15]">
          <div className="marquee" style={{ '--speed': '32s' } as CSSProperties}>
            {[0, 1].map((k) => (
              <div key={k} className={`${heading} flex shrink-0 items-center gap-7 pr-7 text-[1.6rem] leading-none`}>
                {['ესპრესო', 'კაპუჩინო', 'ფლეტ უაიტი', 'კრუასანი', 'ჩიზქეიქი', 'V60', 'ტირამისუ', 'სირნიკი'].map((w) => (
                  <span key={w} className="flex items-center gap-7">
                    {w}
                    <span className="text-[1rem]">✺</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Menu ---------- */}
        <section id="menu" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <SectionTitle
              hand="what’s good today"
              title="მენიუ"
              text="ფასები ლარშია. ყავას ვადუღებთ მარცვლით, რომელსაც პატარა სახელოსნოებიდან ვარჩევთ."
            />
            <div data-reveal className="mt-10">
              <Tabs
                label="მენიუს კატეგორიები"
                listClassName="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1"
                tabClassName="flex h-12 shrink-0 items-center gap-2 rounded-full px-5 text-[15px] font-semibold transition duration-300"
                activeClassName="bg-[#2a1c15] text-[#f5ece0] shadow-[0_12px_24px_-14px_#2a1c15]"
                inactiveClassName="bg-[#e8d6bf]/70 text-[#3b2a20] hover:bg-[#e8d6bf]"
                panelClassName="mt-10"
                tabs={menu.map((m) => ({
                  id: m.id,
                  label: (
                    <>
                      <m.icon className="size-[18px]" aria-hidden="true" />
                      {m.label}
                    </>
                  ),
                  content: <MenuPanel m={m} />,
                }))}
              />
            </div>
          </div>
        </section>

        {/* ---------- Gallery ---------- */}
        <section id="gallery" className="overflow-hidden bg-[#efe3d3] py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <SectionTitle hand="our little corner" title="ატმოსფერო" text="ხის მაგიდები, თბილი შუქი და ყავის სუნი — მოდი და თავად ნახე." />
          </div>
          <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pt-4 pb-10 lg:mx-auto lg:max-w-6xl lg:flex-wrap lg:justify-center lg:gap-7 lg:overflow-visible lg:px-8">
            {gallery.map((g, i) => (
              <figure
                key={g.src}
                data-reveal
                style={{ ...delay((i % 4) * 90), '--r': `${g.r}deg` } as CSSProperties}
                className="w-[66%] shrink-0 snap-center sm:w-[42%] lg:w-[23%]"
              >
                <div className="polaroid bg-white p-2.5 pb-11 shadow-[0_20px_36px_-22px_rgb(42_28_21/0.6)]">
                  <div className="aspect-[4/5] overflow-hidden bg-[#e8d6bf]">
                    <Photo src={g.src} alt={g.alt} sizes="(min-width: 1024px) 260px, 66vw" className="size-full object-cover" />
                  </div>
                  <figcaption className={`${handCls} pt-2.5 text-center text-[1.35rem] leading-none text-[#3b2a20]`}>{g.caption}</figcaption>
                </div>
              </figure>
            ))}
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
            <div data-reveal className="relative mx-auto w-[86%] max-w-md lg:w-full">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#e8d6bf]">
                <Photo src="cafe/about" alt="ბარისტა ყავას ამზადებს მზიან კაფეში" sizes="(min-width: 1024px) 28rem, 86vw" className="zoom-in size-full object-cover" />
              </div>
              <div className="absolute -right-6 -bottom-8 w-[44%] rotate-[4deg] rounded-[1.4rem] bg-white p-2 shadow-[0_24px_40px_-20px_rgb(42_28_21/0.55)]">
                <div className="aspect-square overflow-hidden rounded-[1rem]">
                  <Photo src="cafe/about2" alt="ბარისტა ღიმილით ამზადებს ყავას" sizes="12rem" className="size-full object-cover" />
                </div>
              </div>
              <p className={`${handCls} absolute -top-6 -left-2 -rotate-6 text-[1.6rem] text-[#b5562f]`}>hello there!</p>
            </div>
            <div>
              <SectionTitle hand="since the first cup" title="პატარა კაფე, დიდი სიყვარულით" />
              <div data-reveal className="mt-6 space-y-4 text-[16.5px] leading-relaxed text-pretty text-[#6d5a4d]">
                <p>
                  ბუნი სამეზობლო კაფეა ძველ თბილისში. ყავის მარცვალს პატარა სახელოსნოებიდან ვარჩევთ, ცომს ყოველ საღამოს ვზელთ, დილით კი
                  კრუასანების სუნი მთელ ქუჩას ეფინება.
                </p>
                <p>აქ შეგიძლია იმუშაო, წაიკითხო ან უბრალოდ დაისვენო — ყავას ჩვენ მივხედავთ.</p>
              </div>
              <ul data-reveal className="mt-8 grid gap-3 sm:grid-cols-3">
                {['ახლად მოხალული მარცვალი', 'ყოველდღიური ცომეული', 'მცენარეული რძე'].map((t) => (
                  <li key={t} className="rounded-2xl border border-[#3b2a20]/10 bg-[#fbf6ee] px-4 py-4 text-[14.5px] font-semibold">
                    <span className="mb-2 block text-[#c8773a]" aria-hidden="true">
                      ✺
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <p className={`${handCls} mt-8 text-[1.6rem] text-[#3b2a20]`}>— team buni ♥</p>
            </div>
          </div>
        </section>

        {/* ---------- Visit ---------- */}
        <section id="visit" className="bg-[#2a1c15] py-20 text-[#f5ece0] sm:py-28">
          <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
            <div>
              <SectionTitle hand="come say hi" title="გვესტუმრე" light />
              <dl data-reveal className="mt-8 text-[16px]">
                {[
                  ['ორშაბათი – პარასკევი', '08:00 – 22:00'],
                  ['შაბათი – კვირა', '09:00 – 23:00'],
                ].map(([d, h]) => (
                  <div key={d} className="flex items-baseline justify-between gap-4 border-b border-[#f5ece0]/15 py-4">
                    <dt className="text-[#f5ece0]/70">{d}</dt>
                    <dd className={`${heading} text-[1.5rem] leading-none whitespace-nowrap`}>{h}</dd>
                  </div>
                ))}
              </dl>
              <div data-reveal className="mt-8 grid gap-3 text-[15.5px]">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-[#e8b27c]" aria-hidden="true" />
                  სოლოლაკი, ძველი თბილისი
                </p>
                <button type="button" data-demo-action="call" className="flex items-center gap-3 text-left transition hover:text-[#e8b27c]">
                  <Phone className="size-5 shrink-0 text-[#e8b27c]" aria-hidden="true" />
                  +995 5XX XX XX XX
                </button>
              </div>
              <div data-reveal className="mt-10 hidden gap-3 md:flex">
                <button
                  type="button"
                  data-demo-action="book"
                  className="h-12 rounded-full bg-[#c8773a] px-7 text-[15px] font-semibold text-[#2a1c15] transition hover:bg-[#d98a4c] active:scale-[0.97]"
                >
                  მაგიდის დაჯავშნა
                </button>
                <button
                  type="button"
                  data-demo-action="whatsapp"
                  className="h-12 rounded-full px-7 text-[15px] font-semibold ring-1 ring-[#f5ece0]/30 transition hover:bg-[#f5ece0]/10 active:scale-[0.97]"
                >
                  WhatsApp-ით მოგვწერე
                </button>
              </div>
            </div>
            <div data-reveal style={delay(120)} className="min-h-[20rem] overflow-hidden rounded-[2rem] ring-1 ring-[#f5ece0]/10">
              <DemoMap
                className="h-full min-h-[20rem]"
                label="ბუნი"
                query="სოლოლაკი, თბილისი"
                colors={{
                  land: '#3a291f',
                  block: '#4a3528',
                  road: '#5e4636',
                  park: '#3e4630',
                  water: '#2f3a3d',
                  pin: '#c8773a',
                  pinText: '#2a1c15',
                }}
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#20150f] text-[#f5ece0]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-12 text-center md:flex-row md:justify-between md:text-left lg:px-8">
          <Logo />
          <p className={`${handCls} text-[1.5rem] text-[#e8b27c]`}>see you tomorrow ☕</p>
          <p className="text-[12.5px] text-[#f5ece0]/55">
            © ბუნი ·{' '}
            <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              ფოტოები: Unsplash
            </a>
          </p>
        </div>
      </footer>

      <CallBar
        className="bg-[#2a1c15]/95"
        callClassName="text-[#f5ece0] ring-1 ring-[#f5ece0]/30"
        whatsappClassName="bg-[#c8773a] text-[#2a1c15]"
      />
      <DemoRuntime demo="ბუნი" />
    </div>
  )
}
