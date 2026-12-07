import type { Metadata, Viewport } from 'next'
import type { ReactNode, SVGProps } from 'react'
import { Google_Sans } from 'next/font/google'
import {
  ArrowRight,
  Baby,
  BadgeCheck,
  CalendarCheck,
  ChevronDown,
  Clock,
  HeartHandshake,
  MapPin,
  Phone,
  Plus,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Wallet,
} from 'lucide-react'
import { delay } from '@/components/ui'
import { DemoRuntime } from '@/components/demo/DemoRuntime'
import { CallBar, DemoBar, DemoMap } from '@/components/demo/kit'
import { MobileMenu } from '@/components/demo/MobileMenu'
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
const description = 'კონსულტაცია, წმენდა, იმპლანტი, ორთოდონტია და გათეთრება. ფასი — მკურნალობამდე. სტომატოლოგიური კლინიკის დემო საიტი urigod-ისგან.'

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

const nav = [
  { href: '#services', label: 'სერვისები' },
  { href: '#doctors', label: 'ექიმები' },
  { href: '#why', label: 'რატომ ჩვენ' },
  { href: '#faq', label: 'კითხვები' },
]

/* ---------- Line icons drawn for this clinic (lucide has no tooth) ---------- */

const toothPath =
  'M12 5.2C10.4 4 9.3 3.5 7.8 3.5 5.3 3.5 3.8 5.6 4 8.2c.2 2.4 1.3 3.8 1.8 6.4.5 2.6.7 5 1.8 5.8 1 .7 1.7-.4 2-1.8.4-1.8.7-3.6 2.4-3.6s2 1.8 2.4 3.6c.3 1.4 1 2.5 2 1.8 1.1-.8 1.3-3.2 1.8-5.8.5-2.6 1.6-4 1.8-6.4.2-2.6-1.3-4.7-3.8-4.7-1.5 0-2.6.5-4.2 1.7Z'

function Icon({ children, ...p }: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      {children}
    </svg>
  )
}
function ToothIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...p}>
      <path d={toothPath} />
    </Icon>
  )
}
function ImplantIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...p}>
      <path d="M6.2 4.4c1.5-1.1 3.1-1 4.2-.4.9.4 2.3.4 3.2 0 1.1-.6 2.7-.7 4.2.4 1.4 1.1 1.3 3.2.5 4.7-.6 1.2-1.4 1.9-2.6 1.9H8.3c-1.2 0-2-.7-2.6-1.9-.8-1.5-.9-3.6.5-4.7Z" />
      <path d="M12 11.1v10M8.8 13.6h6.4M9.3 16.2h5.4M9.8 18.8h4.4" />
    </Icon>
  )
}
function BracesIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...p}>
      <path d="M3 8.5c2.7 4.3 15.3 4.3 18 0" />
      <path d="M4.5 13.5c2.6 3.3 12.4 3.3 15 0" />
      <rect x="5.6" y="9.7" width="2.8" height="2.8" rx=".6" />
      <rect x="10.6" y="10.9" width="2.8" height="2.8" rx=".6" />
      <rect x="15.6" y="9.7" width="2.8" height="2.8" rx=".6" />
    </Icon>
  )
}
function WhiteningIcon(p: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...p}>
      <path d="M10.5 7.4C9.2 6.4 8.3 6 7.1 6 5.1 6 3.9 7.7 4 9.8c.2 1.9 1 3 1.4 5.1.4 2.1.6 4 1.5 4.6.8.6 1.4-.3 1.6-1.4.3-1.4.6-2.9 2-2.9s1.7 1.5 2 2.9c.2 1.1.8 2 1.6 1.4.9-.6 1.1-2.5 1.5-4.6.4-2.1 1.2-3.2 1.4-5.1.2-2.1-1-3.8-3-3.8-1.2 0-2.1.4-3.5 1.4Z" />
      <path d="M19 2.5v4M17 4.5h4" />
    </Icon>
  )
}

