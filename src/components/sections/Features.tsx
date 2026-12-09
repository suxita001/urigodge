import { Phone, Search, Zap } from 'lucide-react'
import type { ReactNode } from 'react'
import { site } from '@/config/site'
import { WhatsAppIcon } from '../icons'
import { MiniMap } from '../mockups'
import { Container, delay, SectionHeading } from '../ui'

export function Features() {
  const features: { title: string; text: string; visual: ReactNode }[] = [
    {
      title: 'თანამედროვე დიზაინი',
      text: 'სუფთა და ლამაზი დიზაინი, შენს ბიზნესზე და ფერებზე მორგებული. არა შაბლონი.',
      visual: <DesignVisual />,
    },
    {
      title: 'ტელეფონზე მორგება',
      text: 'შენი კლიენტები საიტს ძირითადად ტელეფონიდან ნახავენ, ამიტომ ჯერ ტელეფონისთვის ვაწყობთ.',
      visual: <MobileVisual />,
    },
    {
      title: 'WhatsApp და დარეკვის ღილაკები',
      text: 'კლიენტი ერთი შეხებით მოგწერს ან დაგირეკავს, ნომრის კოპირების გარეშე.',
      visual: <ChatVisual />,
    },
    {
      title: 'Google Maps',
      text: 'შენი მისამართი რუკაზე, რომ კლიენტმა მარშრუტი ერთი შეხებით ნახოს.',
      visual: <MiniMap className="h-full w-full" pinClassName="w-9" />,
    },
    {
      title: 'Google-ში მოძებნადობა',
      text: 'ტექნიკურად სწორად აწყობილი საიტი, რომელსაც Google კარგად კითხულობს და აჩვენებს.',
      visual: <SearchVisual />,
    },
    {
      title: 'სწრაფი ჩატვირთვა',
      text: 'საიტი სწრაფად იხსნება, ნელ მობილურ ინტერნეტზეც. კლიენტი ლოდინით არ იღლება.',
      visual: <SpeedVisual />,
    },
  ]

  return (
    <section id="features" className="border-y border-line bg-bg-2 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="საიტში რა შედის"
          title="ყველაფერი, რაც კარგ საიტს სჭირდება"
          lead="არა უბრალოდ ლამაზი გვერდი, არამედ ინსტრუმენტი, რომელიც კლიენტს შენთან დაკავშირებას უადვილებს."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <article
              key={f.title}
              data-reveal
              style={delay((i % 3) * 90)}
              className="spot group flex min-w-0 flex-col rounded-3xl border border-line bg-card p-3 shadow-[var(--shadow)] transition duration-300 hover:-translate-y-1 hover:border-accent/30"
            >
              <div aria-hidden="true" className="relative h-44 overflow-hidden rounded-2xl border border-line bg-bg">
                {f.visual}
              </div>
              <div className="px-3 pt-5 pb-4">
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

function DesignVisual() {
  const swatches = ['#ff5a1f', '#111111', '#9c4632', '#0b6b6f', '#e9e4da']
  return (
    <div className="flex h-full items-center justify-center gap-6 px-6">
      <div className="text-6xl font-bold tracking-tight transition-transform duration-500 group-hover:scale-110">Აა</div>
      <div className="grid grid-cols-3 gap-2">
        {swatches.map((c, i) => (
          <span
            key={c}
            className="size-9 rounded-full ring-1 ring-black/10 transition-transform duration-500 group-hover:-translate-y-1 dark:ring-white/15"
            style={{ background: c, transitionDelay: `${i * 50}ms` }}
          />
        ))}
        <span className="grid size-9 place-items-center rounded-full border border-dashed border-muted/60 text-lg text-muted">+</span>
      </div>
    </div>
  )
}

function MobileVisual() {
  return (
    <div className="flex h-full items-end justify-center gap-4 pt-6">
      <div className="h-[88%] w-24 rounded-t-[1.4rem] border-x-[5px] border-t-[5px] border-[#111] bg-white p-2 transition-transform duration-500 group-hover:-translate-y-2 dark:border-[#2a2a2e]">
        <div className="mx-auto h-1.5 w-8 rounded-full bg-[#111]" />
        <div className="mt-2 h-10 rounded-lg bg-linear-to-br from-accent/70 to-accent" />
        <div className="mt-2 h-1.5 w-full rounded-full bg-black/10" />
        <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-black/10" />
        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          <div className="h-4 rounded-full bg-[#111]" />
          <div className="h-4 rounded-full border border-black/15" />
        </div>
      </div>
      <div className="mb-[-2px] h-[62%] w-40 rounded-t-xl border-x-4 border-t-4 border-[#111] bg-white p-2 opacity-70 transition-transform duration-500 group-hover:translate-y-1 dark:border-[#2a2a2e]">
        <div className="flex gap-2">
          <div className="h-10 flex-1 rounded-md bg-linear-to-br from-accent/50 to-accent/80" />
          <div className="flex-1 space-y-1.5 pt-1">
            <div className="h-1.5 rounded-full bg-black/10" />
            <div className="h-1.5 w-3/4 rounded-full bg-black/10" />
          </div>
        </div>
      </div>
    </div>
  )
}

function ChatVisual() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 px-6">
      <div className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-[#d9fdd3] px-3.5 py-2.5 text-sm text-[#111] shadow-sm transition-transform duration-500 group-hover:-translate-y-1">
        {site.contacts.whatsappMessage}
        <span className="ml-2 align-bottom text-[11px] text-[#4a5a4c]">10:24 ✓✓</span>
      </div>
      <div className="flex gap-2.5">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#0f7a4a] px-4 py-2 text-sm font-semibold text-white">
          <WhatsAppIcon className="size-4" /> მოწერა
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-sm font-semibold text-bg">
          <Phone className="size-4" /> დარეკვა
        </span>
      </div>
    </div>
  )
}

function SearchVisual() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 px-5">
      <div className="flex items-center gap-2.5 rounded-full border border-line bg-card px-4 py-2.5 text-sm text-muted shadow-sm">
        <Search className="size-4 shrink-0" />
        სალონი ჩემთან ახლოს
      </div>
      <div className="rounded-xl px-2 transition-transform duration-500 group-hover:translate-x-1">
        <div className="text-xs text-muted">shenisaloni.ge</div>
        <div className="mt-0.5 text-[15px] font-semibold text-[#1a0dab] dark:text-[#8ab4f8]">შენი სალონი — სერვისები და ჯავშანი</div>
        <div className="mt-1.5 h-1.5 w-11/12 rounded-full bg-fg/10" />
        <div className="mt-1 h-1.5 w-2/3 rounded-full bg-fg/10" />
      </div>
    </div>
  )
}

function SpeedVisual() {
  return (
    <div className="flex h-full flex-col justify-center gap-4 px-6">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-2xl bg-accent-soft text-accent-text">
          <Zap className="size-5" fill="currentColor" />
        </span>
        <div className="text-sm font-semibold">გვერდი ჩაიტვირთა</div>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-fg/8">
        <div className="speed-bar h-full rounded-full bg-linear-to-r from-accent/60 to-accent" />
      </div>
      <div className="flex gap-2">
        <div className="h-12 flex-1 rounded-xl bg-fg/6" />
        <div className="h-12 flex-1 rounded-xl bg-fg/6" />
        <div className="h-12 flex-1 rounded-xl bg-fg/6" />
      </div>
    </div>
  )
}
