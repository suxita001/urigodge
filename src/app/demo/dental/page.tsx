import type { Metadata, Viewport } from 'next'
import type { ReactNode, SVGProps } from 'react'
import { Google_Sans } from 'next/font/google'
import { ArrowRight, ChevronDown, Clock, MapPin, Phone, Plus, SquareParking, Star, TrainFront } from 'lucide-react'
import { delay } from '@/components/ui'
import { WhatsAppIcon } from '@/components/icons'
import { DemoRuntime } from '@/components/demo/DemoRuntime'
import { CallBar, DEMO_PHONE, DemoBar, RealMap } from '@/components/demo/kit'
import { MobileMenu } from '@/components/demo/MobileMenu'
import { OpenNow, type Hours } from '@/components/demo/OpenNow'
import { Photo } from '@/components/demo/Photo'
import type { PhotoKey } from '@/components/demo/photos'

// next/font has no metrics for Google Sans, so name the fallback ourselves instead of letting it warn.
const sans = Google_Sans({
  subsets: ['georgian', 'latin'],
  variable: '--f-dental',
  display: 'swap',
  adjustFontFallback: false,
  fallback: ['system-ui', 'sans-serif'],
})

const title = 'სმაილ კლინიკა — სტომატოლოგია საბურთალოზე | დემო საიტი'
const description =
  'სტომატოლოგიური კლინიკა ვაჟა-ფშაველაზე, მეტრო „დელისთან“. კონსულტაცია 30 ₾, რენტგენი ადგილზე, ფასი — მკურნალობამდე. სტომატოლოგიური კლინიკის დემო საიტი urigod-ისგან.'

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true },
  alternates: { canonical: '/demo/dental' },
  openGraph: {
    type: 'website',
    locale: 'ka_GE',
    url: '/demo/dental',
    title,
    description,
    images: [{ url: '/og/dental.jpg', width: 1200, height: 630, alt: 'სმაილ კლინიკა — სტომატოლოგია' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/dental.jpg'] },
}

export const viewport: Viewport = { themeColor: '#ffffff' }

/* ---------- The clinic's own facts: one place, used everywhere on the page ---------- */

const hours: Hours = [
  { days: [1, 2, 3, 4, 5], open: '10:00', close: '20:00' },
  { days: [6], open: '10:00', close: '16:00' },
]
const hoursRows = [
  ['ორშაბათი–პარასკევი', '10:00–20:00'],
  ['შაბათი', '10:00–16:00'],
  ['კვირა', 'დაკეტილია'],
]
const hoursShort = (
  <>
    <span className="whitespace-nowrap">ორშ–პარ 10:00–20:00</span> · <span className="whitespace-nowrap">შაბ 10:00–16:00</span>
  </>
)
const street = 'ვაჟა-ფშაველას გამზ. 39ა'
const mapQuery = 'ვაჟა-ფშაველას გამზირი 39ა, თბილისი'
const rating = { score: '4.9', count: 208 }

const nav = [
  { href: '#prices', label: 'ფასები' },
  { href: '#doctors', label: 'ექიმები' },
  { href: '#first-visit', label: 'პირველი ვიზიტი' },
  { href: '#contact', label: 'კონტაქტი' },
]

/* ---------- Tooth mark for the logo (lucide has no tooth) ---------- */

const toothPath =
  'M12 5.2C10.4 4 9.3 3.5 7.8 3.5 5.3 3.5 3.8 5.6 4 8.2c.2 2.4 1.3 3.8 1.8 6.4.5 2.6.7 5 1.8 5.8 1 .7 1.7-.4 2-1.8.4-1.8.7-3.6 2.4-3.6s2 1.8 2.4 3.6c.3 1.4 1 2.5 2 1.8 1.1-.8 1.3-3.2 1.8-5.8.5-2.6 1.6-4 1.8-6.4.2-2.6-1.3-4.7-3.8-4.7-1.5 0-2.6.5-4.2 1.7Z'

function ToothIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d={toothPath} />
    </svg>
  )
}

/* ---------- Content ---------- */

type PriceItem = { name: string; note?: string; price: string; from?: boolean }