const services: { icon: (p: SVGProps<SVGSVGElement>) => ReactNode; name: string; text: string; price: string; from?: boolean }[] = [
  {
    icon: (p) => <Stethoscope {...p} />,
    name: 'კონსულტაცია',
    text: 'გასინჯვა, ციფრული სურათი და მკურნალობის გეგმა ფასით.',
    price: '30',
  },
  {
    icon: (p) => <Sparkles {...p} />,
    name: 'პროფესიული წმენდა',
    text: 'ნადების და ქვის მოცილება, პოლირება, რჩევები მოვლაზე.',
    price: '120',
    from: true,
  },
  {
    icon: ImplantIcon,
    name: 'იმპლანტი',
    text: 'დაკარგული კბილის აღდგენა — ნაბიჯ-ნაბიჯ, ზუსტი გეგმით.',
    price: '1200',
    from: true,
  },
  {
    icon: BracesIcon,
    name: 'ორთოდონტია',
    text: 'ბრეკეტები და გამჭვირვალე კაპები ბავშვებისა და მოზრდილებისთვის.',
    price: '1500',
    from: true,
  },
  {
    icon: WhiteningIcon,
    name: 'გათეთრება',
    text: 'კლინიკური გათეთრება ერთ ვიზიტში, მინანქრისთვის უსაფრთხოდ.',
    price: '350',
    from: true,
  },
  {
    icon: ToothIcon,
    name: 'კბილის მკურნალობა',
    text: 'კარიესის მკურნალობა და ესთეტიკური ბჟენი ანესთეზიით.',
    price: '80',
    from: true,
  },
]

const doctors: { photo: PhotoKey; name: string; role: string; focus: string; alt: string }[] = [
  {
    photo: 'dental/doc1',
    name: 'დოქტორი მარიამი',
    role: 'თერაპევტი სტომატოლოგი',
    focus: 'ესთეტიკური რესტავრაცია, გათეთრება',
    alt: 'ღიმილიანი ექიმი ლურჯ სამედიცინო ფორმაში',
  },
  {
    photo: 'dental/doc2',
    name: 'დოქტორი გიორგი',
    role: 'ქირურგი, იმპლანტოლოგი',
    focus: 'იმპლანტაცია, ექსტრაქცია',
    alt: 'ექიმი შავ სამედიცინო ფორმაში, ხელში ინსტრუმენტებით',
  },
  {
    photo: 'dental/doc3',
    name: 'დოქტორი ელენე',
    role: 'ორთოდონტი',
    focus: 'ბრეკეტები, გამჭვირვალე კაპები',
    alt: 'ექიმი თეთრ ხალათში',
  },
]

const reasons = [
  { icon: Wallet, title: 'ფასი — მკურნალობამდე', text: 'გეგმასა და ზუსტ ღირებულებას წერილობით მიიღებთ. მოულოდნელი თანხა არ იქნება.' },
  { icon: ShieldCheck, title: 'სრული სტერილიზაცია', text: 'ყოველ პაციენტს — სტერილური ინსტრუმენტები და ერთჯერადი მასალა.' },
  { icon: ScanLine, title: 'ციფრული დიაგნოსტიკა', text: 'სურათს ეკრანზე ერთად ვნახავთ და ყველაფერს გასაგებად აგიხსნით.' },
  { icon: HeartHandshake, title: 'შიშის გარეშე', text: 'ვმუშაობთ ნელა და მშვიდად. ნებისმიერ დროს შეგიძლიათ თქვათ „შევჩერდეთ“.' },
  { icon: Baby, title: 'ბავშვებისთვისაც', text: 'პატარებთან ვიზიტს მეტ დროს ვუთმობთ, რომ ექიმთან სიარული არ შეეშინდეთ.' },
  { icon: CalendarCheck, title: 'შაბათსაც ვმუშაობთ', text: 'სამუშაოს შემდეგაც მოასწრებთ — ვიღებთ საღამოს 8 საათამდე.' },
]

