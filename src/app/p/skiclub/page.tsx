import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Noto_Sans_Georgian } from 'next/font/google'
import { preconnect } from 'react-dom'
import { ArrowRight, Clock, CloudSun, Gauge, Mail, MapPin, Phone, ShieldCheck, Star, UserRound, Wrench, Zap } from 'lucide-react'
import { offer } from '@/config/personal'
import { InstagramIcon, WhatsAppIcon } from '@/components/icons'
import { delay } from '@/components/ui'
import { DemoRuntime } from '@/components/demo/DemoRuntime'
import { CallBar, PersonalBar, RealMap } from '@/components/demo/kit'
import { MobileMenu } from '@/components/demo/MobileMenu'
import { OpenNow, type Hours } from '@/components/demo/OpenNow'
import { Unsplash } from '@/components/demo/Unsplash'
import { lesson } from './data'
import { Booking, GiftCard, Planner, Prices, SlopeSim } from './widgets'
import './ski.css'

// Variable width axis: the headings use it narrow, like the capitals on the club's own cover.
const sans = Noto_Sans_Georgian({
  subsets: ['georgian', 'latin'],
  variable: '--f-ski',
  display: 'swap',
  axes: ['wdth'],
})

const title = 'Ski Club Georgia — თხილამურისა და სნოუბორდის სკოლა თბილისში'
const description =
  'ისწავლე თხილამური და სნოუბორდი თბილისში, მოძრავ ტრასაზე, ინსტრუქტორთან ერთად. ყოველდღე 10:00–22:00, ნინო რამიშვილის 31ა. ბავშვები 4 წლიდან.'

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: '/p/skiclub' },
  openGraph: {
    type: 'website',
    locale: 'ka_GE',
    url: '/p/skiclub',
    title,
    description,
    images: [{ url: '/og/p-skiclub.jpg', width: 1200, height: 630, alt: 'Ski Club Georgia — საიტის დემო' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/p-skiclub.jpg'] },
}

export const viewport: Viewport = { themeColor: '#ffffff' }

/* ---------- The club's own facts (Google Maps, Facebook), in one place ---------- */

const biz = {
  name: 'Ski Club Georgia',
  phone: '551 33 22 66',
  email: 'skiclubgeorgia@gmail.com',
  instagram: 'skiclubgeo',
  street: 'ნინო რამიშვილის ქ. 31ა',
  mapQuery: 'Ski Club Georgia, Nino Ramishvili St 31a, Tbilisi',
  lat: 41.71229,
  lon: 44.76832,
  google: { score: '4.9', count: 31 },
  followers: '17 ათასი',
}
const hours: Hours = [{ days: [0, 1, 2, 3, 4, 5, 6], open: '10:00', close: '22:00' }]

const nav = [
  { href: '#slope', label: 'ტრასა' },
  { href: '#prices', label: 'ფასები' },
  { href: '#service', label: 'სერვისი' },
  { href: '#gift', label: 'სერტიფიკატი' },
  { href: '#contact', label: 'კონტაქტი' },
]

/* Photos: Unsplash, free licence. Page ids: gUXQrpuJ1kc, DumeSMuXgao, pd6Xgu0DhxI, F_XSwFbEV5c, 9l53r3K7PKU. Swap for the club's own. */
const photos = {
  hero: 'photo-1646297226339-febd1eaee532',
  ski: 'photo-1596473535762-ce7f43470748',
  board: 'photo-1647644768239-6e937d5e9743',
  kids: 'photo-1711066444066-c7edf6ee7092',
  service: 'photo-1552853662-8f707e1cb336',
}

/* What the owner sees when they tap a button that, on the real site, would call or message them. */
const notes = {
  call: { title: 'აქ კლიენტი დაგირეკავთ', text: `რეალურ საიტზე ამ ღილაკით კლიენტი ერთი შეხებით დარეკავს ${biz.phone}-ზე — ნომრის აკრეფა არ დასჭირდება.` },
  whatsapp: { title: 'აქ WhatsApp-ზე მოგწერენ', text: 'კლიენტს თქვენთან ჩატი გაეხსნება უკვე მზა ტექსტით: რომელი გაკვეთილი უნდა და როდის. თქვენ მხოლოდ პასუხობთ.' },
  book: { title: 'ჯავშანი პირდაპირ თქვენთან', text: 'სახელი, ტელეფონი, დღე და საათი თქვენს WhatsApp-ზე მოვა. დაადასტურებთ ერთი პასუხით.' },
  gift: { title: 'სერტიფიკატის შეკვეთა', text: 'კლიენტი ირჩევს სერტიფიკატს და წერს სახელს — შეკვეთა თქვენს WhatsApp-ზე მოვა. დეკემბერში ეს კარგი დამატებითი შემოსავალია.' },
  service: { title: 'სერვისის ჯავშანი', text: 'კლიენტი წერს, რა უნდა გაკეთდეს და როდის მოიტანს — მოთხოვნა თქვენს WhatsApp-ზე მოვა.' },
}

const why = [
  { icon: UserRound, title: 'ინსტრუქტორი გვერდით', text: 'მთაზე ინსტრუქტორი შორიდან გიყურებს. აქ ერთი ნაბიჯის მანძილზე დგას და შეცდომას მაშინვე გისწორებს.' },
  { icon: Gauge, title: 'რიგი და აწევა არ არის', text: 'ტრასა არ ჩერდება, ამიტომ მთელი 30 წუთი სრიალებ: არც საბაგირო, არც ლოდინი.' },
  { icon: CloudSun, title: 'ნებისმიერ ამინდში', text: 'ზამთარშიც და ზაფხულშიც, წვიმაშიც: დარბაზი ყოველდღე ღიაა 10:00-დან 22:00-მდე.' },
]

const programs = [
  { photo: photos.ski, focus: [0.5, 0.45] as [number, number], title: 'თხილამური', text: 'ბალანსი, დამუხრუჭება და მოხვევა — ნულიდან ლურჯ ტრასამდე.', alt: 'მოთხილამურე ნარინჯისფერ ქურთუკში ფერდობზე ეშვება' },
  { photo: photos.board, focus: [0.5, 0.5] as [number, number], title: 'სნოუბორდი', text: 'პირველი დგომიდან კანტზე მოხვევამდე. ფეხები ჯერ აქ გაიჩვიე, მთაზე კი უკვე ისიამოვნე.', alt: 'სნოუბორდისტი თოვლიან ფერდობზე ეშვება' },
  { photo: photos.kids, focus: [0.5, 0.5] as [number, number], title: 'ბავშვები 4 წლიდან', text: 'ნელ ტრასაზე, თამაშით და ყოველთვის ინსტრუქტორის ხელში.', alt: 'ინსტრუქტორი პატარა გოგონას თხილამურზე სრიალს ასწავლის' },
]

const service = [
  { name: 'კანტების ალესვა', price: '30' },
  { name: 'ცხელი ცვილი', price: '25' },
  { name: 'სრული სერვისი', note: 'ალესვა, ცვილი, ზედაპირი', price: '60' },
  { name: 'ზედაპირის ნაკაწრების აღდგენა', price: '20', from: true },
  { name: 'სამაგრების რეგულირება', price: '15' },
]

const faq = [
  {
    q: 'აღჭურვილობა უნდა მოვიტანო?',
    a: 'არა. თხილამური, სნოუბორდი, ბოტები და ჩაფხუტი ადგილზეა და გაკვეთილის ფასში შედის. საკუთარი თუ გაქვს, მოიტანე — ინსტრუქტორი სამაგრებს მოგირგებს.',
  },
  { q: 'რა ჩავიცვა?', a: 'კომფორტული სპორტული ტანსაცმელი და მაღალი წინდები. სათხილამურო ქურთუკი არ გჭირდება, დარბაზი თბილია.' },
  {
    q: 'ჰგავს ნამდვილ თოვლს?',
    a: 'ტრასის საფარი სპეციალურია და თოვლივით სრიალებს. ბალანსი, მოხვევა და დამუხრუჭება აქ ისე ისწავლება, რომ მთაზე პირდაპირ გამოგადგება.',
  },
  { q: 'რა ასაკიდან შეიძლება?', a: 'ბავშვებს 4 წლიდან ვიღებთ. ზედა ზღვარი არ გვაქვს — ბევრი პირველად 40 წლის შემდეგ დგება თხილამურზე.' },
  {
    q: 'რამდენ ხანს გრძელდება გაკვეთილი?',
    a: `${lesson.minutes} წუთი. ტრასა არ ჩერდება და მთელი დრო სრიალებ, ამიტომ დამწყებისთვის ეს საკმარისზე მეტია.`,
  },
  { q: 'მეგობართან ერთად შეიძლება?', a: 'კი: „ორნი ერთად“ — ერთი ინსტრუქტორი, ორი მოსწავლე, მონაცვლეობით. ფასი ორივესთვის 80 ₾-ია.' },
  { q: 'გაკვეთილის გადატანა შემიძლია?', a: 'კი. მოგვწერეთ ან დაგვირეკეთ გაკვეთილამდე 3 საათით ადრე და სხვა დროს შეგირჩევთ.' },
]

/* ---------- Small pieces ---------- */

function Mark({ className = 'size-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="19.5" fill="#0a1d37" />
      <circle cx="20" cy="20" r="16.4" fill="none" stroke="#5aa7f2" strokeWidth="1.3" />
      <path d="M8.5 26.5 16 17l4.2 5.2 3.3-3.7 8 8" fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m13.6 20 2.4-3 2.2 2.7" fill="none" stroke="#9fd0ff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Mark />
      <span className={`leading-none ${light ? 'text-white' : 'text-[#0a1d37]'}`}>
        <span className="ski-display block text-[1.3rem] tracking-[0.03em]">Ski Club</span>
        <span className={`mt-0.5 block text-[10px] font-semibold tracking-[0.34em] ${light ? 'text-white/60' : 'text-[#1f63d1]'}`}>GEORGIA</span>
      </span>
    </span>
  )
}

function Heading({ kicker, title, children, light = false, className = '' }: { kicker?: string; title: ReactNode; children?: ReactNode; light?: boolean; className?: string }) {
  return (
    <div data-reveal className={`max-w-2xl ${className}`}>
      {kicker ? <p className={`text-[14px] font-semibold ${light ? 'text-[#7cc0ff]' : 'text-[#1f63d1]'}`}>{kicker}</p> : null}
      <h2 className="ski-display mt-2 text-[clamp(2rem,8.4vw,3.4rem)] leading-[1.02] text-balance">{title}</h2>
      {children ? <p className={`mt-4 text-[16.5px] leading-relaxed text-pretty ${light ? 'text-white/70' : 'text-[#4b5d73]'}`}>{children}</p> : null}
    </div>
  )
}

const btnPrimary =
  'inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#1f63d1] px-7 text-[16px] font-semibold text-white shadow-[0_10px_24px_-12px_rgb(31_99_209/.9)] transition hover:bg-[#1a55b4] active:scale-[0.99]'
const btnSecondary =
  'inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-white px-7 text-[16px] font-semibold text-[#0a1d37] ring-1 ring-[#0a1d37]/12 transition hover:ring-[#0a1d37]/30'

export default function SkiClubDemo() {
  preconnect('https://images.unsplash.com')

  return (
    <div className={`demo-root demo-ski ${sans.variable} min-h-dvh bg-[#f7fafd] pb-[76px] font-[family-name:var(--f-ski)] text-[#0a1d37] md:pb-0`}>
      <PersonalBar name={biz.name} price={offer.price} time={offer.time} />

      <header className="ski-header sticky top-0 z-40 border-b border-[#0a1d37]/[0.06] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 lg:h-[4.5rem] lg:px-8">
          <a href="#top" aria-label={`${biz.name} — მთავარი`}>
            <Logo />
          </a>
          <nav className="hidden items-center gap-7 text-[15px] font-medium text-[#33465d] md:flex" aria-label="მთავარი მენიუ">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="transition hover:text-[#1f63d1]">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-5 md:flex">
            <button type="button" data-demo-action="call" className="hidden items-center gap-2 text-[14.5px] font-semibold whitespace-nowrap transition hover:text-[#1f63d1] lg:flex">
              <Phone className="size-4 text-[#1f63d1]" aria-hidden="true" />
              {biz.phone}
            </button>
            <a href="#booking" className="inline-flex h-11 items-center rounded-full bg-[#1f63d1] px-5 text-[14.5px] font-semibold text-white transition hover:bg-[#1a55b4]">
              ჯავშანი
            </a>
          </div>
          <MobileMenu
            links={[...nav, { href: '#booking', label: 'ჯავშანი' }]}
            top={<Logo />}
            buttonClassName="bg-[#eef4fb] text-[#0a1d37]"
            panelClassName="bg-white text-[#0a1d37]"
            linkClassName="ski-display flex items-center justify-between border-b border-[#0a1d37]/[0.07] py-4 text-[1.9rem]"
            footer={
              <div className="rounded-2xl bg-[#eef4fb] p-5">
                <p className="flex items-center gap-2 text-[14px] font-semibold">
                  <Clock className="size-4 text-[#1f63d1]" aria-hidden="true" />
                  ყოველდღე 10:00–22:00
                </p>
                <OpenNow hours={hours} className="mt-1.5 pl-6 text-[13.5px] text-[#4b5d73]" />
                <a href="#booking" className="mt-4 flex h-13 w-full items-center justify-center rounded-full bg-[#1f63d1] text-[15.5px] font-semibold text-white">
                  გაკვეთილის დაჯავშნა
                </a>
              </div>
            }
          />
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="relative overflow-hidden bg-[linear-gradient(180deg,#e6f0fb_0%,#f7fafd_78%)]">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-8 pb-14 sm:pt-12 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-12 lg:px-8 lg:pt-14 lg:pb-20">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13.5px] font-medium text-[#33465d] ring-1 ring-[#0a1d37]/[0.07]">
                <OpenNow hours={hours} />
              </p>
              {/* No entrance animation on the headline: it is the biggest thing on a phone and must paint at once. */}
              <h1 className="ski-display mt-5 text-[clamp(2.5rem,12.5vw,5rem)] leading-[0.95] text-balance lg:text-[clamp(3.6rem,5.6vw,5rem)]">
                შეხვდი სეზონს <span className="text-[#1f63d1]">მომზადებული</span>
              </h1>
              <p className="fade-up mt-6 max-w-xl text-[17.5px] leading-relaxed text-pretty text-[#3f5268]" style={delay(100)}>
                თხილამურისა და სნოუბორდის სკოლა თბილისში, მოძრავ ტრასაზე. ინსტრუქტორი გვერდით გიდგას, ტრასა შენს დონეზეა აწყობილი — და გუდაურში უკვე იცი, რას აკეთებ.
              </p>
              <div className="fade-up mt-8 grid gap-3 sm:flex" style={delay(180)}>
                <a href="#booking" className={`${btnPrimary} group`}>
                  გაკვეთილის დაჯავშნა
                  <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
                <button type="button" data-demo-action="whatsapp" className={btnSecondary}>
                  <WhatsAppIcon className="size-5 text-[#1f9d55]" />
                  მოგვწერე
                </button>
              </div>
              <dl className="fade-up mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-[#0a1d37]/[0.08] pt-6" style={delay(260)}>
                <div>
                  <dt className="sr-only">Google-ის შეფასება</dt>
                  <dd className="flex items-center gap-1 text-[1.5rem] leading-none font-bold">
                    {biz.google.score}
                    <Star className="size-[18px] fill-[#f5a524] text-[#f5a524]" aria-hidden="true" />
                  </dd>
                  <dd className="mt-1.5 text-[13px] leading-snug text-[#4b5d73]">Google, {biz.google.count} შეფასება</dd>
                </div>
                <div>
                  <dt className="sr-only">გამომწერი</dt>
                  <dd className="text-[1.5rem] leading-none font-bold">17K</dd>
                  <dd className="mt-1.5 text-[13px] leading-snug text-[#4b5d73]">გამომწერი Facebook-ზე</dd>
                </div>
                <div>
                  <dt className="sr-only">ასაკი</dt>
                  <dd className="text-[1.5rem] leading-none font-bold">4+</dd>
                  <dd className="mt-1.5 text-[13px] leading-snug text-[#4b5d73]">წლიდან, ბავშვებიც</dd>
                </div>
              </dl>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#dbe7f5] sm:aspect-[5/4] lg:aspect-[4/5]">
                <Unsplash
                  photo={photos.hero}
                  alt="მოთხილამურე ფირუზისფერ ქურთუკში თოვლიან ფერდობზე მოხვევას აკეთებს"
                  ratio={[4, 5]}
                  focus={[0.55, 0.5]}
                  sizes="(min-width: 1024px) 34rem, 92vw"
                  widths={[480, 720, 1000, 1400]}
                  priority
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div className="float absolute -bottom-5 left-4 max-w-[17rem] rounded-2xl bg-white p-4 shadow-[0_20px_40px_-20px_rgb(10_29_55/.45)] sm:left-6 sm:p-5" style={delay(300)}>
                <p className="text-[13px] font-medium text-[#4b5d73]">პირველი გაკვეთილი · {lesson.minutes} წთ</p>
                <p className="mt-1 text-[1.6rem] leading-none font-bold">{lesson.first} ₾</p>
                <p className="mt-2 text-[13px] leading-snug text-[#4b5d73]">აღჭურვილობა ფასში შედის</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- The moving slope ---------- */}
        <section id="slope" className="mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:px-8">
          <Heading kicker="როგორ მუშაობს" title="ტრასა მოძრაობს, შენ სრიალებ">
            ტრასა შენკენ მოდის, შენ კი ადგილზე სრიალებ — ინსტრუქტორი ყოველ მოძრაობას ახლოდან ხედავს. სცადე: შეცვალე სიჩქარე და დახრილობა.
          </Heading>
          <div data-reveal className="mt-10" style={delay(80)}>
            <SlopeSim />
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-3">
            {why.map((w, i) => (
              <li key={w.title} data-reveal style={delay(i * 80)} className="rounded-2xl bg-white p-6 ring-1 ring-[#0a1d37]/[0.07]">
                <span className="grid size-11 place-items-center rounded-xl bg-[#e6f0fb] text-[#1f63d1]">
                  <w.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[17.5px] font-bold">{w.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#4b5d73]">{w.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Programs and prices ---------- */}
        <section id="prices" className="border-y border-[#0a1d37]/[0.06] bg-white">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:px-8">
            <Heading kicker="პროგრამები და ფასები" title="ნულიდან — მთამდე">
              ყველა გაკვეთილი ინდივიდუალურია და გრძელდება {lesson.minutes} წუთი. თხილამური, სნოუბორდი, ბოტები და ჩაფხუტი ფასში შედის.
            </Heading>
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {programs.map((p, i) => (
                <li key={p.title} data-reveal style={delay(i * 90)} className="ski-shot group overflow-hidden rounded-[1.5rem] bg-[#f7fafd] ring-1 ring-[#0a1d37]/[0.07]">
                  <div className="aspect-[4/3] overflow-hidden bg-[#dbe7f5]">
                    <Unsplash photo={p.photo} alt={p.alt} ratio={[4, 3]} focus={p.focus} sizes="(min-width: 640px) 31vw, 92vw" widths={[400, 640, 900]} className="size-full object-cover" />
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="ski-display text-[1.6rem] leading-none">{p.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#4b5d73]">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-12">
              <h3 className="mb-4 text-[17px] font-bold">რამდენ გაკვეთილს იღებ?</h3>
              <Prices />
            </div>
          </div>
        </section>

        {/* ---------- How many lessons before the mountain ---------- */}
        <section id="plan" className="mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:px-8">
          <Heading kicker="სამი კითხვა" title="რამდენი გაკვეთილი გჭირდება მთამდე?">
            უპასუხე და გეტყვით, რამდენ გაკვეთილში ჩახვალ სასურველ ტრასაზე და რომელი პაკეტი გამოგივა იაფი.
          </Heading>
          <div data-reveal className="mt-10" style={delay(80)}>
            <Planner />
          </div>
        </section>

        {/* ---------- Booking ---------- */}
        <section id="booking" className="bg-[linear-gradient(180deg,#e6f0fb,#f7fafd)]">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
            <div>
              <Heading kicker="ონლაინ ჯავშანი" title="დაჯავშნე გაკვეთილი">
                აირჩიე დღე და საათი — დაგირეკავთ და დაგიდასტურებთ.
              </Heading>
              <ul data-reveal className="mt-8 grid gap-4 text-[15.5px] text-[#33465d]" style={delay(80)}>
                {['აღჭურვილობა ადგილზეა, მოდი სპორტული ტანსაცმლით', 'მოდი 10 წუთით ადრე, რომ ბოტები მოირგო', 'გადახდა ადგილზე: ბარათით ან ნაღდით'].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#1f63d1] text-white">
                      <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
                        <path d="m2.5 6.2 2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal className="min-w-0" style={delay(120)}>
              <Booking phone={biz.phone} />
            </div>
          </div>
        </section>

        {/* ---------- Ski service ---------- */}
        <section id="service" className="mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
            <div data-reveal className="ski-shot relative order-2 aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#dbe7f5] lg:order-1 lg:aspect-[4/5]">
              <Unsplash
                photo={photos.service}
                alt="თხილამურების რიგი სახელოსნოში"
                ratio={[4, 5]}
                sizes="(min-width: 1024px) 30rem, 92vw"
                widths={[480, 800, 1100]}
                className="absolute inset-0 size-full object-cover"
              />
              <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/92 px-3.5 py-1.5 text-[13px] font-semibold shadow-sm">
                <Wrench className="size-3.5 text-[#1f63d1]" aria-hidden="true" />
                მზადაა მეორე დღეს
              </span>
            </div>
            <div className="order-1 lg:order-2">
              <Heading kicker="სათხილამურო სერვისი" title="ნუ დაკარგავ დროს კურორტზე შეკეთებაში">
                მოიტანე თხილამური ან სნოუბორდი თბილისში — მთაზე წასვლამდე მოგიმზადებთ.
              </Heading>
              <ul data-reveal className="mt-8 divide-y divide-[#0a1d37]/[0.08] border-y border-[#0a1d37]/[0.08]" style={delay(80)}>
                {service.map((s) => (
                  <li key={s.name} className="flex items-baseline justify-between gap-4 py-3.5">
                    <span>
                      <span className="text-[16px] font-semibold">{s.name}</span>
                      {s.note ? <span className="block text-[13.5px] text-[#4b5d73]">{s.note}</span> : null}
                    </span>
                    <span className="shrink-0 text-[16.5px] font-bold whitespace-nowrap tabular-nums">
                      {s.price} ₾{s.from ? <span className="text-[13px] font-normal text-[#4b5d73]">-დან</span> : null}
                    </span>
                  </li>
                ))}
              </ul>
              <ul data-reveal className="mt-6 flex flex-wrap gap-2 text-[13.5px] font-semibold text-[#33465d]" style={delay(120)}>
                {[
                  { icon: Wrench, t: 'პროფესიონალური შეკეთება' },
                  { icon: ShieldCheck, t: 'უსაფრთხოება და ხარისხი' },
                  { icon: Zap, t: 'სწრაფი მომსახურება' },
                ].map((b) => (
                  <li key={b.t} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 ring-1 ring-[#0a1d37]/[0.08]">
                    <b.icon className="size-4 text-[#1f63d1]" aria-hidden="true" />
                    {b.t}
                  </li>
                ))}
              </ul>
              <button type="button" data-demo-action="service" className={`${btnPrimary} mt-8`}>
                სერვისის დაჯავშნა
              </button>
            </div>
          </div>
        </section>

        {/* ---------- Gift certificate ---------- */}
        <section id="gift" className="ski-snow relative overflow-hidden bg-[#0a1d37] text-white">
          <div className="relative mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:px-8">
            <Heading kicker="საახალწლო საჩუქარი" title="აჩუქე პირველი ჩასვლა" light>
              სერტიფიკატი გაკვეთილზე ან სერვისზე. აირჩიე, ჩაწერე სახელი და ნახე, როგორ გამოიყურება.
            </Heading>
            <div data-reveal className="mt-10" style={delay(80)}>
              <GiftCard />
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="mx-auto max-w-3xl px-5 py-20 sm:py-24 lg:px-8">
          <Heading title="ხშირი კითხვები" />
          <div data-reveal className="mt-8 divide-y divide-[#0a1d37]/[0.08] border-y border-[#0a1d37]/[0.08]" style={delay(80)}>
            {faq.map((f) => (
              <details key={f.q} className="demo-acc group">
                <summary className="flex items-center justify-between gap-6 py-5 text-[17px] font-semibold">
                  {f.q}
                  <span className="acc-icon grid size-8 shrink-0 place-items-center rounded-full bg-[#eef4fb] text-[#1f63d1]" aria-hidden="true">
                    <svg viewBox="0 0 12 12" className="size-3">
                      <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <p className="pb-5 text-[15.5px] leading-relaxed text-[#4b5d73]">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="border-t border-[#0a1d37]/[0.06] bg-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-20 sm:py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:px-8">
            <div>
              <Heading kicker="კონტაქტი" title="გელოდებით ტრასაზე" />
              <ul data-reveal className="mt-8 grid gap-5 text-[16px]" style={delay(80)}>
                <li className="flex gap-3.5">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-[#1f63d1]" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold">{biz.street}</span>
                    <span className="text-[14.5px] text-[#4b5d73]">თბილისი</span>
                  </span>
                </li>
                <li className="flex gap-3.5">
                  <Clock className="mt-0.5 size-5 shrink-0 text-[#1f63d1]" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold">ყოველდღე 10:00–22:00</span>
                    <OpenNow hours={hours} className="text-[14.5px] text-[#4b5d73]" />
                  </span>
                </li>
                <li className="flex gap-3.5">
                  <Phone className="mt-0.5 size-5 shrink-0 text-[#1f63d1]" aria-hidden="true" />
                  <button type="button" data-demo-action="call" className="font-semibold underline-offset-4 hover:underline">
                    {biz.phone}
                  </button>
                </li>
                <li className="flex gap-3.5">
                  <Mail className="mt-0.5 size-5 shrink-0 text-[#1f63d1]" aria-hidden="true" />
                  <a href={`mailto:${biz.email}`} className="font-semibold break-all underline-offset-4 hover:underline">
                    {biz.email}
                  </a>
                </li>
              </ul>
              <div data-reveal className="mt-8 grid gap-3 sm:flex" style={delay(120)}>
                <button type="button" data-demo-action="whatsapp" className={btnPrimary}>
                  <WhatsAppIcon className="size-5" />
                  WhatsApp
                </button>
                <a href={`https://www.instagram.com/${biz.instagram}/`} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                  <InstagramIcon className="size-5" />@{biz.instagram}
                </a>
              </div>
            </div>
            <div data-reveal style={delay(100)}>
              <RealMap
                lat={biz.lat}
                lon={biz.lon}
                label={biz.name}
                query={biz.mapQuery}
                className="h-[22rem] rounded-[1.75rem] text-[#0a1d37] ring-1 ring-[#0a1d37]/[0.08] lg:h-full lg:min-h-[26rem]"
                mapClassName="[filter:saturate(.7)_hue-rotate(-8deg)]"
                buttonClassName="bg-white text-[#0a1d37]"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0a1d37] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:flex-row sm:items-end sm:justify-between lg:px-8">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-white/60">თხილამურისა და სნოუბორდის სასწავლო სკოლა თბილისში. საყვარელი სპორტი — ნებისმიერ სეზონზე.</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[14.5px] text-white/75" aria-label="ქვედა მენიუ">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-8 items-center transition hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto max-w-6xl px-5 py-5 text-[13px] text-white/50 lg:px-8">© 2026 {biz.name}</p>
        </div>
      </footer>

      <CallBar className="bg-white/95 shadow-[0_-8px_24px_-12px_rgb(10_29_55/.25)] backdrop-blur" callClassName="bg-[#eef4fb] text-[#0a1d37]" whatsappClassName="bg-[#1f63d1] text-white" />
      <DemoRuntime
        demo={biz.name}
        notes={notes}
        cta="მინდა ეს საიტი"
        ctaMessage={`გამარჯობა! ${biz.name}-ის საიტის დემო ვნახე და მაინტერესებს`}
        ctaNote={`${offer.price}₾ · მზად ${offer.time} · დომეინი შედის`}
      />
    </div>
  )
}
