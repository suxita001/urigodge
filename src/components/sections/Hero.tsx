import { ArrowDown, Check, MapPin, MessageCircle, Smartphone, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { startingPrice } from '@/config/site'
import { BrowserFrame, Laptop, MiniPhoneSite, MiniSite, Phone } from '../mockups'
import { demos } from '../demos'
import { buttonStyles, Container, delay, WhatsAppButton } from '../ui'

const promises = ['დემო 48 საათში', 'წინასწარი გადახდის გარეშე', 'ტელეფონზე მორგებული']

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-280px] left-1/2 -z-10 h-[720px] w-[1100px] -translate-x-1/2 bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]"
      />

      <Container className="pt-14 text-center sm:pt-20 lg:pt-24">
        <p
          className="anim-fade inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3.5 py-1.5 text-[13px] font-medium text-muted shadow-[var(--shadow)] backdrop-blur"
        >
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative size-2 rounded-full bg-accent" />
          </span>
          საიტები პატარა ბიზნესებისთვის<span className="hidden sm:inline"> · საქართველო</span>
        </p>

        <h1 className="anim-rise mx-auto mt-7 max-w-4xl text-[clamp(2rem,10.4vw,2.55rem)] leading-[1.08] font-bold tracking-[-0.025em] text-balance sm:text-6xl lg:text-[5.25rem] lg:leading-[1.04]">
          საიტი შენი ბიზნესისთვის<span className="hidden sm:inline">{' '}—</span>{' '}
          <span className="relative inline-block whitespace-nowrap text-accent-text">
            48 საათში
            <svg
              viewBox="0 0 300 24"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute -bottom-[0.18em] left-0 h-[0.28em] w-full text-accent"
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

        <p className="anim-rise mx-auto mt-7 max-w-2xl text-lg font-medium text-balance text-fg sm:text-xl" style={delay(120)}>
          თანამედროვე საიტები პატარა ბიზნესებისთვის <span className="whitespace-nowrap">{startingPrice}₾-დან.</span>
        </p>
        <p className="anim-rise mx-auto mt-3 max-w-xl text-base text-pretty text-muted sm:text-lg" style={delay(180)}>
          ჯერ ნახე უფასო დემო — გადაიხდი მხოლოდ თუ მოგეწონება.
        </p>

        <div className="anim-rise mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center" style={delay(260)}>
          <WhatsAppButton className="h-14 px-7 text-base" />
          <a href="#works" className={`${buttonStyles.secondary} group h-14 px-7 text-base`}>
            ნახე ნამუშევრები
            <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
          </a>
        </div>

        <ul className="anim-rise mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted" style={delay(340)}>
          {promises.map((p) => (
            <li key={p} className="flex items-center gap-1.5">
              <Check className="size-4 text-accent-text" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </Container>

      <HeroVisual />
    </section>
  )
}

function Chip({ icon: Icon, label, tone, className, d }: { icon: LucideIcon; label: string; tone: string; className: string; d: number }) {
  return (
    <div
      className={`floaty absolute z-20 hidden items-center gap-2.5 rounded-2xl border border-line bg-card/90 py-2.5 pr-4 pl-2.5 text-sm font-semibold shadow-[var(--shadow)] backdrop-blur sm:flex ${className}`}
      style={delay(d)}
    >
      <span className={`grid size-8 place-items-center rounded-xl ${tone}`}>
        <Icon className="size-4" aria-hidden="true" />
      </span>
      {label}
    </div>
  )
}

function HeroVisual() {
  return (
    <div aria-hidden="true" className="anim-fade relative mx-auto mt-14 max-w-5xl px-5 pb-16 sm:mt-20 sm:px-8 sm:pb-24" style={delay(380)}>
      <div className="relative">
        <Laptop className="mx-auto w-[92%] sm:w-[84%]">
          <BrowserFrame domain={demos.rose.domain}>
            <MiniSite theme="rose" />
          </BrowserFrame>
        </Laptop>

        <div className="floaty absolute right-0 -bottom-6 w-[27%] max-w-[240px] min-w-[104px] sm:right-[2%] sm:-bottom-10" style={delay(600)}>
          <Phone>
            <MiniPhoneSite theme="coffee" />
          </Phone>
        </div>

        <Chip icon={MessageCircle} label="WhatsApp ღილაკი" tone="bg-wa/15 text-[#0f7a4a] dark:text-wa" className="top-[9%] -left-3" d={0} />
        <Chip icon={MapPin} label="Google Maps" tone="bg-accent-soft text-accent-text" className="bottom-[16%] left-[2%]" d={900} />
        <Chip icon={Zap} label="სწრაფი ჩატვირთვა" tone="bg-accent-soft text-accent-text" className="top-[-4%] right-[8%]" d={1600} />
        <Chip icon={Smartphone} label="ტელეფონზე მორგებული" tone="bg-fg/8 text-fg" className="-bottom-4 left-[30%]" d={2300} />
      </div>
    </div>
  )
}
