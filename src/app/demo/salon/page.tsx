import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Cormorant_Garamond, Noto_Serif_Georgian } from 'next/font/google'
import { CalendarDays, Car, ChevronDown, CreditCard, MapPin, Phone, Star } from 'lucide-react'
import { InstagramIcon, WhatsAppIcon } from '@/components/icons'
import { delay } from '@/components/ui'
import { DemoRuntime } from '@/components/demo/DemoRuntime'
import { CallBar, DEMO_PHONE, DemoBar, RealMap } from '@/components/demo/kit'
import { MobileMenu } from '@/components/demo/MobileMenu'
import { OpenNow } from '@/components/demo/OpenNow'
import { Photo } from '@/components/demo/Photo'
import type { PhotoKey } from '@/components/demo/photos'
import './salon.css'

const serif = Noto_Serif_Georgian({
  subsets: ['georgian', 'latin'],
  variable: '--f-serif',
  display: 'swap',
})
const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--f-display',
  display: 'swap',
  preload: false,
})

const title = 'Luna — სილამაზის სტუდია ვაკეში | დემო საიტი'
const description = 'თმა, ფრჩხილები, მაკიაჟი და კოსმეტოლოგია ჭავჭავაძის გამზირზე. სილამაზის სალონის დემო საიტი urigod-ისგან.'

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
    images: [
      {
        url: '/og/salon.jpg',
        width: 1200,
        height: 630,
        alt: 'Luna — სილამაზის სტუდია',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/salon.jpg'],
  },
}

export const viewport: Viewport = { themeColor: '#fbf6f1' }

const ADDRESS = 'ჭავჭავაძის გამზირი 37'
const INSTAGRAM = '@luna.vake'

/** Same hours everywhere on the page: the table, the hero line and the live "open now" status. */
const openHours = [
  { days: [1, 2, 3, 4, 5], open: '10:00', close: '20:00' },
  { days: [6], open: '10:00', close: '18:00' },
  { days: [0], open: '11:00', close: '16:00' },
]
const hours = [
  ['ორშაბათი – პარასკევი', '10:00 – 20:00'],
  ['შაბათი', '10:00 – 18:00'],
  ['კვირა', '11:00 – 16:00'],
]
const hoursShort = 'ორშ–პარ 10–20 · შაბ 10–18 · კვ 11–16'

const nav = [
  { href: '#services', label: 'ფასები' },
  { href: '#team', label: 'ოსტატები' },
  { href: '#works', label: 'ნამუშევრები' },
  { href: '#reviews', label: 'შეფასებები' },
  { href: '#contact', label: 'მისამართი' },
]

type Service = {
  id: string
  title: string
  masters: string
  note: string
  items: [string, string, string][]
}

const services: Service[] = [
  {
    id: 'hair',
    title: 'თმა',
    masters: 'ანა, მარიამი',
    note: 'შეღებვის ფასში შედის საღებავი, დაბანა და ბრაშინგი.',
    items: [
      ['ქალის შეჭრა', '1 სთ', '45₾-დან'],
      ['ბრაშინგი', '40 წთ', '35₾-დან'],
      ['ვარცხნილობა', '1 სთ', '80₾-დან'],
      ['ძირების შეღებვა', '1 სთ 30 წთ', '90₾-დან'],
      ['სრული შეღებვა', '2 სთ', '120₾-დან'],
      ['ბალაიაჟი', '4–5 სთ', '250₾-დან'],
      ['კერატინით აღდგენა', '3 სთ', '180₾-დან'],
    ],
  },
  {
    id: 'nails',
    title: 'ფრჩხილები',
    masters: 'ნინო, სოფო',
    note: 'ძველი გელ-ლაქის მოხსნა ფასში შედის.',
    items: [
      ['მანიკური', '45 წთ', '30₾'],
      ['მანიკური გელ-ლაქით', '1 სთ 15 წთ', '50₾'],
      ['გამაგრება და გელ-ლაქი', '1 სთ 45 წთ', '65₾'],
      ['დაგრძელება', '2 სთ 30 წთ', '90₾-დან'],
      ['პედიკური გელ-ლაქით', '1 სთ 30 წთ', '70₾'],
      ['დიზაინი', 'ერთ ფრჩხილზე', '3₾-დან'],
    ],
  },
  {
    id: 'makeup',
    title: 'მაკიაჟი და წარბები',
    masters: 'თამარ',
    note: 'საქორწილო მაკიაჟის სინჯს 2–3 კვირით ადრე ვაკეთებთ.',
    items: [
      ['დღის მაკიაჟი', '50 წთ', '70₾'],
      ['საღამოს მაკიაჟი', '1 სთ 15 წთ', '100₾'],
      ['საქორწილო მაკიაჟი', 'სინჯით, 2 ვიზიტი', '200₾-დან'],
      ['წარბების კორექცია', '20 წთ', '20₾'],
      ['კორექცია და შეღებვა', '40 წთ', '35₾'],
      ['წამწამების ლამინირება', '1 სთ', '70₾'],
    ],
  },
  {
    id: 'skin',
    title: 'კოსმეტოლოგია',
    masters: 'თამარ',
    note: 'მაისიდან სექტემბრამდე ქიმიურ პილინგს არ ვაკეთებთ — მზის გამო.',
    items: [
      ['კონსულტაცია', '15 წთ', 'უფასო'],
      ['სახის ღრმა წმენდა', '1 სთ 30 წთ', '90₾'],
      ['ჰიდრაფეიშელი', '1 სთ', '150₾'],
      ['ქიმიური პილინგი', '45 წთ', '80₾-დან'],
      ['სახის მასაჟი', '40 წთ', '60₾'],
    ],
  },
]