const prices: { group: string; items: PriceItem[] }[] = [
  {
    group: 'დიაგნოსტიკა',
    items: [
      { name: 'კონსულტაცია და მკურნალობის გეგმა', note: 'თუ მკურნალობას ჩვენთან დაიწყებთ, ჩაგეთვლებათ', price: '30' },
      { name: 'პანორამული რენტგენი', price: '40' },
      { name: 'ერთი კბილის სურათი', price: '10' },
    ],
  },
  {
    group: 'ჰიგიენა და მკურნალობა',
    items: [
      { name: 'პროფესიული წმენდა', note: 'ქვის მოცილება და პოლირება', price: '120' },
      { name: 'კარიესის მკურნალობა, ბჟენი', price: '90', from: true },
      { name: 'არხის მკურნალობა', price: '180', from: true },
    ],
  },
  {
    group: 'ქირურგია და იმპლანტი',
    items: [
      { name: 'კბილის ამოღება', price: '60', from: true },
      { name: 'სიბრძნის კბილის ამოღება', price: '150', from: true },
      { name: 'იმპლანტი', note: 'გვირგვინის გარეშე', price: '1 200', from: true },
    ],
  },
  {
    group: 'ესთეტიკა და ორთოდონტია',
    items: [
      { name: 'გათეთრება კლინიკაში', note: 'ერთი ვიზიტი, დაახლოებით 1 საათი', price: '350' },
      { name: 'ცირკონის გვირგვინი', price: '650', from: true },
      { name: 'ბრეკეტები', note: 'ერთი ყბა', price: '1 500', from: true },
    ],
  },
]

const services = ['კონსულტაცია', 'პროფესიული წმენდა', 'კბილის მკურნალობა', 'კბილის ამოღება', 'იმპლანტი', 'ბრეკეტები', 'გათეთრება']

const doctors: { photo: PhotoKey; name: string; role: string; years: number; text: string; alt: string }[] = [
  {
    photo: 'dental/doc1',
    name: 'მარიამ ხუციშვილი',
    role: 'თერაპევტი',
    years: 12,
    text: 'ბჟენები, არხები, გათეთრება. კლინიკის ერთ-ერთი დამფუძნებელი.',
    alt: 'ექიმი მარიამ ხუციშვილი ლურჯ სამედიცინო ფორმაში',
  },
  {
    photo: 'dental/doc2',
    name: 'გიორგი ლომიძე',
    role: 'ქირურგი-იმპლანტოლოგი',
    years: 14,
    text: 'კბილის ამოღება, მათ შორის სიბრძნის კბილის, და იმპლანტაცია.',
    alt: 'ექიმი გიორგი ლომიძე შავ სამედიცინო ფორმაში, კაბინეტში',
  },
  {
    photo: 'dental/doc3',
    name: 'ელენე წიკლაური',
    role: 'ორთოდონტი',
    years: 8,
    text: 'ბრეკეტები და გამჭვირვალე კაპები, ბავშვებსა და მოზრდილებს.',
    alt: 'ექიმი ელენე წიკლაური თეთრ ხალათში',
  },
]

const steps = [
  {
    title: 'ჩაწერა',
    text: 'დაგვირეკეთ, მოგვწერეთ WhatsApp-ზე ან დაჯავშნეთ საიტიდან. დროს ადმინისტრატორი დაგიდასტურებთ.',
  },
  {
    title: 'გასინჯვა და სურათი',
    text: 'ექიმი გაგსინჯავთ და, თუ საჭიროა, პანორამულ სურათს ადგილზევე გადაგიღებთ. სხვაგან წასვლა არ დაგჭირდებათ.',
  },
  {
    title: 'გეგმა და ფასი',
    text: 'სურათს ეკრანზე ერთად ვნახავთ. მიიღებთ მკურნალობის გეგმას ეტაპებად, თითოეულის ფასით — დაბეჭდილს ან WhatsApp-ზე.',
  },
  {
    title: 'მკურნალობა',
    text: 'შეგიძლიათ იმავე დღეს დავიწყოთ ან სახლში მოიფიქროთ. გეგმაში რამე თუ შეიცვლება, ჯერ თქვენთან შევათანხმებთ.',
  },
]

const facts = [
  { title: 'სტერილიზაცია', text: 'ინსტრუმენტები ავტოკლავში მუშავდება, დალუქულ პაკეტს თქვენ თვალწინ ვხსნით. ხელთათმანი, ნემსი და ჭიქა ერთჯერადია.' },
  { title: 'ანესთეზია', text: 'მკურნალობა ადგილობრივი ანესთეზიით ტარდება და ის ფასში შედის.' },
  { title: 'ბავშვები', text: 'ვიღებთ 4 წლიდან. პირველ ვიზიტზე ბავშვი უბრალოდ ეცნობა ექიმს და სავარძელს.' },
  { title: 'ლიცენზია', text: 'კლინიკა ლიცენზირებულია, ყველა ექიმს აქვს სახელმწიფო სერტიფიკატი.' },
]

