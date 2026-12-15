import type { Metadata, Viewport } from 'next'
import { Noto_Serif_Georgian } from 'next/font/google'
import { Coffee, CreditCard, Dog, Laptop, MapPin, Phone, Star, Sun, Wifi } from 'lucide-react'
import { delay } from '@/components/ui'
import { InstagramIcon, WhatsAppIcon } from '@/components/icons'
import { DemoRuntime } from '@/components/demo/DemoRuntime'
import { CallBar, DEMO_PHONE, DemoBar, RealMap } from '@/components/demo/kit'
import { MobileMenu } from '@/components/demo/MobileMenu'
import { OpenNow, type Hours } from '@/components/demo/OpenNow'
import { Photo } from '@/components/demo/Photo'
import type { PhotoKey } from '@/components/demo/photos'
import { Tabs } from '@/components/demo/Tabs'
import './cafe.css'

const serif = Noto_Serif_Georgian({ subsets: ['georgian', 'latin'], axes: ['wdth'], variable: '--f-cafe', display: 'swap' })

const title = 'ბუნი — ყავა და საცხობი სოლოლაკში | დემო საიტი'
const description =
  'ყავა, აქვე გამომცხვარი კრუასანები და საუზმე სოლოლაკში — ასათიანის ქ. 21, თბილისი. კაფეს დემო საიტი urigod-ისგან.'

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
    images: [{ url: '/og/cafe.jpg', width: 1200, height: 630, alt: 'ბუნი — ყავა და საცხობი' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/cafe.jpg'] },
}

export const viewport: Viewport = { themeColor: '#2a1c15' }

/* ---------- Business details ---------- */

const ADDRESS = 'ასათიანის ქ. 21'
const AREA = 'სოლოლაკი, თბილისი'
const INSTAGRAM = '@buni.coffee'
const MAP = { lat: 41.68966, lon: 44.80064, query: 'ლადო ასათიანის ქ. 21, თბილისი' }

const hours: Hours = [
  { days: [1, 2, 3, 4, 5], open: '08:00', close: '21:00' },
  { days: [0, 6], open: '09:00', close: '22:00' },
]
const hoursRows = [
  ['ორშაბათი – პარასკევი', '08:00 – 21:00'],
  ['შაბათი, კვირა', '09:00 – 22:00'],
]

/* ---------- Look ---------- */

const heading = 'font-[family-name:var(--f-cafe)] font-bold [font-stretch:82%] tracking-[-0.01em]'
const h2 = `${heading} text-[2.3rem] leading-[1.05] sm:text-5xl`
const muted = 'text-[#6d5a4d]'
const btn =
  'inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition duration-300 active:scale-[0.97]'
const btnAccent = `${btn} bg-[#c8773a] text-[#2a1c15] hover:bg-[#d98a4c]`

const nav = [
  { href: '#menu', label: 'მენიუ' },
  { href: '#about', label: 'ჩვენ შესახებ' },
  { href: '#cakes', label: 'ნამცხვრის შეკვეთა' },
  { href: '#visit', label: 'მისამართი' },
]

/* ---------- Menu ---------- */

type Item = { name: string; note?: string; price: string | [string, string]; tag?: string }
type Section = {
  id: string
  label: string
  photo: PhotoKey
  alt: string
  lead: string
  sizes?: [string, string]
  groups: { title?: string; items: Item[] }[]
  extras: string
}

const menu: Section[] = [
  {
    id: 'coffee',
    label: 'ყავა',
    photo: 'cafe/menu-coffee',
    alt: 'კაპუჩინო ხელში, ფინჯანზე რძის ნახატით',
    lead: 'ესპრესოში ახლა კოლუმბიაა — შოკოლადი და თხილი. ფილტრისთვის ეთიოპია გვაქვს, უფრო ხილოვანი და მსუბუქი.',
    sizes: ['250 მლ', '350 მლ'],
    groups: [
      {
        title: 'ყავა',
        items: [
          { name: 'ესპრესო', price: '4' },
          { name: 'დოპიო', note: 'ორმაგი ესპრესო', price: '5' },
          { name: 'ამერიკანო', price: ['5', '6'] },
          { name: 'კაპუჩინო', price: ['6', '7.50'] },
          { name: 'ლატე', price: ['6.50', '8'] },
          { name: 'ფლეტ უაიტი', note: 'ორმაგი შოტი, ნაკლები რძე', price: '7.50' },
          { name: 'რაფი ვანილით', note: 'ნაღებით ათქვეფილი', price: '9' },
          { name: 'ფორთოხლის რაფი', note: 'ფორთოხლის ქერქით და დარიჩინით', price: '10', tag: 'ზამთარი' },
          { name: 'ფილტრი, V60', note: 'დღის მარცვალი — ბარისტას ჰკითხეთ', price: '8' },
        ],
      },
      {
        title: 'ყავის გარდა',
        items: [
          { name: 'ცხელი შოკოლადი', price: ['7', '8.50'] },
          { name: 'მაჩა ლატე', price: ['8', '9.50'] },
          { name: 'ჩაი ჩაიდნით', note: 'შავი, მწვანე ან პიტნა-ლიმონი', price: '6' },
        ],
      },
    ],
    extras: 'შვრიის ან ნუშის რძე +1₾ · სიროფი +1₾ · დამატებითი შოტი +2₾. უკოფეინო მარცვალიც გვაქვს.',
  },
  {
    id: 'bakery',
    label: 'საცხობი',
    photo: 'cafe/g4',
    alt: 'კრუასანები და ლატე ზემოდან, მუქ მაგიდაზე',
    lead: 'ყველაფერს აქვე ვაცხობთ. კრუასანები ღუმელიდან 08:30-ზე და 12:00-ზე გამოდის. რაც საღამოს დარჩება, 19:00-დან 30%-ით იაფია.',
    groups: [
      {
        title: 'ცომეული',
        items: [
          { name: 'კარაქის კრუასანი', price: '5' },
          { name: 'ნუშის კრუასანი', price: '7' },
          { name: 'შოკოლადის ფუნთუშა', price: '6' },
          { name: 'დარიჩინის ფუნთუშა', price: '6' },
          { name: 'პენოვანი', note: 'იმერული ყველით', price: '6.50' },
          { name: 'ბანანის პური', note: 'ნაჭერი, ნიგვზით', price: '5' },
        ],
      },
      {
        title: 'ნამცხვრები',
        items: [
          { name: 'ნაპოლეონი', price: '9' },
          { name: 'თაფლის ნამცხვარი', price: '9' },
          { name: 'ბასკური ჩიზქეიქი', price: '11' },
          { name: 'ხურმის ჩიზქეიქი', price: '12', tag: 'ზამთარი' },
          { name: 'გოზინაყი', note: '100 გრამი', price: '7', tag: 'ზამთარი' },
          { name: 'ბრაუნი ნიგვზით', price: '7' },
        ],
      },
    ],
    extras: 'მთლიან ნამცხვარს შეკვეთით ვაცხობთ — ერთი დღით ადრე დაგვირეკეთ.',
  },
  {
    id: 'breakfast',
    label: 'საუზმე',
    photo: 'cafe/menu-breakfast',
    alt: 'კვერცხი ტოსტზე პომიდორით და მწვანილით, ყვავილებიან თეფშზე',
    lead: 'საუზმე სამუშაო დღეებში 12:00-მდე, შაბათ-კვირას — 13:00-მდე. პურსაც აქვე ვაცხობთ.',
    groups: [
      {
        items: [
          { name: 'კვერცხი ტოსტზე', note: 'ავოკადო, პომიდორი, მჟავე პური', price: '16' },
          { name: 'ომლეტი სულგუნით', note: 'მწვანილით და ტოსტით', price: '13' },
          { name: 'შაქშუკა', note: 'ორი კვერცხი, თბილი პური', price: '17' },
          { name: 'სირნიკი', note: 'არაჟანი და მოცხარის მურაბა', price: '14' },
          { name: 'შვრიის ფაფა', note: 'თაფლით, ვაშლით და ნიგვზით', price: '10' },
          { name: 'კრუასანი ლორით და ყველით', price: '12' },
        ],
      },
    ],
    extras: 'საუზმესთან ამერიკანო ან კაპუჩინო — 4₾.',
  },
]

const goodToKnow = [
  { icon: Wifi, title: 'Wi-Fi უფასოა', text: 'პაროლი სალაროსთან წერია.' },
  {
    icon: Laptop,
    title: 'ლეპტოპით მუშაობა',
    text: 'სამუშაო დღეებში — თამამად, როზეტები ფანჯარასთან და დიდ მაგიდასთანაა. შაბათ-კვირას გთხოვთ, ლეპტოპის გარეშე: ადგილი ცოტაა.',
  },
  { icon: Sun, title: 'გარეთ მაგიდები', text: 'მაისიდან ოქტომბრამდე ტროტუარზე ოთხ მაგიდას ვდგამთ.' },
  { icon: Coffee, title: 'წასაღებად', text: 'საკუთარი ჭიქით თუ მოხვალთ, 1 ლარს დაგაკლებთ.' },
  { icon: CreditCard, title: 'ბარათი და ნაღდი', text: 'ორივე მიიღება.' },
  { icon: Dog, title: 'ძაღლით შემოსვლა შეიძლება', text: 'წყლის ჯამი კართან გვიდგას.' },
]

const shots: { src: PhotoKey; alt: string }[] = [
  { src: 'cafe/hero-alt', alt: 'კაფეს დარბაზი ზემოდან: ხის მაგიდები, სკამები და ფანჯარა' },
  { src: 'cafe/g3', alt: 'ბარისტა კაპუჩინოს რძეს ასხამს' },
  { src: 'cafe/g2', alt: 'კაპუჩინო, ცივი ლატე და ჩიზქეიქი თეთრ მაგიდაზე' },
  { src: 'cafe/g6', alt: 'ფილტრ-ყავა V60-ში მზადდება' },
  { src: 'cafe/g7', alt: 'ჩიზქეიქი ჟოლოთი თეფშზე' },
]

const reviews = [
  {
    name: 'მარიამ ქ.',
    when: '2 კვირის წინ',
    stars: 5,
    color: '#b5562f',
    text: 'ნუშის კრუასანი აქ საუკეთესოა, რაც თბილისში მიჭამია. ცხრის ნახევარზე თუ მიხვალ, ახალი გამოსულია ღუმელიდან. ფლეტ უაიტიც ძალიან კარგი აქვთ.',
  },
  {
    name: 'ლევან ბ.',
    when: '1 თვის წინ',
    stars: 5,
    color: '#5d6b4a',
    text: 'ფანჯარასთან მაგიდა უკვე ჩემი ადგილია, დილით ლეპტოპით ვმუშაობ ხოლმე. ინტერნეტი კარგია, როზეტიც არის. შაბათ-კვირას ოღონდ ადგილს ძლივს იპოვი.',
  },
  {
    name: 'ნათია ჯ.',
    when: '3 თვის წინ',
    stars: 4,
    color: '#7a5a8c',
    text: 'ფილტრი ვთხოვე და გიომ ორი მარცვალი გამასინჯა, სანამ ავარჩიე. ძალიან გემრიელი იყო. ფასები ცოტა მაღალია და ჩიზქეიქი ჩემთვის ზედმეტად ტკბილი აღმოჩნდა, მაგრამ კიდევ მოვალ.',
  },
]

const cakes = [
  { name: 'ნაპოლეონი', size: '1 კგ · 8–10 ნაჭერი', price: '45' },
  { name: 'თაფლის ნამცხვარი', size: '1 კგ · 8–10 ნაჭერი', price: '42' },
  { name: 'ბასკური ჩიზქეიქი', size: '22 სმ · 10–12 ნაჭერი', price: '70' },
]

/* ---------- Pieces ---------- */

function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <g stroke="#e8b27c" strokeWidth="1.8" strokeLinecap="round" fill="none">
          <path d="M12 9c-1.5-1.6 1.5-2.6 0-4.4" />
          <path d="M17 9c-1.5-1.6 1.5-2.6 0-4.4" />
        </g>
        <path d="M6 13h17v6a7 7 0 0 1-7 7h-3a7 7 0 0 1-7-7v-6Z" fill="currentColor" />
        <path d="M23 15h1.5a3 3 0 0 1 0 6H22" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
      <span className={`${heading} text-[1.65rem] leading-none`}>ბუნი</span>
      <span className="mt-1 text-[11.5px] leading-none tracking-[0.06em] text-[#e8b27c]">ყავა · საცხობი</span>
    </span>
  )
}