const team: {
  name: string
  first: string
  role: string
  years: string
  text: string
  photo: PhotoKey
}[] = [
  {
    name: 'ანა გელაშვილი',
    first: 'ანასთან',
    role: 'თმის სტილისტი',
    years: '12 წლის გამოცდილება',
    text: 'შეღებვა, ბალაიაჟი, მოკლე შეჭრები. Luna თამართან ერთად 2016-ში გახსნა.',
    photo: 'salon/team1',
  },
  {
    name: 'ნინო ქავთარაძე',
    first: 'ნინოსთან',
    role: 'მანიკიურის ოსტატი',
    years: '8 წლის გამოცდილება',
    text: 'გელ-ლაქი და გამაგრება, ნატურალური ფერები, მინიმალისტური დიზაინი.',
    photo: 'salon/team2',
  },
  {
    name: 'თამარ ლომიძე',
    first: 'თამართან',
    role: 'კოსმეტოლოგი, ვიზაჟისტი',
    years: '10 წლის გამოცდილება',
    text: 'სახის წმენდა და პილინგები, საქორწილო და საღამოს მაკიაჟი.',
    photo: 'salon/team3',
  },
]

const works: { src: PhotoKey; alt: string; caption: string; pos?: string }[] = [
  {
    src: 'salon/g3',
    alt: 'გრძელი, ტალღოვანი ქერა თმა ბალაიაჟით',
    caption: 'ბალაიაჟი · ანა',
  },
  {
    src: 'salon/g2',
    alt: 'ნაზი ვარდისფერი მანიკური',
    caption: 'გელ-ლაქი · ნინო',
  },
  {
    src: 'salon/g6',
    alt: 'ვიზაჟისტი პატარძალს მაკიაჟს უკეთებს',
    caption: 'საქორწილო მაკიაჟი · თამარ',
    pos: '60% 30%',
  },
  {
    src: 'salon/curl',
    alt: 'თმის დახვევა უთოთი',
    caption: 'დახვევა · მარიამი',
  },
  {
    src: 'salon/g7',
    alt: 'ნატურალური ფერის მანიკური',
    caption: 'გამაგრება, ნატურალური ფერი · სოფო',
    pos: '38% 50%',
  },
  {
    src: 'salon/g5',
    alt: 'სტილისტი კლიენტს თმას აშრობს',
    caption: 'შეჭრა და ბრაშინგი · ანა',
    pos: '74% 50%',
  },
  {
    src: 'salon/svc-skin',
    alt: 'სახის მოვლის პროცედურა როლერით',
    caption: 'სახის მოვლა · თამარ',
  },
  {
    src: 'salon/g8',
    alt: 'სალონის ინტერიერი თაღოვანი სარკეებით',
    caption: 'სალონი, გახსნამდე ცოტა ხნით ადრე',
  },
]