const faq = [
  {
    q: 'მტკივნეული იქნება?',
    a: 'პროცედურები ადგილობრივი ანესთეზიით ტარდება. ექიმი ყოველ ნაბიჯს წინასწარ აგიხსნით და საჭიროებისას შეჩერდება.',
  },
  {
    q: 'რამდენი დამიჯდება მკურნალობა?',
    a: 'საიტზე მითითებული „დან“ ფასი მინიმალური ღირებულებაა. ზუსტ თანხას კონსულტაციაზე, მკურნალობის დაწყებამდე, წერილობით გეტყვით.',
  },
  {
    q: 'შესაძლებელია ეტაპობრივი გადახდა?',
    a: 'დიახ, იმპლანტაციასა და ორთოდონტიაზე შესაძლებელია გადახდა ეტაპებად. დეტალებს კონსულტაციაზე შევათანხმებთ.',
  },
  {
    q: 'ბავშვებს იღებთ?',
    a: 'დიახ. პირველ ვიზიტზე ბავშვი უბრალოდ ეცნობა ექიმს და კაბინეტს — მკურნალობას მხოლოდ მაშინ ვიწყებთ, როცა მზადაა.',
  },
  {
    q: 'ვიზიტის გადატანა შემიძლია?',
    a: 'რა თქმა უნდა. უბრალოდ დაგვირეკეთ ან მოგვწერეთ ვიზიტამდე ერთი დღით ადრე და ახალ დროს შეგირჩევთ.',
  },
]