const reviews = [
  {
    name: 'ნინო გ.',
    when: '2 კვირის წინ',
    color: '#0f766e',
    text: 'სიბრძნის კბილი ამომიღო გიორგიმ. ძალიან მეშინოდა, მაგრამ ყველაფერს წინასწარ მიხსნიდა და 20 წუთში მორჩა. მეორე დღეს თვითონ დამირეკა, როგორ ხარო.',
  },
  {
    name: 'ლევან მ.',
    when: '1 თვის წინ',
    color: '#b45309',
    text: 'წმენდაზე მივედი და ორი კარიესი აღმოაჩინეს. სურათი ეკრანზე მაჩვენეს, ფასი წინასწარ დამიწერეს და ბოლოს ზუსტად ის გადავიხადე. შაბათსაც მუშაობენ, ჩემთვის ეს მთავარია.',
  },
  {
    name: 'თამარ ქ.',
    when: '3 თვის წინ',
    color: '#6d28d9',
    text: 'შვილი ელენესთან დაგვყავს ბრეკეტებზე, უკვე მეოთხე თვეა. ბავშვს არ ეშინია, პირიქით, თვითონ მახსენებს, როდის მივდივართო. ეზოში პარკინგიც მოსახერხებელია.',
  },
]

const faq = [
  {
    q: 'მტკივნეული იქნება?',
    a: 'მკურნალობა ადგილობრივი ანესთეზიით ტარდება. ექიმი ყოველ ნაბიჯს წინასწარ აგიხსნით, ხელის აწევით კი ნებისმიერ დროს შეგიძლიათ შეაჩეროთ.',
  },
  {
    q: 'რამდენი დამიჯდება მკურნალობა?',
    a: 'საიტზე „-დან“ ფასი მინიმალური ღირებულებაა. ზუსტ თანხას კონსულტაციაზე, მკურნალობის დაწყებამდე გეტყვით და გეგმას ფასებით მოგცემთ.',
  },
  {
    q: 'განვადებით გადახდა შეიძლება?',
    a: 'იმპლანტზე და ბრეკეტებზე — დიახ, განვადებით ან ეტაპობრივად. ვმუშაობთ სადაზღვევო კომპანიებთანაც: რას ფარავს თქვენი პოლისი, ადმინისტრატორი დაგიზუსტებთ.',
  },
  {
    q: 'ძალიან მტკივა. დღესვე მიმიღებთ?',
    a: 'დაგვირეკეთ. მწვავე ტკივილის დროს ვცდილობთ იმავე დღეს მიგიღოთ, თუნდაც მოკლე ვიზიტზე, რომ ტკივილი მოგიხსნათ.',
  },
  {
    q: 'ბავშვებს იღებთ?',
    a: 'დიახ, 4 წლიდან. პირველ ვიზიტზე ბავშვი უბრალოდ ეცნობა ექიმს და კაბინეტს — მკურნალობას მხოლოდ მაშინ ვიწყებთ, როცა მზადაა.',
  },
  {
    q: 'ვიზიტის გადატანა შემიძლია?',
    a: 'რა თქმა უნდა. დაგვირეკეთ ან მოგვწერეთ ვიზიტამდე ერთი დღით ადრე და სხვა დროს შეგირჩევთ.',
  },
]

/* ---------- Small pieces ---------- */

function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span className="grid size-9 place-items-center rounded-[0.7rem] bg-[#0f766e] text-white">
        <ToothIcon className="size-5" strokeWidth={1.9} />
      </span>
      <span className="text-[1.2rem] leading-none font-bold tracking-tight text-[#0c2733]">
        სმაილ <span className="font-normal text-[#0f766e]">კლინიკა</span>
      </span>
    </span>
  )
}

function Heading({ title, children, light = false }: { title: string; children?: ReactNode; light?: boolean }) {
  return (
    <div data-reveal className="max-w-xl">
      <h2 className="text-[1.9rem] leading-[1.15] font-bold tracking-tight text-balance sm:text-[2.4rem]">{title}</h2>
      {children ? <p className={`mt-3 text-[16px] leading-relaxed text-pretty ${light ? 'text-white/65' : 'text-[#5b6b73]'}`}>{children}</p> : null}
    </div>
  )
}

function Stars({ className = 'size-4' }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-[#f5a524]" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((k) => (
        <Star key={k} className={`fill-current ${className}`} strokeWidth={0} />
      ))}
    </span>
  )
}

function Price({ item }: { item: PriceItem }) {
  return (
    <span className="shrink-0 text-right text-[16.5px] font-bold whitespace-nowrap tabular-nums">
      {item.price} ₾{item.from ? <span className="text-[13.5px] font-normal text-[#5b6b73]">-დან</span> : null}
    </span>
  )
}

const field =
  'h-12 w-full rounded-xl border border-[#d5e3e1] bg-white px-4 text-[16px] text-[#0c2733] transition outline-none placeholder:text-[#94a3a8] focus:border-[#0f766e] focus:ring-4 focus:ring-[#0f766e]/12'