function Stars({ n, className = '' }: { n: number; className?: string }) {
  return (
    <span className={`flex gap-0.5 ${className}`} aria-label={`${n} ვარსკვლავი 5-დან`} role="img">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={`size-3.5 ${i < n ? 'fill-[#d9962f] text-[#d9962f]' : 'fill-[#3b2a20]/15 text-transparent'}`} aria-hidden="true" />
      ))}
    </span>
  )
}

function Prices({ price }: { price: Item['price'] }) {
  if (typeof price === 'string') return <span className="shrink-0 text-right font-semibold tabular-nums">{price}</span>
  return (
    <>
      {price.map((p, i) => (
        <span key={i} className="w-11 shrink-0 text-right font-semibold tabular-nums">
          {p}
        </span>
      ))}
    </>
  )
}

function MenuPanel({ s }: { s: Section }) {
  return (
    <div className="grid gap-7 md:grid-cols-[15rem_1fr] md:gap-12 lg:grid-cols-[minmax(0,1fr)_40rem] lg:gap-16">
      <div className="flex items-start gap-4 md:sticky md:top-28 md:block md:self-start">
        <div className="size-[5.5rem] shrink-0 overflow-hidden rounded-2xl bg-[#e8d6bf] md:aspect-[4/5] md:size-auto md:w-full">
          <Photo src={s.photo} alt={s.alt} sizes="(min-width: 1024px) 24rem, (min-width: 768px) 15rem, 88px" className="size-full object-cover" />
        </div>
        <p className={`text-[14.5px] leading-relaxed text-pretty md:mt-5 ${muted}`}>{s.lead}</p>
      </div>
      <div>
        {s.groups.map((g, gi) => (
          <div key={gi} className={gi ? 'mt-9' : ''}>
            {g.title ? (
              <div className="flex items-end gap-2 border-b border-[#3b2a20]/20 pb-2">
                <h3 className="flex-1 text-[13px] font-semibold tracking-[0.06em] text-[#8f4a24]">{g.title}</h3>
                {s.sizes && gi === 0
                  ? s.sizes.map((z) => (
                      <span key={z} className={`w-11 text-right text-[11.5px] whitespace-nowrap ${muted}`}>
                        {z}
                      </span>
                    ))
                  : null}
              </div>
            ) : null}
            <ul>
              {g.items.map((it) => (
                <li key={it.name} className="border-b border-[#3b2a20]/10 py-3">
                  <div className="flex items-baseline gap-2 text-[16px]">
                    <span className="font-semibold">{it.name}</span>
                    {it.tag ? (
                      <span className="shrink-0 rounded-full bg-[#c8773a]/15 px-2 py-0.5 text-[11.5px] leading-none font-semibold text-[#8f4a24]">
                        {it.tag}
                      </span>
                    ) : null}
                    <span className="buni-leader" aria-hidden="true" />
                    <Prices price={it.price} />
                  </div>
                  {it.note ? <p className={`mt-0.5 pr-12 text-[14px] ${muted}`}>{it.note}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mt-6 rounded-2xl bg-[#e8d6bf]/55 px-4 py-3.5 text-[14px] leading-relaxed text-[#3b2a20]">{s.extras}</p>
      </div>
    </div>
  )
}

/* ---------- Page ---------- */

export default function CafeDemo() {
  return (
    <div className={`demo-root demo-cafe buni ${serif.variable} min-h-dvh bg-[#f5ece0] font-sans text-[#3b2a20]`}>
      <DemoBar />

      <header className="cafe-header sticky top-0 z-40 bg-[#2a1c15] text-[#f5ece0]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 lg:h-[4.5rem] lg:px-8">
          <a href="#top" aria-label="ბუნი — მთავარი">
            <Logo />
          </a>
          <nav className="hidden items-center gap-7 text-[14.5px] md:flex" aria-label="მთავარი მენიუ">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="text-[#f5ece0]/75 transition hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            data-demo-action="call"
            className="hidden items-center gap-2 text-[14.5px] font-semibold whitespace-nowrap text-[#e8b27c] transition hover:text-[#f5ece0] lg:inline-flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            {DEMO_PHONE}
          </button>
          <MobileMenu
            links={nav}
            top={<Logo className="text-[#f5ece0]" />}
            buttonClassName="text-[#f5ece0] ring-1 ring-[#f5ece0]/25"
            panelClassName="bg-[#2a1c15] text-[#f5ece0]"
            linkClassName={`${heading} block py-2.5 text-[2.3rem] leading-tight`}
            footer={
              <div className="text-[15px]">
                <OpenNow hours={hours} className="font-semibold" />
                <p className="mt-1 text-[#f5ece0]/65">ორშ–პარ 08:00–21:00 · შაბ–კვ 09:00–22:00</p>
                <p className="mt-1 text-[#f5ece0]/65">
                  {ADDRESS}, {AREA}
                </p>
                <a href="#visit" className={`${btnAccent} mt-5 h-14 w-full`}>
                  როგორ მოგვაგნოთ
                </a>
              </div>
            }
          />
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="bg-[#2a1c15] text-[#f5ece0]">
          <div className="mx-auto grid max-w-6xl items-center gap-9 px-5 pt-7 pb-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8 lg:pt-12 lg:pb-20">
            <div>
              <p className="buni-in flex items-center gap-1.5 text-[14px] text-[#f5ece0]/65">
                <MapPin className="size-4 text-[#e8b27c]" aria-hidden="true" />
                {ADDRESS} · სოლოლაკი
              </p>
              <h1
                className={`buni-in ${heading} mt-4 text-[2.55rem] leading-[1.04] text-balance sm:text-6xl lg:text-[4.4rem]`}
                style={delay(80)}
              >
                ბუნი — ყავა და საცხობი სოლოლაკში
              </h1>
              <p
                className="buni-in mt-5 max-w-xl text-[16px] leading-relaxed text-pretty text-[#f5ece0]/75 sm:text-[17px]"
                style={delay(160)}
              >
                პატარა სამეზობლო კაფე ძველ თბილისში. ცომეულს აქვე ვაცხობთ — პირველი კრუასანები ღუმელიდან 08:30-ზე გამოდის. დილით
                ყავას წასაღებად გაგიმზადებთ, დღისით კი დაჯექით და დარჩით, რამდენიც გინდათ.
              </p>
              <div className="buni-in mt-6 border-l-2 border-[#c8773a] pl-4 text-[14.5px]" style={delay(240)}>
                <OpenNow hours={hours} className="font-semibold" />
                <p className="text-[#f5ece0]/65">ორშ–პარ 08:00–21:00 · შაბ–კვ 09:00–22:00</p>
              </div>
              <div className="buni-in mt-7 flex gap-3" style={delay(320)}>
                <a href="#menu" className={`${btnAccent} px-7 sm:px-9`}>
                  მენიუ
                </a>
                <a href="#visit" className={`${btn} flex-1 px-4 ring-1 ring-[#f5ece0]/30 hover:bg-[#f5ece0]/10 sm:flex-none sm:px-7`}>
                  როგორ მოგვაგნოთ
                </a>
              </div>
              <a
                href="#reviews"
                className="buni-in mt-6 inline-flex items-center gap-1.5 text-[14px] text-[#f5ece0]/65 transition hover:text-[#f5ece0]"
                style={delay(400)}
              >
                <Star className="size-4 fill-[#e8b27c] text-[#e8b27c]" aria-hidden="true" />
                <span className="font-semibold text-[#f5ece0]">4.7</span> · 312 შეფასება Google-ზე
              </a>
            </div>
            <div className="buni-in relative" style={delay(200)}>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#3b2a20] lg:aspect-[4/5] lg:max-h-[36rem] lg:rounded-3xl">
                <Photo
                  src="cafe/hero-m"
                  mobile="cafe/hero"
                  priority
                  alt="ბუნის დარბაზი საღამოს: თბილი ნათურები, ხის მაგიდები და დიდი ფანჯარა"
                  sizes="(min-width: 1024px) 30rem, 100vw"
                  className="size-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Menu ---------- */}
        <section id="menu" className="scroll-mt-16 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div data-reveal className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
              <h2 className={h2}>მენიუ</h2>
              <p className={`text-[14px] ${muted}`}>ფასები ლარშია · მენიუ სეზონის მიხედვით იცვლება</p>
            </div>
            <div data-reveal className="mt-7">
              <Tabs
                label="მენიუს განყოფილებები"
                listClassName="flex gap-2 border-b border-[#3b2a20]/15 pb-4"
                tabClassName="h-11 rounded-full px-5 text-[15px] font-semibold transition duration-300"
                activeClassName="bg-[#2a1c15] text-[#f5ece0]"
                inactiveClassName="text-[#3b2a20] ring-1 ring-[#3b2a20]/20 hover:bg-[#e8d6bf]/60"
                panelClassName="mt-7"
                tabs={menu.map((s) => ({ id: s.id, label: s.label, content: <MenuPanel s={s} /> }))}
              />
            </div>
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="scroll-mt-16 bg-[#efe3d3] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
              <div data-reveal className="aspect-[5/4] overflow-hidden rounded-2xl bg-[#e8d6bf] lg:aspect-square lg:rounded-3xl">
                <Photo
                  src="cafe/about"
                  alt="გიო ბარში, დილის მზეზე ყავას ამზადებს"
                  sizes="(min-width: 1024px) 34rem, 100vw"
                  className="zoom-in size-full object-cover object-[center_30%]"
                />
              </div>
              <div data-reveal>
                <h2 className={h2}>ჩვენ შესახებ</h2>
                <div className={`mt-5 space-y-4 text-[16px] leading-relaxed text-pretty ${muted}`}>
                  <p>
                    ბუნი 2021 წლის შემოდგომაზე გავხსენით, ძველი სახლის პირველ სართულზე ასათიანის ქუჩაზე. შიგნით ცხრა მაგიდაა, ზაფხულში
                    კიდევ ოთხს ტროტუარზე ვდგამთ.
                  </p>
                  <p>
                    ცომეულს აქვე, უკანა ოთახში ვაცხობთ. ნინო დილის ექვს საათზე იწყებს, ამიტომ 08:30-ზე პირველი კრუასანები უკვე
                    ვიტრინაშია, მეორე პარტია კი — შუადღისას.
                  </p>
                  <p>
                    ყავის მარცვალს თბილისში, პატარა სახელოსნოში ხალავენ ჩვენთვის — ორ კვირაში ერთხელ, ასე რომ, ყოველთვის ახალია. რომელი
                    მოგეწონებათ, ბარში გიო და ანი გეტყვიან.
                  </p>
                </div>
              </div>
            </div>

            <div data-reveal className="mt-14 sm:mt-20">
              <h3 className={`${heading} text-[1.7rem] leading-tight sm:text-[2rem]`}>კარგია იცოდეთ</h3>
              <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                {goodToKnow.map((g) => (
                  <li key={g.title} className="flex gap-3.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f5ece0] text-[#b5562f]">
                      <g.icon className="size-[19px]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[15.5px] font-semibold">{g.title}</p>
                      <p className={`mt-0.5 text-[14.5px] leading-relaxed ${muted}`}>{g.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-14 sm:mt-20">
              <div data-reveal className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className={`${heading} text-[1.7rem] leading-tight sm:text-[2rem]`}>ფოტოები</h3>
                <p className={`text-[14px] ${muted}`}>
                  მეტი Instagram-ზე: <span className="font-semibold text-[#3b2a20]">{INSTAGRAM}</span>
                </p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
                {shots.map((p, i) => (
                  <div
                    key={p.src}
                    data-reveal
                    style={delay((i % 4) * 70)}
                    className={`relative overflow-hidden rounded-xl bg-[#e8d6bf] ${
                      i === 0 ? 'col-span-2 aspect-[16/10] lg:row-span-2 lg:aspect-auto' : 'aspect-square'
                    }`}
                  >
                    <Photo
                      src={p.src}
                      alt={p.alt}
                      sizes={i === 0 ? '(min-width: 1024px) 34rem, 100vw' : '(min-width: 1024px) 17rem, 50vw'}
                      className="absolute inset-0 size-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Reviews ---------- */}
        <section id="reviews" className="scroll-mt-16 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div data-reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <h2 className={h2}>რას ამბობენ სტუმრები</h2>
              <div className="flex items-center gap-3">
                <span className={`${heading} text-[2.4rem] leading-none`}>4.7</span>
                <div>
                  <Stars n={5} />
                  <p className={`mt-1 text-[13.5px] ${muted}`}>312 შეფასება Google-ზე</p>
                </div>
              </div>
            </div>
            <ul className="mt-9 grid gap-4 md:grid-cols-3 md:gap-5">
              {reviews.map((r, i) => (
                <li key={r.name} data-reveal style={delay(i * 90)} className="rounded-2xl bg-[#fbf6ee] p-5 ring-1 ring-[#3b2a20]/8 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span
                      className="grid size-10 shrink-0 place-items-center rounded-full text-[15px] font-semibold text-white"
                      style={{ background: r.color }}
                      aria-hidden="true"
                    >
                      {r.name.charAt(0)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold">{r.name}</p>
                      <div className="mt-0.5 flex items-center gap-2">
                        <Stars n={r.stars} />
                        <span className={`text-[13px] ${muted}`}>{r.when}</span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-pretty">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Cakes to order ---------- */}
        <section id="cakes" className="scroll-mt-16 pb-16 sm:pb-24">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div
              data-reveal
              className="grid overflow-hidden rounded-3xl bg-[#e8d6bf]/60 md:grid-cols-[0.85fr_1.15fr]"
            >
              <div className="aspect-[16/10] bg-[#e8d6bf] md:aspect-auto">
                <Photo
                  src="cafe/menu-dessert"
                  alt="თაფლის ნამცხვრის ნაჭრები შოკოლადის ჩხირებით"
                  sizes="(min-width: 768px) 26rem, 100vw"
                  className="size-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-10">
                <h2 className={`${heading} text-[2rem] leading-[1.08] sm:text-[2.6rem]`}>ნამცხვარი შეკვეთით</h2>
                <p className={`mt-3 text-[15.5px] leading-relaxed text-pretty ${muted}`}>
                  დაბადების დღისთვის ან სტუმრებისთვის მთლიან ნამცხვარს გამოვაცხობთ. დაგვირეკეთ ან მოგვწერეთ წინა დღით, 18:00-მდე —
                  მეორე დღეს 11:00-დან შეგიძლიათ წაიღოთ.
                </p>
                <ul className="mt-5">
                  {cakes.map((c) => (
                    <li key={c.name} className="border-b border-[#3b2a20]/12 py-3">
                      <div className="flex items-baseline gap-2 text-[16px]">
                        <span className="font-semibold">{c.name}</span>
                        <span className="buni-leader" aria-hidden="true" />
                        <span className="font-semibold tabular-nums">{c.price}₾</span>
                      </div>
                      <p className={`mt-0.5 text-[14px] ${muted}`}>{c.size}</p>
                    </li>
                  ))}
                </ul>
                <p className={`mt-4 text-[14px] ${muted}`}>წარწერას ნამცხვარზე უფასოდ გავაკეთებთ. მიტანის სერვისი არ გვაქვს.</p>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:flex">
                  <button type="button" data-demo-action="call" className={`${btn} bg-[#2a1c15] text-[#f5ece0] hover:bg-[#3b2a20]`}>
                    <Phone className="size-[18px]" aria-hidden="true" />
                    დარეკვა
                  </button>
                  <button type="button" data-demo-action="whatsapp" className={`${btn} ring-1 ring-[#3b2a20]/30 hover:bg-[#3b2a20]/5`}>
                    <WhatsAppIcon className="size-[18px]" />
                    მოგვწერეთ
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Visit ---------- */}
        <section id="visit" className="scroll-mt-16 bg-[#2a1c15] py-16 text-[#f5ece0] sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-8">
            <div data-reveal>
              <h2 className={h2}>როგორ მოგვაგნოთ</h2>
              <p className="mt-6 text-[19px] font-semibold">{ADDRESS}</p>
              <p className="text-[15.5px] text-[#f5ece0]/70">{AREA}</p>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-pretty text-[#f5ece0]/70">
                თავისუფლების მოედნიდან ათ წუთში ფეხით მოხვალთ. შესასვლელი ქუჩიდანაა — მწვანე კარი და ვიტრინა ცომეულით.
              </p>

              <div className="mt-8">
                <OpenNow hours={hours} className="text-[14.5px] font-semibold" />
                <dl className="mt-2 text-[15.5px]">
                  {hoursRows.map(([d, h]) => (
                    <div key={d} className="flex items-baseline justify-between gap-4 border-b border-[#f5ece0]/12 py-3">
                      <dt className="text-[#f5ece0]/70">{d}</dt>
                      <dd className="font-semibold whitespace-nowrap tabular-nums">{h}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[14px] text-[#f5ece0]/55">1 და 2 იანვარს დაკეტილი ვართ.</p>
              </div>

              <div className="mt-8 grid gap-2 text-[15.5px]">
                <button type="button" data-demo-action="call" className="flex w-fit items-center gap-3 text-left transition hover:text-[#e8b27c]">
                  <Phone className="size-[18px] shrink-0 text-[#e8b27c]" aria-hidden="true" />
                  {DEMO_PHONE}
                </button>
                <p className="flex items-center gap-3 text-[#f5ece0]/80">
                  <InstagramIcon className="size-[18px] shrink-0 text-[#e8b27c]" aria-hidden="true" />
                  {INSTAGRAM}
                </p>
              </div>

              <div className="mt-8 hidden gap-3 md:flex">
                <button type="button" data-demo-action="call" className={btnAccent}>
                  <Phone className="size-[18px]" aria-hidden="true" />
                  დარეკვა
                </button>
                <button type="button" data-demo-action="whatsapp" className={`${btn} ring-1 ring-[#f5ece0]/30 hover:bg-[#f5ece0]/10`}>
                  <WhatsAppIcon className="size-[18px]" />
                  WhatsApp
                </button>
              </div>
              <p className="mt-6 text-[14px] leading-relaxed text-[#f5ece0]/60">
                ექვსზე მეტი ხართ?{' '}
                <button
                  type="button"
                  data-demo-action="book"
                  className="font-semibold text-[#e8b27c] underline decoration-[#e8b27c]/40 underline-offset-4 transition hover:decoration-[#e8b27c]"
                >
                  მაგიდას წინასწარ გადაგიდებთ
                </button>
              </p>
            </div>
            <div data-reveal style={delay(120)}>
              <RealMap
                lat={MAP.lat}
                lon={MAP.lon}
                label="ბუნი"
                query={MAP.query}
                className="aspect-[4/3] rounded-3xl ring-1 ring-[#f5ece0]/10 lg:aspect-auto lg:h-full lg:min-h-[28rem]"
                mapClassName="[filter:invert(.92)_hue-rotate(180deg)_saturate(.5)_sepia(.25)_brightness(.85)]"
                buttonClassName="bg-[#c8773a] text-[#2a1c15]"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#20150f] text-[#f5ece0]">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 pt-10 pb-[calc(2.5rem+76px)] md:grid-cols-[1fr_auto] md:items-end md:pb-10 lg:px-8">
          <div>
            <Logo />
            <p className="mt-3 text-[14px] text-[#f5ece0]/60">
              {ADDRESS}, {AREA}
            </p>
          </div>
          <div className="text-[13.5px] text-[#f5ece0]/60 md:text-right">
            <p>
              {DEMO_PHONE} · {INSTAGRAM}
            </p>
            <p className="mt-1 text-[#f5ece0]/60">© {new Date().getFullYear()} ბუნი</p>
          </div>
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
