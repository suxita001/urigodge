import { ArrowDown, Check, Timer, Wallet } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import { asset, site } from '@/config/site'
import { Laptop, Phone } from '../mockups'
import { buttonStyles, Container, delay, WhatsAppButton } from '../ui'

const promises = ['წინასწარი გადახდის გარეშე', 'დომეინი და ჰოსტინგი შედის', 'ტელეფონზე მორგებული']

const [basic, pro] = site.pricing.sites

/** The demo projects that have screenshots: they take turns in the laptop and the phone. */
const slides = site.projects.filter((p) => p.image).slice(0, 4)

const slide = (i: number) => ({ '--i': i }) as CSSProperties

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-300px] left-1/2 -z-10 h-[760px] w-[1200px] -translate-x-1/2 bg-[radial-gradient(closest-side,var(--accent-soft),transparent)] lg:left-[30%]"
      />

      <Container className="grid items-center gap-14 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:grid-cols-[1.12fr_1fr] lg:gap-10 lg:pt-20 lg:pb-28">
        <div className="text-center lg:text-left">
          <p className="anim-fade inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3.5 py-1.5 text-[13px] font-medium text-muted shadow-[var(--shadow)] backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            ვებ-სტუდია პატარა ბიზნესებისთვის
          </p>

          <h1 className="anim-rise mt-7 text-[clamp(2.6rem,14vw,3.6rem)] leading-[1.04] font-bold tracking-[-0.03em] sm:text-7xl lg:text-[4.9rem]">
            <span className="block">საიტი</span>{' '}
            <span className="block">{basic.time}.</span>{' '}
            <span className="relative mt-1 inline-block whitespace-nowrap text-accent-text sm:mt-2">
              ურიგოდ.
              <svg
                viewBox="0 0 300 24"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute -bottom-[0.16em] left-0 h-[0.28em] w-full text-accent"
              >
                <path
                  className="scribble"
                  pathLength={1}
                  d="M3 17C60 7 140 3 297 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="anim-rise mx-auto mt-8 max-w-xl text-lg text-pretty text-muted sm:text-xl lg:mx-0" style={delay(120)}>
            ჩვენ ვაწყობთ, შენ ნახულობ მზა საიტს და <b className="font-semibold text-fg">{site.promise}</b>
          </p>

          <ul className="anim-rise mx-auto mt-7 grid max-w-md grid-cols-2 gap-3 text-left lg:mx-0" style={delay(180)}>
            {[basic, pro].map((s) => (
              <li key={s.id} className="rounded-2xl border border-line bg-card/80 p-3.5 shadow-[var(--shadow)] backdrop-blur sm:p-4">
                <p className="text-[13px] font-medium text-muted">{s.name}</p>
                <p className="mt-1 text-2xl font-bold tracking-tight sm:text-[1.7rem]">
                  {s.price}
                  <span className="ml-0.5 text-lg">₾</span>
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-semibold text-accent-text">
                  <Timer className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                  {s.time}
                </p>
              </li>
            ))}
          </ul>

          <div className="anim-rise mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start" style={delay(260)}>
            <WhatsAppButton className="h-14 px-7 text-base whitespace-nowrap" />
            <a href="#works" className={`${buttonStyles.secondary} group h-14 px-7 text-base whitespace-nowrap`}>
              ნახე ნამუშევრები
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          </div>

          <ul className="anim-rise mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted lg:justify-start" style={delay(340)}>
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-1.5">
                <Check className="size-4 text-accent-text" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </Container>
    </section>
  )
}

/** A laptop and a phone showing our demo sites; they change every 5 seconds (one picture when motion is reduced). */
/**
 * The first slide loads at once; the others only show after 5 s, and since they sit in view under the first one,
 * the browser would fetch them straight away, competing with the fonts. They carry data-src instead, and the
 * script in layout.tsx swaps it in once the page has loaded.
 */
function deferredSrc(i: number, src: string, srcSet?: string) {
  return i === 0 ? { src, srcSet } : { 'data-src': src, 'data-srcset': srcSet }
}

function HeroVisual() {
  return (
    <div aria-hidden="true" className="anim-fade relative mx-auto w-full max-w-xl pb-8 lg:max-w-none lg:pb-4" style={delay(300)}>
      <Laptop className="mx-auto w-[94%] lg:w-full">
        <div className="flex h-full flex-col bg-white">
          <div className="flex items-center gap-[0.9cqw] border-b border-black/5 bg-[#f3f3f4] px-[2cqw] py-[1.3cqw]">
            <span className="size-[1.25cqw] rounded-full bg-[#ff5f57]" />
            <span className="size-[1.25cqw] rounded-full bg-[#febc2e]" />
            <span className="size-[1.25cqw] rounded-full bg-[#28c840]" />
            <span className="relative mx-auto h-[3cqw] w-[34cqw] rounded-full bg-white text-[1.5cqw] text-[#555]">
              {slides.map((p, i) => (
                <span key={p.href} className={`${i ? 'hero-slide' : ''} absolute inset-0 grid place-items-center bg-white`} style={slide(i)}>
                  urigod.ge{p.href}
                </span>
              ))}
            </span>
            <span className="w-[4.5cqw]" />
          </div>
          <div className="relative min-h-0 flex-1 overflow-hidden">
            {slides.map((p, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={p.href}
                {...deferredSrc(i, asset(p.image), p.imageSmall ? `${asset(p.imageSmall)} 640w, ${asset(p.image)} 1100w` : undefined)}
                sizes="(min-width: 1024px) 600px, 92vw"
                alt=""
                fetchPriority={i === 0 ? 'high' : 'auto'}
                decoding="async"
                className={`${i ? 'hero-slide' : ''} absolute inset-0 size-full object-cover object-top`}
                style={slide(i)}
              />
            ))}
          </div>
        </div>
      </Laptop>

      <div className="absolute right-0 -bottom-2 w-[26%] max-w-[190px] min-w-[96px] sm:right-[1%]">
        <Phone>
          {slides.map((p, i) =>
            p.phone ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={p.href}
                {...deferredSrc(i, asset(p.phone))}
                alt=""
                decoding="async"
                className={`${i ? 'hero-slide' : ''} absolute inset-0 size-full bg-white object-cover object-top`}
                style={slide(i)}
              />
            ) : null,
          )}
        </Phone>
      </div>

      <Chip className="top-[6%] -left-2 lg:-left-6" d={0}>
        <span className="grid size-8 place-items-center rounded-xl bg-accent-soft text-accent-text">
          <Timer className="size-4" aria-hidden="true" />
        </span>
        მზადაა {basic.time}
      </Chip>
      <Chip className="bottom-[10%] left-[4%] lg:-left-4" d={1400}>
        <span className="grid size-8 place-items-center rounded-xl bg-[#16a34a]/12 text-[#15803d] dark:text-[#4ade80]">
          <Wallet className="size-4" aria-hidden="true" />
        </span>
        0₾ წინასწარ
      </Chip>
    </div>
  )
}

function Chip({ children, className, d }: { children: ReactNode; className: string; d: number }) {
  return (
    <div
      className={`floaty absolute z-20 hidden items-center gap-2.5 rounded-2xl border border-line bg-card/90 py-2.5 pr-4 pl-2.5 text-sm font-semibold shadow-[var(--shadow)] backdrop-blur sm:flex ${className}`}
      style={delay(d)}
    >
      {children}
    </div>
  )
}