const reviews: {
  name: string
  when: string
  stars: number
  text: string
  color: string
}[] = [
  {
    name: 'მარიამ კ.',
    when: '2 კვირის წინ',
    stars: 5,
    text: 'ანასთან ბალაიაჟი გავიკეთე. 4 საათზე მეტი ვისხედით, მაგრამ ზუსტად ის ფერი გამოვიდა, რაც ფოტოზე ვაჩვენე. ყავაც გემრიელი აქვთ :)',
    color: '#c9a27e',
  },
  {
    name: 'ეკა ბ.',
    when: 'ერთი თვის წინ',
    stars: 4,
    text: 'ნინოსთან წელიწადზე მეტია დავდივარ, გელ-ლაქი სამ კვირას მიძლებს. ერთი მინუსი — შაბათზე კვირით ადრე უნდა ჩაეწერო, თორემ ადგილს ვეღარ იპოვი.',
    color: '#9fae9a',
  },
  {
    name: 'ნათია ჯ.',
    when: '3 თვის წინ',
    stars: 5,
    text: 'საქორწილო მაკიაჟი თამარმა გამიკეთა. სინჯზე ყველაფერი დეტალურად გავიარეთ და დილიდან გვიან ღამემდე გაძლო. მადლობა გოგოებს!',
    color: '#b88a92',
  },
]

const goodToKnow = [
  'მოდი 5 წუთით ადრე — ოსტატი დროზე დაიწყებს და შემდეგ კლიენტსაც არ დააცდის.',
  'თუ ვერ მოდიხარ, გაგვაფრთხილე 3 საათით ადრე მაინც, ზარით ან WhatsApp-ით, და სხვა დღეზე გადავიტანთ.',
  'სასურველი ფერის ან შეჭრის ფოტო ტელეფონით წამოიღე — ბევრად გაგვიადვილებს საქმეს.',
  'საჩუქრის ვაუჩერი ადგილზე იყიდება, ნებისმიერ თანხაზე.',
]

const serifCls = 'font-[family-name:var(--f-serif)]'
const displayCls = 'font-[family-name:var(--f-display)]'
const wrap = 'mx-auto max-w-6xl px-5 lg:px-8'

function Wordmark() {
  return (
    <span className="flex flex-col leading-none">
      <span className={`${displayCls} text-[1.85rem] font-medium text-[#3a2c28] italic`}>Luna</span>
      <span className="mt-0.5 text-[10.5px] tracking-[0.06em] text-[#7d5f30]">სილამაზის სტუდია</span>
    </span>
  )
}

function Stars({ n, className = '' }: { n: number; className?: string }) {
  return (
    <span className={`inline-flex gap-[2px] text-[#c08a2e] ${className}`} role="img" aria-label={`${n} ვარსკვლავი 5-დან`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={`size-3.5 ${i < n ? '' : 'opacity-25'}`} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ))}
    </span>
  )
}

function SectionHead({ id, title, children }: { id?: string; title: string; children?: ReactNode }) {
  return (
    <div data-reveal className="max-w-2xl">
      <h2 id={id} className={`${serifCls} text-[2rem] leading-[1.2] font-light text-balance sm:text-[2.6rem]`}>
        {title}
      </h2>
      {children ? <div className="mt-4 text-[15.5px] leading-relaxed text-pretty text-[#6f5f59] sm:text-[16.5px]">{children}</div> : null}
    </div>
  )
}

