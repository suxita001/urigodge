import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Noto_Sans_Georgian } from "next/font/google";
import { preconnect } from "react-dom";
import {
  Clock,
  CloudSun,
  Mail,
  MapPin,
  Phone,
  Star,
  Timer,
  UserRound,
} from "lucide-react";
import { offer } from "@/config/personal";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { delay } from "@/components/ui";
import { DemoRuntime } from "@/components/demo/DemoRuntime";
import { CallBar, PersonalBar, RealMap } from "@/components/demo/kit";
import { MobileMenu } from "@/components/demo/MobileMenu";
import { OpenNow, type Hours } from "@/components/demo/OpenNow";
import { Unsplash } from "@/components/demo/Unsplash";
import { lesson } from "./data";
import { Prices, SlopeSim } from "./widgets";
import "./ski.css";

// Variable width axis: the headings use it narrow, like the capitals on the club's own cover.
const sans = Noto_Sans_Georgian({
  subsets: ["georgian", "latin"],
  variable: "--f-ski",
  display: "swap",
  axes: ["wdth"],
});

const title =
  "Ski Club Georgia — თხილამური და სნოუბორდი მოძრავ ტრასაზე, თბილისში";
const description =
  "თხილამური და სნოუბორდი მოძრავ ტრასაზე, ინსტრუქტორთან. ყოველდღე 10:00–22:00, ნინო რამიშვილის 31ა, თბილისი.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: "/p/skiclub" },
  openGraph: {
    type: "website",
    locale: "ka_GE",
    url: "/p/skiclub",
    title,
    description,
    images: [
      {
        url: "/og/p-skiclub.jpg",
        width: 1200,
        height: 630,
        alt: "Ski Club Georgia — საიტის დემო",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og/p-skiclub.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#070b12" };

/* ---------- The club's own facts (Google Maps, Facebook), in one place ---------- */

const biz = {
  name: "Ski Club Georgia",
  phone: "551 33 22 66",
  email: "skiclubgeorgia@gmail.com",
  instagram: "skiclubgeo",
  street: "ნინო რამიშვილის ქ. 31ა",
  mapQuery: "Ski Club Georgia, Nino Ramishvili St 31a, Tbilisi",
  lat: 41.71229,
  lon: 44.76832,
  google: { score: "4.9", count: 31 },
};
const hours: Hours = [
  { days: [0, 1, 2, 3, 4, 5, 6], open: "10:00", close: "22:00" },
];

const nav = [
  { href: "#slope", label: "ტრასა" },
  { href: "#programs", label: "პროგრამები" },
  { href: "#prices", label: "ფასები" },
  { href: "#service", label: "სერვისი" },
  { href: "#contact", label: "კონტაქტი" },
];

/* Photos: Unsplash, free licence. Page ids: gUXQrpuJ1kc, DumeSMuXgao, pd6Xgu0DhxI, F_XSwFbEV5c, 9l53r3K7PKU. Swap for the club's own. */
const photos = {
  hero: "photo-1646297226339-febd1eaee532",
  ski: "photo-1596473535762-ce7f43470748",
  board: "photo-1647644768239-6e937d5e9743",
  kids: "photo-1711066444066-c7edf6ee7092",
  service: "photo-1552853662-8f707e1cb336",
};

/* What the owner sees when they tap a button that, on the real site, would call or message them. */
const notes = {
  call: {
    title: "აქ კლიენტი დაგირეკავთ",
    text: `რეალურ საიტზე ამ ღილაკით კლიენტი ერთი შეხებით დარეკავს ${biz.phone}-ზე — ნომრის აკრეფა არ დასჭირდება.`,
  },
  whatsapp: {
    title: "აქ WhatsApp-ზე მოგწერენ",
    text: "კლიენტს თქვენთან ჩატი გაეხსნება უკვე მზა ტექსტით: რომელი გაკვეთილი უნდა და როდის. თქვენ მხოლოდ პასუხობთ.",
  },
  service: {
    title: "სერვისის მოთხოვნა",
    text: "კლიენტი წერს, რა უნდა გაკეთდეს და როდის მოიტანს — მოთხოვნა თქვენს WhatsApp-ზე მოვა.",
  },
};

const facts = [
  {
    value: biz.google.score,
    star: true,
    label: `Google · ${biz.google.count} შეფასება`,
  },
  { value: "17K", label: "Facebook" },
  { value: "10–22", label: "ყოველდღე" },
];

const perks = [
  { icon: UserRound, label: "ინსტრუქტორი გვერდით" },
  { icon: Timer, label: "ლოდინის გარეშე" },
  { icon: CloudSun, label: "ნებისმიერ ამინდში" },
];

const programs = [
  {
    photo: photos.ski,
    focus: [0.42, 0.5] as [number, number],
    title: "თხილამური",
    text: "დამწყებიდან — ტექნიკამდე",
    alt: "მოთხილამურე ნარინჯისფერ ქურთუკში ფერდობზე ეშვება",
  },
  {
    photo: photos.board,
    focus: [0.5, 0.5] as [number, number],
    title: "სნოუბორდი",
    text: "პირველი დგომიდან — კანტამდე",
    alt: "სნოუბორდისტი თოვლიან ფერდობზე ეშვება",
  },
  {
    photo: photos.kids,
    focus: [0.5, 0.5] as [number, number],
    title: "ბავშვები",
    text: "4–12 წელი, თამაშით",
    alt: "ინსტრუქტორი პატარა გოგონას თხილამურზე სრიალს ასწავლის",
  },
];

const service = [
  { name: "კანტების ალესვა", price: "30" },
  { name: "ცხელი ცვილი", price: "25" },
  { name: "სრული სერვისი", price: "60" },
  { name: "ზედაპირის აღდგენა", price: "20", from: true },
  { name: "სამაგრების რეგულირება", price: "15" },
];

const faq = [
  {
    q: "აღჭურვილობა უნდა მოვიტანო?",
    a: "არა. თხილამური, სნოუბორდი, ბოტები და ჩაფხუტი ადგილზეა და ფასში შედის.",
  },
  {
    q: "რა ჩავიცვა?",
    a: "სპორტული ტანსაცმელი და მაღალი წინდები. დარბაზი თბილია.",
  },
  {
    q: "ჰგავს ნამდვილ თოვლს?",
    a: "საფარი თოვლივით სრიალებს: ბალანსი, მოხვევა და დამუხრუჭება მთაზე პირდაპირ გამოგადგება.",
  },
  { q: "რა ასაკიდან შეიძლება?", a: "4 წლიდან. ზედა ზღვარი არ არის." },
  {
    q: "რამდენ ხანს გრძელდება გაკვეთილი?",
    a: `${lesson.minutes} წუთი. ტრასა არ ჩერდება, ამიტომ მთელი დრო სრიალებ.`,
  },
];

/* ---------- Small pieces ---------- */

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="size-10" aria-hidden="true">
        <circle
          cx="20"
          cy="20"
          r="19"
          fill="#0f1726"
          stroke="#2563eb"
          strokeWidth="1.6"
        />
        <path
          d="M8.5 26.5 16 17l4.2 5.2 3.3-3.7 8 8"
          fill="none"
          stroke="#fff"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="m13.6 20 2.4-3 2.2 2.7"
          fill="none"
          stroke="#7cb7ff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="leading-none text-white">
        <span className="ski-display block text-[1.3rem] tracking-[0.03em]">
          Ski Club
        </span>
        <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.34em] text-white/55">
          GEORGIA
        </span>
      </span>
    </span>
  );
}