function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span className="grid size-9 place-items-center rounded-xl bg-[#0f766e] text-white shadow-[0_8px_18px_-8px_#0f766e]">
        <ToothIcon className="size-5" strokeWidth={1.9} />
      </span>
      <span className="text-[1.2rem] leading-none font-bold tracking-tight text-[#0c2733]">
        სმაილ <span className="font-normal text-[#0f766e]">კლინიკა</span>
      </span>
    </span>
  )
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-2.5 text-[13.5px] font-semibold ${light ? 'text-[#5eead4]' : 'text-[#0f766e]'}`}>
      <span className={`h-px w-6 ${light ? 'bg-[#5eead4]' : 'bg-[#0f766e]'}`} aria-hidden="true" />
      {children}
    </p>
  )
}

function SectionTitle({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div data-reveal className={`max-w-2xl ${center ? 'mx-auto text-center [&>p:first-child]:justify-center' : ''}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-[2rem] leading-[1.15] font-bold tracking-tight text-balance text-[#0c2733] sm:text-[2.6rem]">{title}</h2>
      {text ? <p className="mt-4 text-[16px] leading-relaxed text-pretty text-[#5b6b73]">{text}</p> : null}
    </div>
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

export default function DentalDemo() {
  return (
    <div className={`demo-root demo-dental ${sans.variable} min-h-dvh bg-white pb-[76px] font-[family-name:var(--f-dental)] text-[#0c2733] md:pb-0`}>
      <DemoBar />

      <header className="dental-header sticky top-0 z-40 border-b border-[#0c2733]/[0.06] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 lg:h-[4.5rem] lg:px-8">
          <a href="#top">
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
            <button type="button" data-demo-action="call" className="hidden items-center gap-2 text-[14.5px] font-semibold text-[#0c2733] transition hover:text-[#0f766e] lg:flex">
              <Phone className="size-4 text-[#0f766e]" aria-hidden="true" />
              +995 5XX XX XX XX
            </button>
            <a
              href="#booking"
              className="inline-flex h-11 items-center rounded-xl bg-[#0f766e] px-5 text-[14.5px] font-semibold text-white shadow-[0_10px_24px_-12px_#0f766e] transition hover:-translate-y-0.5 hover:bg-[#115e59]"
            >
              ვიზიტის დაჯავშნა
            </a>
          </div>
          <MobileMenu
            links={[...nav, { href: '#booking', label: 'ჯავშანი' }]}
            top={<Logo />}
            buttonClassName="bg-[#f0f9f8] text-[#0c2733] ring-1 ring-[#0c2733]/10"
            panelClassName="bg-white text-[#0c2733]"
            linkClassName="flex items-center justify-between border-b border-[#0c2733]/[0.07] py-4 text-[1.6rem] font-bold tracking-tight"
            footer={
              <div className="rounded-2xl bg-[#f0f9f8] p-5">
                <p className="flex items-center gap-2 text-[14px] font-semibold text-[#0f766e]">
                  <Clock className="size-4" aria-hidden="true" />
                  ორშ–პარ 10:00–20:00 · შაბ 10:00–16:00
                </p>
                <a
                  href="#booking"
                  className="mt-4 flex h-13 w-full items-center justify-center rounded-xl bg-[#0f766e] text-[15.5px] font-semibold text-white"
                >
                  ვიზიტის დაჯავშნა
                </a>
              </div>
            }
          />
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="relative overflow-hidden bg-[radial-gradient(55rem_28rem_at_90%_-5%,#d5f5ef_0%,transparent_65%),radial-gradient(40rem_24rem_at_-10%_100%,#e8f4fb_0%,transparent_60%)]">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-10 pb-16 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8 lg:pt-20 lg:pb-24">
            <div>
              <p className="fade-up inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-[#0f766e] shadow-[0_4px_16px_-6px_rgb(12_39_51/0.15)] ring-1 ring-[#0f766e]/15">
                <span className="size-1.5 rounded-full bg-[#14b8a6]" aria-hidden="true" />
                სტომატოლოგიური კლინიკა · საბურთალო
              </p>
              {/* No entrance animation on the headline: it is the largest thing on a phone screen and must paint at once. */}
              <h1 className="mt-6 text-[2.55rem] leading-[1.08] font-bold tracking-[-0.02em] text-balance text-[#0c2733] sm:text-[3.4rem] lg:text-[3.9rem]">
                ჯანსაღი ღიმილი <span className="text-[#0f766e]">მშვიდად</span> და გასაგებად
              </h1>
              <p className="fade-up mt-5 max-w-xl text-[17px] leading-relaxed text-pretty text-[#5b6b73]" style={delay(180)}>
                თანამედროვე სტომატოლოგია, სადაც ექიმი ყველაფერს აგიხსნით, ფასს მკურნალობამდე გაიგებთ და ვიზიტს რამდენიმე წამში დაჯავშნით.
              </p>
              <div className="fade-up mt-8 flex flex-col gap-3 sm:flex-row" style={delay(260)}>
                <a
                  href="#booking"
                  className="group inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-7 text-[16px] font-semibold text-white shadow-[0_16px_32px_-14px_#0f766e] transition hover:-translate-y-0.5 hover:bg-[#115e59]"
                >
                  ვიზიტის დაჯავშნა
                  <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
                <a
                  href="#services"
                  className="inline-flex h-14 items-center justify-center rounded-xl bg-white px-7 text-[16px] font-semibold text-[#0c2733] ring-1 ring-[#0c2733]/12 transition hover:ring-[#0f766e]/50"
                >
                  სერვისები და ფასები
                </a>
              </div>
              <ul className="fade-up mt-9 grid gap-3 text-[14.5px] text-[#3d5560] sm:grid-cols-3 sm:gap-4" style={delay(340)}>
                {['ფასი — მკურნალობამდე', 'სტერილური ინსტრუმენტები', 'შაბათსაც ვმუშაობთ'].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <BadgeCheck className="size-5 shrink-0 text-[#0f766e]" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="fade-up relative" style={delay(200)}>
              <div className="relative aspect-[5/4] overflow-hidden rounded-[1.75rem] bg-[#e6f4f2] shadow-[0_40px_80px_-40px_rgb(12_39_51/0.45)]">
                <Photo
                  src="dental/hero"
                  priority
                  alt="ექიმი პაციენტს მშვიდად ესაუბრება ნათელ კაბინეტში"
                  sizes="(min-width: 1024px) 34rem, 92vw"
                  className="size-full object-cover"
                />
              </div>
              <div className="float absolute -bottom-6 left-3 flex items-center gap-3 rounded-2xl bg-white p-3.5 pr-5 shadow-[0_20px_40px_-18px_rgb(12_39_51/0.35)] sm:-left-6">
                <span className="grid size-11 place-items-center rounded-xl bg-[#ccfbf1] text-[#0f766e]">
                  <CalendarCheck className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[12.5px] text-[#5b6b73]">უახლოესი თავისუფალი დრო</span>
                  <span className="flex items-center gap-2 text-[15px] font-bold">
                    <span className="relative flex size-2">
                      <span className="absolute inset-0 animate-ping rounded-full bg-[#22c55e] opacity-70" />
                      <span className="relative size-2 rounded-full bg-[#22c55e]" />
                    </span>
                    დღეს, 16:30
                  </span>
                </span>
              </div>
              <div
                className="float absolute -top-4 right-3 hidden items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-18px_rgb(12_39_51/0.35)] sm:flex lg:-right-5"
                style={{ animationDelay: '-2.5s' }}
              >
                <ShieldCheck className="size-5 text-[#0f766e]" aria-hidden="true" />
                <span className="text-[14px] font-semibold">სტერილური კაბინეტი</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Services ---------- */}
        <section id="services" className="bg-[#f6faf9] py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionTitle eyebrow="სერვისები და ფასები" title="ყველაფერი ერთ კლინიკაში" text="ფასები ლარშია. „დან“ ნიშნავს მინიმალურ ღირებულებას — ზუსტს კონსულტაციაზე გეტყვით." />
              <button
                type="button"
                data-reveal
                data-demo-action="whatsapp"
                className="group inline-flex min-h-11 shrink-0 items-center gap-2 text-left text-[15px] font-semibold text-[#0f766e]"
              >
                არ იცით, რა გჭირდებათ? მოგვწერეთ
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            </div>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {services.map((s, i) => (
                <li
                  key={s.name}
                  data-reveal
                  style={delay((i % 3) * 80)}
                  className="group relative flex flex-col rounded-[1.4rem] border border-[#0c2733]/[0.07] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#0f766e]/30 hover:shadow-[0_24px_48px_-28px_rgb(15_118_110/0.45)] sm:p-7"
                >
                  <div className="flex items-center gap-4 sm:block">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#e6f6f3] text-[#0f766e] transition duration-300 group-hover:bg-[#0f766e] group-hover:text-white sm:size-13">
                      {s.icon({ className: 'size-6' })}
                    </span>
                    <h3 className="text-[1.15rem] font-bold tracking-tight sm:mt-5 sm:text-[1.2rem]">{s.name}</h3>
                  </div>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#5b6b73] sm:mt-2">{s.text}</p>
                  <p className="mt-4 flex items-baseline gap-1.5 border-t border-dashed border-[#0c2733]/10 pt-4 sm:mt-6 sm:pt-5">
                    <span className="text-[1.75rem] leading-none font-bold tracking-tight text-[#0c2733]">{s.price}</span>
                    <span className="text-[15px] font-semibold text-[#0c2733]">
                      ₾{s.from ? <span className="text-[14px] font-normal text-[#5b6b73]">-დან</span> : null}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Doctors ---------- */}
        <section id="doctors" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <SectionTitle eyebrow="ჩვენი ექიმები" title="გაიცანით, ვინ იზრუნებს თქვენზე" text="ყოველ ექიმს თავისი მიმართულება აქვს — ასე თითოეულ პაციენტს საუკეთესო სპეციალისტი ხვდება." />
          </div>
          <ul className="no-scrollbar mx-auto mt-12 flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible lg:px-8">
            {doctors.map((d, i) => (
              <li key={d.name} data-reveal style={delay(i * 110)} className="group w-[78%] shrink-0 snap-center sm:w-[46%] md:w-auto">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#e6f4f2]">
                  <Photo src={d.photo} alt={d.alt} sizes="(min-width: 768px) 30vw, 78vw" className="size-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-[12.5px] font-semibold text-[#0f766e] backdrop-blur">
                    {d.role}
                  </span>
                </div>
                <h3 className="mt-4 text-[1.2rem] font-bold tracking-tight">{d.name}</h3>
                <p className="mt-1 text-[14.5px] text-[#5b6b73]">{d.focus}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Why us ---------- */}
        <section id="why" className="bg-[#0c2733] py-20 text-white sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
            <div>
              <div data-reveal className="max-w-xl">
                <Eyebrow light>რატომ სმაილ კლინიკა</Eyebrow>
                <h2 className="mt-3 text-[2rem] leading-[1.15] font-bold tracking-tight text-balance sm:text-[2.6rem]">აქ სტომატოლოგთან სიარული აღარ გეშინიათ</h2>
              </div>
              <div data-reveal style={delay(120)} className="relative mt-10 overflow-hidden rounded-[1.5rem]">
                <div className="aspect-[4/4.4] sm:aspect-[4/3]">
                  <Photo src="dental/clinic" alt="ნათელი, სუფთა სტომატოლოგიური კაბინეტი" sizes="(min-width: 1024px) 30rem, 92vw" className="zoom-in size-full object-cover" />
                </div>
                <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-4 text-[#0c2733] backdrop-blur sm:inset-x-4 sm:bottom-4">
                  <p className="text-[12.5px] font-semibold text-[#0f766e]">როგორ მიმდინარეობს პირველი ვიზიტი</p>
                  <ol className="mt-2.5 grid grid-cols-3 gap-2 text-[13px] leading-snug font-semibold">
                    {['ჯავშანი', 'გასინჯვა და სურათი', 'გეგმა ფასით'].map((s, i) => (
                      <li key={s} className="flex flex-col gap-1.5">
                        <span className="grid size-6 place-items-center rounded-full bg-[#0f766e] text-[11.5px] text-white">{i + 1}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
            <ul className="grid content-center gap-x-8 gap-y-9 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <li key={r.title} data-reveal style={delay((i % 2) * 100)} className="flex gap-4 sm:block">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#14b8a6]/15 text-[#5eead4] ring-1 ring-[#5eead4]/20">
                    <r.icon className="size-[22px]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[1.1rem] font-bold sm:mt-4">{r.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-white/65">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Example reviews (clearly marked as examples) ---------- */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <SectionTitle center eyebrow="პაციენტები" title="რას ამბობენ ჩვენზე" />
            <ul className="mt-12 grid gap-4 md:grid-cols-2 md:gap-6">
              {[
                ['ექიმმა ყველაფერი ეკრანზე მაჩვენა და ამიხსნა. პირველად არ მეშინოდა სტომატოლოგთან.', 'ნათია'],
                ['ფასი წინასწარ ვიცოდი და ბოლოს ზუსტად ის გადავიხადე. შაბათსაც მიმიღეს.', 'ლევანი'],
              ].map(([q, n], i) => (
                <li key={n} data-reveal style={delay(i * 110)} className="flex flex-col rounded-[1.4rem] border border-[#0c2733]/[0.08] bg-[#f6faf9] p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex gap-0.5 text-[#f59e0b]" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((k) => (
                        <Star key={k} className="size-4 fill-current" />
                      ))}
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-[#5b6b73] ring-1 ring-[#0c2733]/10">შეფასების მაგალითი</span>
                  </div>
                  <blockquote className="mt-5 flex-1 text-[17px] leading-relaxed text-[#0c2733]">„{q}“</blockquote>
                  <p className="mt-5 text-[14.5px] font-semibold text-[#5b6b73]">— {n}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="bg-[#f6faf9] py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
            <div>
              <SectionTitle eyebrow="ხშირი კითხვები" title="კითხვები, რომლებსაც ყველაზე ხშირად გვისვამენ" />
              <div data-reveal className="mt-8 hidden overflow-hidden rounded-[1.4rem] lg:block">
                <div className="aspect-[4/3]">
                  <Photo src="dental/consult" alt="ექიმი პაციენტს სურათს ეკრანზე უხსნის" sizes="26rem" className="size-full object-cover" />
                </div>
              </div>
            </div>
            <div data-reveal className="divide-y divide-[#0c2733]/[0.08] rounded-[1.4rem] border border-[#0c2733]/[0.08] bg-white px-5 sm:px-7">
              {faq.map((f, i) => (
                <details key={f.q} className="demo-acc group" open={i === 0}>
                  <summary className="flex min-h-16 items-center justify-between gap-4 py-4 text-[16.5px] font-semibold">
                    {f.q}
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e6f6f3] text-[#0f766e] transition group-open:bg-[#0f766e] group-open:text-white">
                      <Plus className="acc-icon size-[18px]" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="pr-10 pb-5 text-[15.5px] leading-relaxed text-[#5b6b73]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Booking ---------- */}
        <section id="booking" className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-8">
            <div className="order-2 lg:order-1">
              <SectionTitle eyebrow="კონტაქტი" title="გველოდებით საბურთალოზე" />
              <dl data-reveal className="mt-8 divide-y divide-[#0c2733]/[0.08] text-[15.5px]">
                {[
                  ['ორშაბათი – პარასკევი', '10:00 – 20:00'],
                  ['შაბათი', '10:00 – 16:00'],
                  ['კვირა', 'დასვენება'],
                ].map(([d, h]) => (
                  <div key={d} className="flex justify-between gap-4 py-3.5">
                    <dt className="text-[#5b6b73]">{d}</dt>
                    <dd className="font-semibold">{h}</dd>
                  </div>
                ))}
              </dl>
              <div data-reveal className="mt-6 grid gap-3 text-[15.5px]">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-[#0f766e]" aria-hidden="true" />
                  ვაჟა-ფშაველას გამზირი, საბურთალო
                </p>
                <button type="button" data-demo-action="call" className="flex items-center gap-3 text-left font-semibold transition hover:text-[#0f766e]">
                  <Phone className="size-5 shrink-0 text-[#0f766e]" aria-hidden="true" />
                  +995 5XX XX XX XX
                </button>
              </div>
              <div data-reveal className="mt-8 h-64 overflow-hidden rounded-[1.4rem] border border-[#0c2733]/[0.08] sm:h-72">
                <DemoMap
                  className="h-full"
                  label="სმაილ კლინიკა"
                  query="საბურთალო, თბილისი"
                  colors={{
                    land: '#eef5f4',
                    block: '#dde9e7',
                    road: '#ffffff',
                    park: '#cdeedd',
                    water: '#cfe8f3',
                    pin: '#0f766e',
                    pinText: '#ffffff',
                  }}
                />
              </div>
            </div>

            <div data-reveal className="order-1 lg:order-2">
              <form
                data-demo-form
                className="rounded-[1.75rem] bg-white p-6 shadow-[0_40px_80px_-40px_rgb(12_39_51/0.35)] ring-1 ring-[#0c2733]/[0.08] sm:p-8"
                aria-labelledby="booking-title"
              >
                <Eyebrow>ონლაინ ჯავშანი</Eyebrow>
                <h2 id="booking-title" className="mt-3 text-[1.75rem] leading-tight font-bold tracking-tight">
                  დაჯავშნეთ ვიზიტი
                </h2>
                <p className="mt-2 text-[15px] text-[#5b6b73]">აირჩიეთ სასურველი დრო — ადმინისტრატორი დაგიკავშირდებათ დასადასტურებლად.</p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-[14px] font-semibold">
                    სახელი
                    <input name="name" autoComplete="name" required placeholder="თქვენი სახელი" className={field} />
                  </label>
                  <label className="grid gap-1.5 text-[14px] font-semibold">
                    ტელეფონი
                    <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="5XX XX XX XX" className={field} />
                  </label>
                </div>

                <label className="mt-4 grid gap-1.5 text-[14px] font-semibold">
                  სერვისი
                  <span className="relative">
                    <select name="service" defaultValue="კონსულტაცია" className={`${field} appearance-none pr-11`}>
                      {services.map((s) => (
                        <option key={s.name}>{s.name}</option>
                      ))}
                      <option>ჯერ არ ვიცი — მირჩიეთ</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-[18px] -translate-y-1/2 text-[#5b6b73]" aria-hidden="true" />
                  </span>
                </label>

                <fieldset className="mt-5">
                  <legend className="text-[14px] font-semibold">დღე</legend>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {['დღეს', 'ხვალ', 'ზეგ', 'სხვა'].map((d, i) => (
                      <Slot key={d} name="day" value={d} defaultChecked={i === 1} />
                    ))}
                  </div>
                </fieldset>

                <fieldset className="mt-5">
                  <legend className="text-[14px] font-semibold">დრო</legend>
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

                <button
                  type="submit"
                  className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#0f766e] text-[16px] font-semibold text-white shadow-[0_16px_32px_-14px_#0f766e] transition hover:bg-[#115e59] active:scale-[0.99]"
                >
                  <CalendarCheck className="size-5" aria-hidden="true" />
                  ვიზიტის დაჯავშნა
                </button>
                <p className="mt-3 text-center text-[13px] text-[#5b6b73]">გადახდა — მხოლოდ ვიზიტზე, კლინიკაში.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#0c2733]/[0.07] bg-[#f6faf9]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-10 text-center md:flex-row md:justify-between md:text-left lg:px-8">
          <Logo />
          <p className="text-[13px] text-[#5b6b73]">
            © სმაილ კლინიკა ·{' '}
            <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              ფოტოები: Unsplash
            </a>
          </p>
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