function Slot({ name, value, defaultChecked = false }: { name: string; value: string; defaultChecked?: boolean }) {
  return (
    <label className="slot cursor-pointer">
      <input type="radio" name={name} value={value} defaultChecked={defaultChecked} className="sr-only" />
      <span className="flex h-11 items-center justify-center rounded-xl border border-[#d5e3e1] bg-white px-3 text-[14.5px] font-semibold text-[#0c2733] transition hover:border-[#0f766e]">
        {value}
      </span>
    </label>
  )
}

function Select({ name, label, options, defaultValue }: { name: string; label: string; options: string[]; defaultValue: string }) {
  return (
    <label className="grid gap-1.5 text-[14px] font-semibold">
      {label}
      <span className="relative">
        <select name={name} defaultValue={defaultValue} className={`${field} appearance-none pr-11`}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-[18px] -translate-y-1/2 text-[#5b6b73]" aria-hidden="true" />
      </span>
    </label>
  )
}

const btnPrimary =
  'inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-6 text-[16px] font-semibold text-white transition hover:bg-[#115e59] active:scale-[0.99]'
const btnSecondary =
  'inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-white px-6 text-[16px] font-semibold text-[#0c2733] ring-1 ring-[#0c2733]/15 transition hover:ring-[#0f766e]/50'

export default function DentalDemo() {
  return (
    <div className={`demo-root demo-dental ${sans.variable} min-h-dvh bg-white pb-[76px] font-[family-name:var(--f-dental)] text-[#0c2733] md:pb-0`}>
      <DemoBar />

      <header className="dental-header sticky top-0 z-40 border-b border-[#0c2733]/[0.06] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 lg:h-[4.5rem] lg:px-8">
          <a href="#top" aria-label="სმაილ კლინიკა — მთავარი">
            <Logo />
          </a>
          <nav className="hidden items-center gap-7 text-[15px] font-medium text-[#3d5560] md:flex" aria-label="მთავარი მენიუ">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="transition hover:text-[#0f766e]">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-5 md:flex">
            <button
              type="button"
              data-demo-action="call"
              className="hidden items-center gap-2 text-[14.5px] font-semibold whitespace-nowrap text-[#0c2733] transition hover:text-[#0f766e] lg:flex"
            >
              <Phone className="size-4 text-[#0f766e]" aria-hidden="true" />
              {DEMO_PHONE}
            </button>
            <a href="#booking" className="inline-flex h-11 items-center rounded-xl bg-[#0f766e] px-5 text-[14.5px] font-semibold text-white transition hover:bg-[#115e59]">
              ჩაწერა
            </a>
          </div>
          <MobileMenu
            links={[...nav, { href: '#booking', label: 'ონლაინ ჯავშანი' }]}
            top={<Logo />}
            buttonClassName="bg-[#f0f9f8] text-[#0c2733] ring-1 ring-[#0c2733]/10"
            panelClassName="bg-white text-[#0c2733]"
            linkClassName="flex items-center justify-between border-b border-[#0c2733]/[0.07] py-4 text-[1.6rem] font-bold tracking-tight"
            footer={
              <div className="rounded-2xl bg-[#f0f9f8] p-5">
                <p className="flex items-start gap-2 text-[14px] font-semibold text-[#0c2733]">
                  <Clock className="mt-0.5 size-4 shrink-0 text-[#0f766e]" aria-hidden="true" />
                  <span>{hoursShort}</span>
                </p>
                <OpenNow hours={hours} className="mt-1.5 pl-6 text-[13.5px] text-[#3d5560]" />
                <a href="#booking" className="mt-4 flex h-13 w-full items-center justify-center rounded-xl bg-[#0f766e] text-[15.5px] font-semibold text-white">
                  ვიზიტის დაჯავშნა
                </a>
              </div>
            }
          />
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="border-b border-[#0c2733]/[0.06] bg-[linear-gradient(180deg,#f1f8f7_0%,#ffffff_75%)]">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-8 pb-12 sm:pt-12 lg:grid-cols-[1fr_1.02fr] lg:items-center lg:gap-14 lg:px-8 lg:pt-16 lg:pb-20">
            <div className="min-w-0">
              {/* No entrance animation on the headline: it is the largest thing on a phone screen and must paint at once. */}
              <h1 className="text-[clamp(2rem,10.2vw,2.45rem)] leading-[1.08] font-bold tracking-[-0.02em] text-balance text-[#0c2733] sm:text-[3.2rem] lg:text-[3.6rem]">
                <span className="mb-3 block text-[15px] leading-snug font-semibold tracking-normal text-[#0f766e] sm:text-[16px]">
                  სმაილ კლინიკა<span className="sr-only"> —</span>
                  <span className="font-normal text-[#5b6b73]" aria-hidden="true">
                    {' '}
                    · 2014 წლიდან
                  </span>
                </span>
                სტომატოლოგია საბურთალოზე
              </h1>
              <p className="fade-up mt-5 max-w-lg text-[17px] leading-relaxed text-pretty text-[#4a5d66]" style={delay(120)}>
                პირველი კონსულტაცია — 30 ₾. ექიმი გაგსინჯავთ, საჭიროებისას სურათს გადაგიღებთ და მკურნალობის გეგმას ფასით მოგცემთ — დაწყებამდე.
              </p>

              <ul className="fade-up mt-7 grid gap-4 text-[15px]" style={delay(200)}>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 size-5 shrink-0 text-[#0f766e]" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold">{hoursShort}</span>
                    <OpenNow hours={hours} className="text-[14px] text-[#3d5560]" />
                  </span>
                </li>
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-[#0f766e]" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold">{street}</span>
                    <span className="text-[14px] text-[#3d5560]">
                      მე-2 სართული · <span className="whitespace-nowrap">მეტრო „დელისიდან“ 3 წუთში</span>
                    </span>
                  </span>
                </li>
              </ul>

              <div className="fade-up mt-8 grid gap-3 sm:flex" style={delay(280)}>
                <a href="#booking" className={`${btnPrimary} group`}>
                  ვიზიტის დაჯავშნა
                  <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
                <button type="button" data-demo-action="call" className={btnSecondary}>
                  <Phone className="size-[18px] text-[#0f766e]" aria-hidden="true" />
                  {DEMO_PHONE}
                </button>
              </div>
            </div>

            <div className="fade-up relative" style={delay(160)}>
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#e6f4f2] lg:aspect-[5/4.4]">
                <Photo
                  src="dental/hero"
                  priority
                  alt="ექიმი პაციენტს კონსულტაციაზე ესაუბრება"
                  sizes="(min-width: 1024px) 34rem, 92vw"
                  className="size-full object-cover object-[40%_50%]"
                />
              </div>
              <a
                href="#reviews"
                className="absolute bottom-3 left-3 flex items-center gap-3 rounded-xl bg-white/95 py-2.5 pr-4 pl-3.5 shadow-[0_12px_30px_-14px_rgb(12_39_51/0.45)] backdrop-blur transition hover:bg-white sm:bottom-4 sm:left-4"
              >
                <span className="text-[1.6rem] leading-none font-bold tracking-tight">{rating.score}</span>
                <span className="grid gap-1">
                  <Stars className="size-3.5" />
                  <span className="text-[12.5px] leading-none text-[#4a5d66]">{rating.count} შეფასება Google-ზე</span>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ---------- Prices ---------- */}
        <section id="prices" className="scroll-mt-12 bg-[#f6faf9] py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Heading title="ფასები">
                ფასები ლარშია. სადაც წერია „-დან“, საბოლოო თანხა კბილის მდგომარეობაზეა დამოკიდებული — ზუსტ ფასს გასინჯვის შემდეგ, მკურნალობის დაწყებამდე გეტყვით.
              </Heading>
              <div data-reveal className="mt-7 rounded-2xl border border-[#0c2733]/[0.08] bg-white p-5 text-[15px] leading-relaxed sm:p-6">
                <h3 className="font-bold">გადახდა</h3>
                <ul className="mt-2.5 grid gap-2 text-[#3d5560] [&>li]:relative [&>li]:pl-4 [&>li]:before:absolute [&>li]:before:top-[0.7em] [&>li]:before:left-0 [&>li]:before:size-1.5 [&>li]:before:rounded-full [&>li]:before:bg-[#0f766e]/50">
                  <li>ბარათით ან ნაღდით, ვიზიტის ბოლოს.</li>
                  <li>იმპლანტზე და ბრეკეტებზე — განვადება ან ეტაპობრივი გადახდა.</li>
                  <li>ვმუშაობთ სადაზღვევო კომპანიებთან. რას ფარავს თქვენი პოლისი, ადმინისტრატორი დაგიზუსტებთ.</li>
                </ul>
              </div>
              <button
                type="button"
                data-reveal
                data-demo-action="whatsapp"
                className="group mt-5 inline-flex min-h-11 items-center gap-2 text-left text-[15px] font-semibold text-[#0f766e]"
              >
                <WhatsAppIcon className="size-[18px] shrink-0" />
                არ იცით, რა გჭირდებათ? მოგვწერეთ
                <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            </div>

            <div data-reveal className="rounded-2xl border border-[#0c2733]/[0.08] bg-white px-5 py-2 sm:px-8 sm:py-4">
              {prices.map((g) => (
                <div key={g.group} className="border-b border-[#0c2733]/[0.08] py-4 last:border-0 sm:py-5">
                  <h3 className="text-[13.5px] font-semibold text-[#0f766e]">{g.group}</h3>
                  <ul className="mt-1">
                    {g.items.map((it) => (
                      <li key={it.name} className="flex items-baseline justify-between gap-4 py-2.5">
                        <span className="min-w-0">
                          <span className="block text-[15.5px] leading-snug font-medium">{it.name}</span>
                          {it.note ? <span className="mt-0.5 block text-[13.5px] leading-snug text-[#56666d]">{it.note}</span> : null}
                        </span>
                        <Price item={it} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Doctors ---------- */}
        <section id="doctors" className="scroll-mt-12 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <Heading title="ექიმები">ჩაწერისას შეგიძლიათ კონკრეტული ექიმი აირჩიოთ. თუ არ იცით, ვისთან მიხვიდეთ, ადმინისტრატორი მოგირჩევთ.</Heading>
          </div>
          <ul className="no-scrollbar mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible lg:px-8">
            {doctors.map((d, i) => (
              <li key={d.name} data-reveal style={delay(i * 90)} className="w-[76%] shrink-0 snap-start sm:w-[46%] md:w-auto">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#e6f4f2]">
                  <Photo src={d.photo} alt={d.alt} sizes="(min-width: 768px) 30vw, 76vw" className="size-full object-cover" />
                </div>
                <h3 className="mt-4 text-[1.15rem] font-bold tracking-tight">{d.name}</h3>
                <p className="mt-0.5 text-[14.5px] font-semibold text-[#0f766e]">
                  {d.role} <span className="font-normal text-[#56666d]">· სტაჟი {d.years} წელი</span>
                </p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#4a5d66]">{d.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- First visit + what is good to know ---------- */}
        <section id="first-visit" className="scroll-mt-12 bg-[#0c2733] py-16 text-white sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <div>
              <Heading title="პირველი ვიზიტი" light>
                დაახლოებით 30–40 წუთი. თუ დიდი ხანია სტომატოლოგთან არ ყოფილხართ — არაუშავს, სწორედ აქედან ვიწყებთ.
              </Heading>
              <figure data-reveal className="mt-8 hidden overflow-hidden rounded-2xl lg:block">
                <div className="aspect-[4/3]">
                  <Photo src="dental/consult" alt="ექიმი პაციენტს რენტგენის სურათს ეკრანზე უხსნის" sizes="34rem" className="zoom-in size-full object-cover" />
                </div>
              </figure>
            </div>

            <div>
              <ol className="grid gap-7">
                {steps.map((s, i) => (
                  <li key={s.title} data-reveal style={delay(i * 70)} className="flex gap-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#5eead4]/40 text-[15px] font-bold text-[#5eead4]">{i + 1}</span>
                    <div>
                      <h3 className="text-[1.1rem] font-bold">{s.title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-white/70">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <figure data-reveal className="mt-9 overflow-hidden rounded-2xl lg:hidden">
                <div className="aspect-[4/3]">
                  <Photo src="dental/consult" alt="ექიმი პაციენტს რენტგენის სურათს ეკრანზე უხსნის" sizes="92vw" className="zoom-in size-full object-cover" />
                </div>
              </figure>
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-6xl px-5 lg:mt-20 lg:px-8">
            <div className="border-t border-white/10 pt-10">
              <h3 data-reveal className="text-[1.25rem] font-bold">კარგია, რომ იცოდეთ</h3>
              <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
                {facts.map((f, i) => (
                  <div key={f.title} data-reveal style={delay((i % 4) * 70)}>
                    <dt className="text-[15px] font-semibold text-[#5eead4]">{f.title}</dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-white/70">{f.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ---------- Reviews ---------- */}
        <section id="reviews" className="scroll-mt-12 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <Heading title="შეფასებები" />
              <div data-reveal className="flex items-center gap-3">
                <span className="text-[2.4rem] leading-none font-bold tracking-tight">{rating.score}</span>
                <span className="grid gap-1.5">
                  <Stars />
                  <span className="text-[14px] leading-none text-[#4a5d66]">{rating.count} შეფასება Google-ზე</span>
                </span>
              </div>
            </div>
            <ul className="mt-9 grid gap-4 md:grid-cols-3 md:gap-5">
              {reviews.map((r, i) => (
                <li key={r.name} data-reveal style={delay(i * 90)} className="rounded-2xl border border-[#0c2733]/[0.09] p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full text-[16px] font-bold text-white" style={{ background: r.color }} aria-hidden="true">
                      {r.name[0]}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-semibold">{r.name}</span>
                      <span className="block text-[13px] text-[#56666d]">{r.when}</span>
                    </span>
                  </div>
                  <div className="mt-3.5">
                    <Stars className="size-3.5" />
                    <span className="sr-only">5 ვარსკვლავი</span>
                  </div>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#26404b]">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="bg-[#f6faf9] py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-9 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
            <div>
              <Heading title="ხშირი კითხვები">სხვა რამე გაინტერესებთ? დაგვირეკეთ ან მოგვწერეთ — სამუშაო საათებში მალევე გიპასუხებთ.</Heading>
              <figure data-reveal className="mt-8 hidden overflow-hidden rounded-2xl lg:block">
                <div className="aspect-[4/3]">
                  <Photo src="dental/clinic" alt="კლინიკის ნათელი კაბინეტი სტომატოლოგიური სავარძლით" sizes="26rem" className="size-full object-cover" />
                </div>
                <figcaption className="mt-2.5 text-[13.5px] text-[#56666d]">ერთ-ერთი ჩვენი კაბინეტი, მე-2 სართულზე</figcaption>
              </figure>
            </div>
            <div data-reveal className="divide-y divide-[#0c2733]/[0.08] rounded-2xl border border-[#0c2733]/[0.08] bg-white px-5 sm:px-7">
              {faq.map((f, i) => (
                <details key={f.q} className="demo-acc group" open={i === 0}>
                  <summary className="flex min-h-16 items-center justify-between gap-4 py-4 text-[16px] font-semibold">
                    {f.q}
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e6f6f3] text-[#0f766e] transition group-open:bg-[#0f766e] group-open:text-white">
                      <Plus className="acc-icon size-[17px]" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="pr-8 pb-5 text-[15.5px] leading-relaxed text-[#4a5d66]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Booking + how to find us ---------- */}
        <section id="booking" className="scroll-mt-12 py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-8">
            <div id="contact" className="order-2 scroll-mt-20 lg:order-1">
              <Heading title="როგორ მოგვაგნოთ" />
              <ul data-reveal className="mt-7 grid gap-5 text-[15.5px]">
                <li className="flex gap-3.5">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-[#0f766e]" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold">{street}, თბილისი</span>
                    <span className="mt-0.5 block text-[15px] leading-relaxed text-[#4a5d66]">მე-2 სართული, შესასვლელი გამზირიდან. შენობაში ლიფტია.</span>
                  </span>
                </li>
                <li className="flex gap-3.5">
                  <TrainFront className="mt-0.5 size-5 shrink-0 text-[#0f766e]" aria-hidden="true" />
                  <span className="text-[15px] leading-relaxed text-[#4a5d66]">
                    <span className="font-semibold text-[#0c2733]">მეტრო „დელისი“</span> — 3 წუთი ფეხით, სამედიცინო უნივერსიტეტის მიმართულებით.
                  </span>
                </li>
                <li className="flex gap-3.5">
                  <SquareParking className="mt-0.5 size-5 shrink-0 text-[#0f766e]" aria-hidden="true" />
                  <span className="text-[15px] leading-relaxed text-[#4a5d66]">
                    <span className="font-semibold text-[#0c2733]">პარკინგი</span> — შენობის ეზოში, პაციენტებისთვის უფასოდ.
                  </span>
                </li>
              </ul>

              <div data-reveal className="mt-7 grid gap-3 sm:grid-cols-2">
                <button type="button" data-demo-action="call" className={`${btnSecondary} h-12 px-4 text-[15px]`}>
                  <Phone className="size-[18px] text-[#0f766e]" aria-hidden="true" />
                  {DEMO_PHONE}
                </button>
                <button type="button" data-demo-action="whatsapp" className={`${btnSecondary} h-12 px-4 text-[15px]`}>
                  <WhatsAppIcon className="size-[18px] text-[#0f766e]" />
                  WhatsApp
                </button>
              </div>

              <div data-reveal className="mt-9">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[1.05rem] font-bold">სამუშაო საათები</h3>
                  <OpenNow hours={hours} className="text-[14px] text-[#3d5560]" />
                </div>
                <dl className="mt-3 divide-y divide-[#0c2733]/[0.08] border-y border-[#0c2733]/[0.08] text-[15.5px]">
                  {hoursRows.map(([d, h]) => (
                    <div key={d} className="flex justify-between gap-3 py-3">
                      <dt className="text-[#4a5d66]">{d}</dt>
                      <dd className="font-semibold whitespace-nowrap tabular-nums">{h}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div data-reveal className="mt-8">
                <RealMap
                  lat={41.7262}
                  lon={44.749}
                  label="სმაილ კლინიკა"
                  query={mapQuery}
                  className="aspect-[4/3] rounded-2xl border border-[#0c2733]/[0.08] bg-[#eef5f4]"
                  // Taller than the box on both ends: hides the embed's zoom buttons and its attribution bar,
                  // which wraps to three lines on a narrow phone (the map keeps its own © OpenStreetMap credit).
                  mapClassName="[filter:grayscale(.3)_hue-rotate(-10deg)]"
                  buttonClassName="bg-white text-[#0c2733] ring-1 ring-[#0c2733]/10"
                />
              </div>
            </div>

            <div data-reveal className="order-1 lg:order-2">
              <form
                data-demo-form
                className="rounded-2xl bg-white p-5 shadow-[0_30px_60px_-36px_rgb(12_39_51/0.35)] ring-1 ring-[#0c2733]/[0.09] sm:p-8 lg:sticky lg:top-28"
                aria-labelledby="booking-title"
              >
                <h2 id="booking-title" className="text-[1.75rem] leading-tight font-bold tracking-tight">
                  ვიზიტის დაჯავშნა
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4a5d66]">დატოვეთ ნომერი და სასურველი დრო. სამუშაო საათებში დაგირეკავთ და დროს დაგიდასტურებთ.</p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-[14px] font-semibold">
                    სახელი
                    <input name="name" autoComplete="name" required placeholder="მაგ. ნინო" className={field} />
                  </label>
                  <label className="grid gap-1.5 text-[14px] font-semibold">
                    ტელეფონი
                    <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="მობილურის ნომერი" className={field} />
                  </label>
                  <Select name="service" label="რა გჭირდებათ" defaultValue="კონსულტაცია" options={[...services, 'ჯერ არ ვიცი — მირჩიეთ']} />
                  <Select name="doctor" label="ექიმი" defaultValue="ნებისმიერი" options={['ნებისმიერი', ...doctors.map((d) => d.name)]} />
                </div>

                <fieldset className="mt-5">
                  <legend className="text-[14px] font-semibold">დღე</legend>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {['დღეს', 'ხვალ', 'ზეგ', 'სხვა'].map((d, i) => (
                      <Slot key={d} name="day" value={d} defaultChecked={i === 1} />
                    ))}
                  </div>
                </fieldset>

                <fieldset className="mt-5">
                  <legend className="text-[14px] font-semibold">სასურველი დრო</legend>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {['10:00', '11:30', '13:00', '14:30', '16:30', '18:00'].map((t, i) => (
                      <Slot key={t} name="time" value={t} defaultChecked={i === 4} />
                    ))}
                  </div>
                </fieldset>

                <label className="mt-5 flex min-h-11 cursor-pointer items-center gap-3 text-[15px]">
                  <input type="checkbox" name="first" className="size-5 shrink-0 accent-[#0f766e]" />
                  პირველად ვარ თქვენთან
                </label>

                <button type="submit" className={`${btnPrimary} mt-5 h-14 w-full`}>
                  ჯავშნის გაგზავნა
                </button>
                <p className="mt-3 text-center text-[13px] text-[#56666d]">გადახდა — ვიზიტზე, ბარათით ან ნაღდით.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#0c2733]/[0.07] bg-[#f6faf9]">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 pt-10 pb-8 text-[14.5px] sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:px-8">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs leading-relaxed text-[#4a5d66]">სტომატოლოგიური კლინიკა საბურთალოზე. ვმუშაობთ 2014 წლიდან.</p>
          </div>
          <div className="grid content-start gap-1.5 text-[#4a5d66]">
            <p className="font-semibold text-[#0c2733]">{street}</p>
            <p>მე-2 სართული · მეტრო „დელისი“</p>
            <button type="button" data-demo-action="call" className="mt-1 w-fit text-left font-semibold text-[#0c2733] transition hover:text-[#0f766e]">
              {DEMO_PHONE}
            </button>
          </div>
          <div className="grid content-start gap-1.5 text-[#4a5d66]">
            <p className="font-semibold text-[#0c2733]">სამუშაო საათები</p>
            <p>ორშ–პარ 10:00–20:00</p>
            <p>შაბ 10:00–16:00 · კვირა დაკეტილია</p>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <p className="border-t border-[#0c2733]/[0.07] py-5 text-[13px] text-[#56666d]">© სმაილ კლინიკა · ლიცენზირებული სამედიცინო დაწესებულება</p>
        </div>
      </footer>

      <CallBar
        className="border-t border-[#0c2733]/[0.08] bg-white/95 backdrop-blur [&>button]:rounded-xl"
        callClassName="text-[#0c2733] ring-1 ring-[#0c2733]/15"
        whatsappClassName="bg-[#0f766e] text-white"
      />
      <DemoRuntime demo="სმაილ კლინიკა" />
    </div>
  )
}