function Heading({
  title,
  sub,
  dark = false,
  className = "",
}: {
  title: ReactNode;
  sub?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div data-reveal className={`max-w-2xl ${className}`}>
      <h2 className="ski-display text-[clamp(2.5rem,10vw,4.25rem)] leading-[0.96] text-balance">
        {title}
      </h2>
      {sub ? (
        <p
          className={`mt-4 text-[17px] leading-relaxed text-pretty ${dark ? "text-white/65" : "text-[#5b6676]"}`}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}

const btnAccent =
  "inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-[#2563eb] px-7 text-[16px] font-semibold text-white transition hover:bg-[#1d4ed8] active:scale-[0.99]";
const btnGlass =
  "inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-white/10 px-7 text-[16px] font-semibold text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/15";
const btnInk =
  "inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-[#0b111c] px-7 text-[16px] font-semibold text-white transition hover:bg-[#1c2636] active:scale-[0.99]";

export default function SkiClubDemo() {
  preconnect("https://images.unsplash.com");

  return (
    <div
      className={`demo-root demo-ski ${sans.variable} min-h-dvh bg-[#070b12] pb-[76px] font-[family-name:var(--f-ski)] text-[#0b111c] md:pb-0`}
    >
      <PersonalBar name={biz.name} price={offer.price} time={offer.time} />

      <header className="ski-header sticky top-0 z-40 bg-[#070b12] text-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 lg:h-[4.5rem] lg:px-8">
          <a href="#top" aria-label={`${biz.name} — მთავარი`}>
            <Logo />
          </a>
          <nav
            className="hidden items-center gap-6 text-[14.5px] font-medium text-white/70 md:flex lg:gap-8"
            aria-label="მთავარი მენიუ"
          >
            {nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="transition hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-6 md:flex">
            <button
              type="button"
              data-demo-action="call"
              className="hidden items-center gap-2 text-[14.5px] font-semibold whitespace-nowrap text-white/85 transition hover:text-white lg:flex"
            >
              <Phone className="size-4" aria-hidden="true" />
              {biz.phone}
            </button>
            <button
              type="button"
              data-demo-action="whatsapp"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#2563eb] px-5 text-[14.5px] font-semibold transition hover:bg-[#1d4ed8]"
            >
              <WhatsAppIcon className="hidden size-[18px] lg:block" />
              მოგვწერე
            </button>
          </div>
          <MobileMenu
            links={nav}
            top={<Logo />}
            buttonClassName="bg-white/10 text-white"
            panelClassName="bg-[#070b12] text-white"
            linkClassName="ski-display flex items-center justify-between border-b border-white/10 py-4 text-[2rem]"
            footer={
              <div className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
                <p className="flex items-center gap-2 text-[14px] font-semibold">
                  <Clock className="size-4 text-[#7cb7ff]" aria-hidden="true" />
                  ყოველდღე 10:00–22:00
                </p>
                <OpenNow
                  hours={hours}
                  className="mt-1.5 pl-6 text-[13.5px] text-white/60"
                />
                <button
                  type="button"
                  data-demo-action="whatsapp"
                  className="mt-4 flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#2563eb] text-[15.5px] font-semibold text-white"
                >
                  <WhatsAppIcon className="size-5" />
                  მოგვწერე WhatsApp-ზე
                </button>
              </div>
            }
          />
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero: the photo on the right (on top on phones), the words on the left ---------- */}
        <section className="relative bg-[#070b12] text-white lg:grid lg:min-h-[min(calc(100svh-7rem),48rem)] lg:grid-cols-2">
          <div className="relative aspect-[4/5] max-h-[34rem] w-full overflow-hidden sm:aspect-[4/3] lg:order-2 lg:aspect-auto lg:max-h-none">
            <Unsplash
              photo={photos.hero}
              alt="მოთხილამურე ფირუზისფერ ქურთუკში თოვლიან ფერდობზე მოხვევას აკეთებს"
              ratio={[4, 5]}
              focus={[0.52, 0.5]}
              sizes="(min-width: 1024px) 50vw, 100vw"
              widths={[480, 750, 1000, 1400]}
              priority
              className="absolute inset-0 size-full object-cover"
            />
            {/* Fades the photo into the dark page: down on phones, left on desktop */}
            <div
              className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,#070b12_8%,transparent)] lg:inset-y-0 lg:right-auto lg:left-0 lg:h-auto lg:w-40 lg:bg-[linear-gradient(90deg,#070b12,transparent)]"
              aria-hidden="true"
            />
          </div>

          <div className="relative -mt-32 px-5 pb-14 sm:-mt-40 sm:px-8 lg:order-1 lg:mt-0 lg:flex lg:flex-col lg:justify-center lg:py-16 lg:pr-12 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))]">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13.5px] font-medium text-white/85 ring-1 ring-white/15 backdrop-blur">
              <OpenNow hours={hours} />
            </p>
            {/* No entrance animation on the headline: it is the biggest thing on a phone and must paint at once. */}
            <h1 className="ski-display mt-5 text-[clamp(2.4rem,12.2vw,4.5rem)] leading-[0.94] break-words lg:text-[clamp(3.4rem,5vw,4.6rem)]">
              შეხვდი სეზონს{" "}
              <span className="block text-[#7cb7ff]">მომზადებული</span>
            </h1>
            <p
              className="fade-up mt-5 max-w-md text-[17.5px] leading-relaxed text-white/70"
              style={delay(100)}
            >
              თხილამური და სნოუბორდი მოძრავ ტრასაზე. თბილისში, მთელი წელი.
            </p>
            <div className="fade-up mt-8 grid gap-3 sm:flex" style={delay(180)}>
              <button
                type="button"
                data-demo-action="whatsapp"
                className={btnAccent}
              >
                <WhatsAppIcon className="size-5" />
                მოგვწერე WhatsApp-ზე
              </button>
              <button
                type="button"
                data-demo-action="call"
                className={btnGlass}
              >
                <Phone className="size-[18px]" aria-hidden="true" />
                დაგვირეკე
              </button>
            </div>
            <dl
              className="fade-up mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/12 pt-6"
              style={delay(260)}
            >
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse gap-1.5">
                  <dt className="text-[13px] leading-snug text-white/55">
                    {f.label}
                  </dt>
                  <dd className="flex items-center gap-1 text-[1.6rem] leading-none font-bold tabular-nums">
                    {f.value}
                    {f.star ? (
                      <Star
                        className="size-[17px] fill-[#f5b301] text-[#f5b301]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- The moving slope ---------- */}
        <section
          id="slope"
          className="border-t border-white/[0.06] bg-[#070b12] text-white"
        >
          <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
            <Heading
              title="მოძრავი ტრასა"
              sub="ტრასა მოძრაობს, შენ ადგილზე სრიალებ. სცადე:"
              dark
            />
            <div data-reveal className="mt-10" style={delay(80)}>
              <SlopeSim />
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {perks.map((p, i) => (
                <li
                  key={p.label}
                  data-reveal
                  style={delay(i * 70)}
                  className="flex items-center gap-3.5 rounded-2xl bg-white/[0.04] px-5 py-4 ring-1 ring-white/[0.08]"
                >
                  <p.icon
                    className="size-5 shrink-0 text-[#7cb7ff]"
                    aria-hidden="true"
                  />
                  <span className="text-[15.5px] font-semibold">{p.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Programs ---------- */}
        <section id="programs" className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
            <Heading title="პროგრამები" sub="ყველა გაკვეთილი ინდივიდუალურია." />
            <ul className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
              {programs.map((p, i) => (
                <li
                  key={p.title}
                  data-reveal
                  style={delay(i * 90)}
                  className="ski-shot relative aspect-[4/5] w-[78%] shrink-0 snap-start overflow-hidden rounded-[1.5rem] bg-[#dfe5ec] sm:w-auto"
                >
                  <Unsplash
                    photo={p.photo}
                    alt={p.alt}
                    ratio={[4, 5]}
                    focus={p.focus}
                    sizes="(min-width: 640px) 31vw, 78vw"
                    widths={[400, 640, 900]}
                    className="absolute inset-0 size-full object-cover"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgb(7_11_18/.85),transparent)]"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <h3 className="ski-display text-[2.1rem] leading-none">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-[15px] text-white/80">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Prices ---------- */}
        <section id="prices" className="bg-[#f3f5f8]">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:px-8">
            <Heading
              title="ფასები"
              sub="თხილამური ან სნოუბორდი. აღჭურვილობა ფასში შედის."
            />
            <div data-reveal className="mt-10" style={delay(80)}>
              <Prices />
            </div>
          </div>
        </section>

        {/* ---------- Ski service ---------- */}
        <section id="service" className="bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-28 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
            <div
              data-reveal
              className="ski-shot relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-[#dfe5ec] lg:aspect-[4/5]"
            >
              <Unsplash
                photo={photos.service}
                alt="თხილამურების რიგი სახელოსნოში"
                ratio={[4, 5]}
                sizes="(min-width: 1024px) 34rem, 92vw"
                widths={[480, 800, 1100]}
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div>
              <Heading
                title="სათხილამურო სერვისი"
                sub="პროფესიონალური შეკეთება — სანამ მთაზე წახვალ."
              />
              <ul
                data-reveal
                className="mt-8 divide-y divide-[#0b111c]/[0.08] border-y border-[#0b111c]/[0.08]"
                style={delay(80)}
              >
                {service.map((s) => (
                  <li
                    key={s.name}
                    className="flex items-baseline justify-between gap-4 py-4"
                  >
                    <span className="text-[16.5px] font-semibold">
                      {s.name}
                    </span>
                    <span className="shrink-0 text-[16.5px] font-bold whitespace-nowrap tabular-nums">
                      {s.from ? (
                        <span className="mr-1 text-[13px] font-normal text-[#5b6676]">
                          -დან
                        </span>
                      ) : null}
                      {s.price} ₾
                    </span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                data-demo-action="service"
                className={`${btnInk} mt-8`}
              >
                სერვისზე მოგვწერე
              </button>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="bg-[#f3f5f8]">
          <div className="mx-auto max-w-3xl px-5 py-20 sm:py-28 lg:px-8">
            <Heading title="კითხვები" />
            <div
              data-reveal
              className="mt-8 divide-y divide-[#0b111c]/[0.08] border-y border-[#0b111c]/[0.08]"
              style={delay(80)}
            >
              {faq.map((f) => (
                <details key={f.q} className="demo-acc group">
                  <summary className="flex items-center justify-between gap-6 py-5 text-[17px] font-semibold">
                    {f.q}
                    <span
                      className="acc-icon grid size-8 shrink-0 place-items-center rounded-full bg-white text-[#0b111c] ring-1 ring-[#0b111c]/10"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 12 12" className="size-3">
                        <path
                          d="M6 1.5v9M1.5 6h9"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </summary>
                  <p className="pb-5 text-[16px] leading-relaxed text-[#5b6676]">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="bg-[#070b12] text-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-28 lg:grid-cols-[1fr_1.2fr] lg:gap-14 lg:px-8">
            <div>
              <Heading title="გელოდებით" dark />
              <ul
                data-reveal
                className="mt-8 grid gap-5 text-[16px]"
                style={delay(80)}
              >
                <li className="flex gap-3.5">
                  <MapPin
                    className="mt-0.5 size-5 shrink-0 text-[#7cb7ff]"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block font-semibold">{biz.street}</span>
                    <span className="text-[14.5px] text-white/55">თბილისი</span>
                  </span>
                </li>
                <li className="flex gap-3.5">
                  <Clock
                    className="mt-0.5 size-5 shrink-0 text-[#7cb7ff]"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block font-semibold">
                      ყოველდღე 10:00–22:00
                    </span>
                    <OpenNow
                      hours={hours}
                      className="text-[14.5px] text-white/55"
                    />
                  </span>
                </li>
                <li className="flex gap-3.5">
                  <Phone
                    className="mt-0.5 size-5 shrink-0 text-[#7cb7ff]"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    data-demo-action="call"
                    className="font-semibold underline-offset-4 hover:underline"
                  >
                    {biz.phone}
                  </button>
                </li>
                <li className="flex gap-3.5">
                  <Mail
                    className="mt-0.5 size-5 shrink-0 text-[#7cb7ff]"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${biz.email}`}
                    className="font-semibold break-all underline-offset-4 hover:underline"
                  >
                    {biz.email}
                  </a>
                </li>
              </ul>
              <div
                data-reveal
                className="mt-9 grid gap-3 sm:flex"
                style={delay(120)}
              >
                <button
                  type="button"
                  data-demo-action="whatsapp"
                  className={btnAccent}
                >
                  <WhatsAppIcon className="size-5" />
                  WhatsApp
                </button>
                <a
                  href={`https://www.instagram.com/${biz.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnGlass}
                >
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
                className="h-[22rem] rounded-[1.75rem] bg-[#0f1726] text-white ring-1 ring-white/10 lg:h-full lg:min-h-[26rem]"
                mapClassName="[filter:invert(.92)_hue-rotate(180deg)_saturate(.55)_brightness(.95)]"
                buttonClassName="bg-white text-[#0b111c]"
                creditClassName="text-white/70 [text-shadow:0_0_3px_#000]"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] bg-[#070b12] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <Logo />
          <nav
            className="flex flex-wrap gap-x-6 gap-y-1 text-[14.5px] text-white/65"
            aria-label="ქვედა მენიუ"
          >
            {nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="inline-flex min-h-8 items-center transition hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <p className="text-[13px] text-white/45">© 2026 {biz.name}</p>
        </div>
      </footer>

      <CallBar
        className="border-t border-white/10 bg-[#070b12]/95 backdrop-blur"
        callClassName="bg-white/10 text-white"
        whatsappClassName="bg-[#2563eb] text-white"
      />
      <DemoRuntime
        demo={biz.name}
        notes={notes}
        cta="მინდა ეს საიტი"
        ctaMessage={`გამარჯობა! ${biz.name}-ის საიტის დემო ვნახე და მაინტერესებს`}
        ctaNote={`${offer.price}₾ · მზად ${offer.time} · დომეინი შედის`}
      />
    </div>
  );
}