function Field({ label, htmlFor, hint, children }: { label: string; htmlFor: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[13.5px] font-medium text-[#3a2c28]">
        {label}
        {hint ? <span className="font-normal text-[#74655f]"> · {hint}</span> : null}
      </label>
      {children}
    </div>
  )
}

function Select({ id, name, options }: { id: string; name: string; options: string[] }) {
  return (
    <div className="relative">
      <select id={id} name={name} className="luna-field" defaultValue={options[0]}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[#7d5f30]" aria-hidden="true" />
    </div>
  )
}

export default function SalonDemo() {
  return (
    <div
      className={`demo-root demo-salon ${serif.variable} ${display.variable} min-h-dvh bg-[#fbf6f1] pb-[76px] font-sans text-[#3a2c28] md:pb-0`}
    >
      <DemoBar />

      <header className="salon-header sticky top-0 z-40 bg-[#fbf6f1]/85 backdrop-blur-sm">
        <div className={`${wrap} flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]`}>
          <a href="#top" aria-label="Luna — მთავარი">
            <Wordmark />
          </a>
          <nav className="hidden items-center gap-7 text-[14.5px] md:flex" aria-label="მთავარი მენიუ">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="py-2 text-[#3a2c28]/75 transition-colors hover:text-[#3a2c28]">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-5">
            <button
              type="button"
              data-demo-action="call"
              className="hidden items-center gap-2 text-[14px] text-[#3a2c28]/80 transition-colors hover:text-[#3a2c28] lg:flex"
            >
              <Phone className="size-4 text-[#a07a42]" aria-hidden="true" />
              {DEMO_PHONE}
            </button>
            <a
              href="#booking"
              className="hidden h-10 items-center rounded-full bg-[#3a2c28] px-5 text-[14px] font-medium text-[#fbf6f1] transition-colors hover:bg-[#2c211e] md:inline-flex"
            >
              ჯავშანი
            </a>
            <MobileMenu
              links={nav}
              top={<Wordmark />}
              buttonClassName="text-[#3a2c28] border border-[#3a2c28]/15"
              panelClassName={`${serif.variable} ${display.variable} bg-[#fbf6f1] font-sans text-[#3a2c28]`}
              linkClassName={`${serifCls} block border-b border-[#3a2c28]/10 py-4 text-[1.6rem] font-light`}
              footer={
                <div>
                  <a
                    href="#booking"
                    className="flex h-13 w-full items-center justify-center rounded-full bg-[#3a2c28] text-[15px] font-medium text-[#fbf6f1]"
                  >
                    ონლაინ ჯავშანი
                  </a>
                  <p className="mt-4 text-center text-[13px] leading-relaxed text-[#6f5f59]">
                    {ADDRESS}, ვაკე
                    <br />
                    {hoursShort}
                  </p>
                </div>
              }
            />
          </div>
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="pt-8 pb-14 sm:pt-12 lg:pt-14 lg:pb-20">
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1fr_0.92fr] lg:gap-16`}>
            <div>
              <p className="salon-hero-in flex items-center gap-2 text-[13.5px] text-[#7d5f30]" style={delay(80)}>
                <MapPin className="size-4" aria-hidden="true" />
                ვაკე, {ADDRESS}
              </p>
              <h1
                className={`${serifCls} salon-hero-in mt-4 text-[2.4rem] leading-[1.15] font-light tracking-[-0.01em] text-balance sm:text-[3.4rem] lg:text-[3.9rem] lg:leading-[1.1]`}
                style={delay(160)}
              >
                სილამაზის სტუდია ვაკეში
              </h1>
              <p
                className="salon-hero-in mt-5 max-w-[30rem] text-[16px] leading-relaxed text-pretty text-[#6f5f59] sm:text-[17px]"
                style={delay(260)}
              >
                თმა, ფრჩხილები, მაკიაჟი და კანის მოვლა. 2016 წლიდან ვმუშაობთ ჭავჭავაძეზე, ვაკის პარკთან — პატარა, მშვიდი სალონი პირველ
                სართულზე.
              </p>

              <div className="salon-hero-in mt-6 text-[14px]" style={delay(340)}>
                <OpenNow hours={openHours} className="font-medium text-[#3a2c28]" dotOpen="#5b8a5a" dotClosed="#b5543f" />
                <p className="mt-0.5 text-[13.5px] text-[#7b6a64]">{hoursShort}</p>
              </div>

              <div className="salon-hero-in mt-7 grid grid-cols-[1.2fr_1fr] gap-2.5 sm:flex sm:gap-3" style={delay(420)}>
                <button
                  type="button"
                  data-demo-action="book"
                  className="inline-flex h-13 items-center justify-center rounded-full bg-[#3a2c28] px-4 text-[15px] font-medium whitespace-nowrap text-[#fbf6f1] transition duration-300 hover:-translate-y-0.5 hover:bg-[#2c211e] sm:px-8"
                >
                  <span className="max-[359px]:hidden">ონლაინ&nbsp;</span>
                  ჯავშანი
                </button>
                <button
                  type="button"
                  data-demo-action="whatsapp"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-[#3a2c28]/20 px-4 text-[15px] font-medium whitespace-nowrap text-[#3a2c28] transition-colors duration-300 hover:border-[#3a2c28]/45 sm:px-7"
                >
                  <WhatsAppIcon className="size-[18px] shrink-0 text-[#3f7d5c]" />
                  WhatsApp
                </button>
              </div>

              <a
                href="#reviews"
                className="salon-hero-in mt-7 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px] text-[#6f5f59] transition-colors hover:text-[#3a2c28]"
                style={delay(500)}
              >
                <Stars n={5} />
                <span>
                  <span className="font-semibold text-[#3a2c28]">4.8</span> · 137 შეფასება Google-ზე
                </span>
              </a>
            </div>

            <figure className="salon-hero-in" style={delay(200)}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#efe3da] sm:aspect-[16/11] lg:aspect-[4/5]">
                <Photo
                  src="salon/g1"
                  priority
                  alt="სტილისტი კლიენტს თმას უკეთებს სალონში, თაღოვანი განათებული სარკის წინ"
                  sizes="(min-width: 1024px) 34rem, 92vw"
                  className="luna-photo-in absolute inset-0 size-full object-cover object-[50%_42%]"
                />
              </div>
              <figcaption className="mt-3 text-[13px] leading-snug text-[#74655f]">
                სალონი ჭავჭავაძეზე: სამი სამუშაო სავარძელი და ცალკე ოთახი კოსმეტოლოგიისთვის.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ---------- Practical facts ---------- */}
        <section aria-label="მოკლედ" className="border-y border-[#3a2c28]/10">
          <ul className={`${wrap} grid grid-cols-2 lg:grid-cols-4`}>
            {[
              { icon: MapPin, t: 'ჭავჭავაძის 37', d: 'ვაკის პარკიდან 3 წუთში' },
              { icon: Car, t: 'პარკინგი', d: 'შენობის წინ, ქუჩაზე' },
              { icon: CreditCard, t: 'გადახდა', d: 'ბარათით ან ნაღდით' },
              { icon: CalendarDays, t: '2016 წლიდან', d: '10 წელია ვაკეში' },
            ].map(({ icon: Icon, t, d }, i) => (
              <li
                key={t}
                className={`flex gap-3 py-5 sm:py-6 ${i % 2 ? 'pl-4 sm:pl-6' : 'pr-3'} ${i % 2 ? 'border-l border-[#3a2c28]/10' : ''} ${
                  i > 1 ? 'border-t border-[#3a2c28]/10 lg:border-t-0' : ''
                } lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0`}
              >
                <Icon className="mt-0.5 size-[18px] shrink-0 text-[#a07a42]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[14.5px] font-medium">{t}</p>
                  <p className="mt-0.5 text-[13px] leading-snug text-[#7b6a64]">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Services & prices ---------- */}
        <section id="services" className="py-20 sm:py-28" aria-labelledby="services-title">
          <div className={wrap}>
            <SectionHead id="services-title" title="სერვისები და ფასები">
              <p>თმის ფასი სიგრძესა და სისქეზეა დამოკიდებული — ზუსტ თანხას ოსტატი დაწყებამდე გეტყვის. გვერდით მითითებული დრო საშუალოა.</p>
            </SectionHead>

            <nav aria-label="კატეგორიები" className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0">
              {services.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="shrink-0 rounded-full border border-[#3a2c28]/15 px-4 py-2 text-[14px] whitespace-nowrap transition-colors hover:border-[#3a2c28]/40 hover:bg-white"
                >
                  {s.title}
                </a>
              ))}
            </nav>

            <div className="mt-12 grid gap-x-16 gap-y-14 lg:grid-cols-2">
              {services.map((s, i) => (
                <div key={s.id} id={s.id} data-reveal style={delay((i % 2) * 120)}>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#3a2c28]/70 pb-3">
                    <h3 className={`${serifCls} text-[1.45rem] leading-tight font-normal`}>{s.title}</h3>
                    <p className="shrink-0 text-[12.5px] text-[#74655f]">{s.masters}</p>
                  </div>
                  <ul>
                    {s.items.map(([name, time, price]) => (
                      <li key={name} className="flex items-start justify-between gap-4 border-b border-[#3a2c28]/[0.08] py-3">
                        <div className="min-w-0">
                          <p className="text-[15.5px] leading-snug">{name}</p>
                          <p className="mt-0.5 text-[13px] text-[#74655f]">{time}</p>
                        </div>
                        <p className="shrink-0 pt-px text-[15.5px] font-medium whitespace-nowrap text-[#6b4f27]">{price}</p>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#7b6a64]">{s.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Team ---------- */}
        <section id="team" className="bg-[#f4ebe4] py-20 sm:py-28" aria-labelledby="team-title">
          <div className={wrap}>
            <SectionHead id="team-title" title="ოსტატები">
              <p>სამი ძირითადი ოსტატი და ორი ახალგაზრდა კოლეგა. ჯავშნისას შეგიძლია კონკრეტული ოსტატი აირჩიო.</p>
            </SectionHead>

            <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-8">
              {team.map((m, i) => (
                <article
                  key={m.name}
                  data-reveal
                  style={delay(i * 110)}
                  className="grid grid-cols-[6.5rem_1fr] items-start gap-5 sm:grid-cols-[8rem_1fr] md:block"
                >
                  <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#e9dbd1] md:aspect-[1/1]">
                    <Photo
                      src={m.photo}
                      alt={`${m.name}, ${m.role}`}
                      sizes="(min-width: 768px) 30vw, 8rem"
                      className="zoom-in size-full object-cover object-[50%_30%] [filter:grayscale(1)_sepia(.16)_contrast(1.03)]"
                    />
                  </div>
                  <div className="md:mt-5">
                    <h3 className={`${serifCls} text-[1.3rem] leading-tight font-normal md:text-[1.45rem]`}>{m.name}</h3>
                    <p className="mt-1 text-[14px] text-[#6b4f27]">
                      {m.role} · <span className="whitespace-nowrap">{m.years}</span>
                    </p>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#6f5f59]">{m.text}</p>
                    <button
                      type="button"
                      data-demo-action="book"
                      className="mt-3 text-[14px] font-medium text-[#3a2c28] underline decoration-[#b4925a]/60 underline-offset-4 transition hover:decoration-[#3a2c28]"
                    >
                      ჩაეწერე {m.first}
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <p data-reveal className="mt-10 text-[14.5px] text-[#6f5f59]">
              გუნდში ასევე არიან მარიამი — თმის სტილისტი და სოფო — მანიკიურის ოსტატი.
            </p>
          </div>
        </section>

        {/* ---------- Works ---------- */}
        <section id="works" className="py-20 sm:py-28" aria-labelledby="works-title">
          <div className={wrap}>
            <SectionHead id="works-title" title="ნამუშევრები">
              <p>
                ბოლო თვეების ნამუშევრები. მეტს ვდებთ Instagram-ზე —{' '}
                <span className="font-medium whitespace-nowrap text-[#3a2c28]">{INSTAGRAM}</span>
              </p>
            </SectionHead>
            <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-4">
              {works.map((w, i) => (
                <figure key={w.src} data-reveal style={delay((i % 4) * 90)}>
                  <div className="luna-shot aspect-[4/5] overflow-hidden rounded-xl bg-[#efe3da]">
                    <Photo
                      src={w.src}
                      alt={w.alt}
                      sizes="(min-width: 1024px) 270px, 46vw"
                      className="size-full object-cover"
                      style={w.pos ? { objectPosition: w.pos } : undefined}
                    />
                  </div>
                  <figcaption className="mt-2 text-[12.5px] leading-snug text-[#7b6a64]">{w.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Reviews ---------- */}
        <section id="reviews" className="border-t border-[#3a2c28]/10 py-20 sm:py-28" aria-labelledby="reviews-title">
          <div className={wrap}>
            <div data-reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <h2 id="reviews-title" className={`${serifCls} text-[2rem] leading-[1.2] font-light sm:text-[2.6rem]`}>
                შეფასებები
              </h2>
              <div className="flex items-center gap-4">
                <p className={`${serifCls} text-[2.6rem] leading-none font-light`}>4.8</p>
                <div>
                  <Stars n={5} />
                  <p className="mt-1 text-[13px] text-[#7b6a64]">137 შეფასება Google-ზე</p>
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
              {reviews.map((r, i) => (
                <figure
                  key={r.name}
                  data-reveal
                  style={delay(i * 110)}
                  className="flex flex-col rounded-2xl border border-[#3a2c28]/10 bg-white/60 p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="grid size-9 shrink-0 place-items-center rounded-full text-[14px] font-semibold text-white"
                      style={{ background: r.color }}
                      aria-hidden="true"
                    >
                      {r.name.charAt(0)}
                    </span>
                    <figcaption className="min-w-0">
                      <p className="text-[14.5px] font-medium">{r.name}</p>
                      <p className="flex items-center gap-2 text-[12.5px] text-[#74655f]">
                        <Stars n={r.stars} className="[&_svg]:size-3" />
                        {r.when}
                      </p>
                    </figcaption>
                  </div>
                  <blockquote className="mt-4 text-[15px] leading-relaxed text-[#4a3a35]">{r.text}</blockquote>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Booking ---------- */}
        <section id="booking" className="bg-[#f4ebe4] py-20 sm:py-28" aria-labelledby="booking-title">
          <div className={`${wrap} grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
            <div data-reveal>
              <h2 id="booking-title" className={`${serifCls} text-[2rem] leading-[1.2] font-light sm:text-[2.6rem]`}>
                ჯავშანი
              </h2>
              <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-pretty text-[#6f5f59] sm:text-[16.5px]">
                აირჩიე სერვისი და მოსახერხებელი დრო. დაგიდასტურებთ ზარით ან WhatsApp-ით — სამუშაო საათებში, ჩვეულებრივ, 30 წუთში.
              </p>
              <p className="mt-4 text-[15px] text-[#6f5f59]">
                თუ გეჩქარება, დაგვირეკე:{' '}
                <button
                  type="button"
                  data-demo-action="call"
                  className="font-medium whitespace-nowrap text-[#3a2c28] underline decoration-[#b4925a]/60 underline-offset-4 hover:decoration-[#3a2c28]"
                >
                  {DEMO_PHONE}
                </button>
              </p>

              <h3 className="mt-10 text-[15px] font-semibold">ვიზიტამდე კარგია იცოდე</h3>
              <ul className="mt-4 space-y-3.5">
                {goodToKnow.map((t) => (
                  <li key={t} className="flex gap-3 text-[14.5px] leading-relaxed text-[#5f504a]">
                    <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-[#b4925a]" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <form
              data-demo-form
              data-reveal
              style={delay(120)}
              className="rounded-[1.5rem] border border-[#3a2c28]/10 bg-[#fffdfb] p-5 shadow-[0_24px_50px_-40px_rgb(58_44_40/0.5)] sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="სერვისი" htmlFor="b-service">
                  <Select
                    id="b-service"
                    name="service"
                    options={[
                      'ქალის შეჭრა',
                      'შეღებვა ან ბალაიაჟი',
                      'ბრაშინგი, ვარცხნილობა',
                      'მანიკური, პედიკური',
                      'მაკიაჟი',
                      'წარბები, წამწამები',
                      'კოსმეტოლოგია',
                      'ჯერ არ ვიცი, მირჩიეთ',
                    ]}
                  />
                </Field>
                <Field label="ოსტატი" htmlFor="b-master">
                  <Select id="b-master" name="master" options={['არ აქვს მნიშვნელობა', 'ანა', 'მარიამი', 'ნინო', 'სოფო', 'თამარ']} />
                </Field>
                <Field label="დღე" htmlFor="b-day">
                  <Select id="b-day" name="day" options={['დღეს', 'ხვალ', 'ზეგ', 'ამ კვირაში', 'შემდეგ კვირაში']} />
                </Field>
                <Field label="დრო" htmlFor="b-time">
                  <Select id="b-time" name="time" options={['ნებისმიერ დროს', 'დილით, 10–13', 'შუადღისას, 13–17', 'საღამოს, 17–20']} />
                </Field>
                <Field label="სახელი" htmlFor="b-name">
                  <input id="b-name" name="name" type="text" autoComplete="given-name" placeholder="შენი სახელი" className="luna-field" />
                </Field>
                <Field label="ტელეფონი" htmlFor="b-phone">
                  <input
                    id="b-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="მობილურის ნომერი"
                    className="luna-field"
                  />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="კომენტარი" htmlFor="b-note" hint="არასავალდებულო">
                    <textarea
                      id="b-note"
                      name="note"
                      rows={3}
                      placeholder="მაგ.: თმა მხრებამდე მაქვს, ფერის შეცვლა მინდა"
                      className="luna-field"
                    />
                  </Field>
                </div>
              </div>
              <button
                type="submit"
                className="mt-6 flex h-13 w-full items-center justify-center rounded-full bg-[#3a2c28] text-[15px] font-medium text-[#fbf6f1] transition-colors hover:bg-[#2c211e]"
              >
                ჯავშნის მოთხოვნა
              </button>
              <p className="mt-3 text-center text-[12.5px] text-[#74655f]">ჯავშანი დადასტურდება ჩვენი პასუხის შემდეგ.</p>
            </form>
          </div>
        </section>

        {/* ---------- Address, hours, map ---------- */}
        <section id="contact" className="py-20 sm:py-28" aria-labelledby="contact-title">
          <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16`}>
            <div data-reveal>
              <h2 id="contact-title" className={`${serifCls} text-[2rem] leading-[1.2] font-light sm:text-[2.6rem]`}>
                მისამართი და საათები
              </h2>

              <p className="mt-6 text-[16.5px] font-medium">{ADDRESS}, თბილისი</p>
              <p className="mt-1 text-[14.5px] leading-relaxed text-[#6f5f59]">
                ვაკის პარკიდან 3 წუთის სავალზე, პირველი სართული. შესასვლელი ქუჩიდანაა, აფთიაქის გვერდით.
              </p>

              <div className="mt-8">
                <OpenNow hours={openHours} className="text-[14px] font-medium" dotOpen="#5b8a5a" dotClosed="#b5543f" />
                <dl className="mt-2 text-[15px]">
                  {hours.map(([d, h]) => (
                    <div key={d} className="flex items-baseline justify-between gap-4 border-b border-[#3a2c28]/10 py-3">
                      <dt className="text-[#6f5f59]">{d}</dt>
                      <dd className="font-medium whitespace-nowrap tabular-nums">{h}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  data-demo-action="call"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#3a2c28]/20 px-6 text-[15px] font-medium transition-colors hover:border-[#3a2c28]/45"
                >
                  <Phone className="size-4 text-[#a07a42]" aria-hidden="true" />
                  {DEMO_PHONE}
                </button>
                <button
                  type="button"
                  data-demo-action="whatsapp"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#3a2c28]/20 px-6 text-[15px] font-medium transition-colors hover:border-[#3a2c28]/45"
                >
                  <WhatsAppIcon className="size-[18px] text-[#3f7d5c]" />
                  WhatsApp
                </button>
              </div>
              <p className="mt-5 flex items-center gap-2 text-[14.5px] text-[#6f5f59]">
                <InstagramIcon className="size-4 text-[#a07a42]" />
                Instagram: <span className="font-medium text-[#3a2c28]">{INSTAGRAM}</span>
              </p>
            </div>

            <div data-reveal style={delay(120)}>
              <RealMap
                lat={41.7099}
                lon={44.7585}
                label="Luna"
                query={`${ADDRESS}, თბილისი`}
                className="aspect-[4/3] rounded-3xl border border-[#3a2c28]/10 bg-[#efe3da] lg:aspect-[5/4]"
                mapClassName="[filter:grayscale(.45)_sepia(.15)]"
                buttonClassName="bg-[#fbf6f1] text-[#3a2c28]"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#3a2c28]/10">
        <div className={`${wrap} flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between`}>
          <Wordmark />
          <p className="text-[13.5px] leading-relaxed text-[#6f5f59]">
            {ADDRESS}, ვაკე · {DEMO_PHONE} · {INSTAGRAM}
          </p>
          <p className="text-[12.5px] text-[#74655f]">© 2016–2026 Luna</p>
        </div>
      </footer>

      <CallBar
        className="border-t border-[#3a2c28]/10 bg-[#fbf6f1]/95"
        callClassName="border border-[#3a2c28]/25 text-[#3a2c28]"
        whatsappClassName="bg-[#3a2c28] text-[#fbf6f1]"
      />
      <DemoRuntime demo="Luna" />
    </div>
  )
}
