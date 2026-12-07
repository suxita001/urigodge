import type { ReactNode } from 'react'
import { MapPin, Phone as PhoneIcon } from 'lucide-react'
import { WhatsAppIcon } from './icons'
import { demos, type DemoTheme } from './demos'

/*
 * მოწყობილობების მოკაპები და მათში ნაჩვენები დემო საიტები.
 * ყველაფერი HTML/CSS-ით არის დახატული (სურათების გარეშე), ამიტომ მკვეთრია ნებისმიერ ეკრანზე
 * და საიტის ჩატვირთვას არ ანელებს. ზომები cqw-შია: ეკრანის სიგანის 1% = 1cqw.
 */

export function Laptop({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative rounded-[1.6%/2.6%] bg-[#0d0d0f] p-[1.3%] shadow-[0_50px_100px_-40px_rgba(0,0,0,0.55)] ring-1 ring-black/10 dark:ring-white/12">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[0.6%/1%] bg-white [container-type:inline-size]">
          {children}
        </div>
      </div>
      <div className="relative left-1/2 h-[clamp(9px,2vw,18px)] w-[112%] -translate-x-1/2 rounded-b-[14px] bg-linear-to-b from-[#e6e6ea] to-[#a3a3aa] shadow-[0_24px_30px_-22px_rgba(0,0,0,0.55)] dark:from-[#4a4a50] dark:to-[#202024]">
        <div className="absolute left-1/2 top-0 h-[40%] w-[14%] -translate-x-1/2 rounded-b-[8px] bg-black/15" />
      </div>
    </div>
  )
}

export function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative rounded-[16%/7.6%] bg-[#0d0d0f] p-[3.6%] shadow-[0_40px_70px_-30px_rgba(0,0,0,0.6)] ring-1 ring-black/10 dark:ring-white/15 ${className}`}
    >
      <div className="relative aspect-[9/19] overflow-hidden rounded-[12.5%/5.9%] [container-type:inline-size]">
        <div className="absolute left-1/2 top-[1.7%] z-10 h-[3.2%] w-[31%] -translate-x-1/2 rounded-full bg-black" />
        {children}
      </div>
    </div>
  )
}

export function BrowserFrame({ domain, children }: { domain: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center gap-[0.9cqw] border-b border-black/5 bg-[#f3f3f4] px-[2cqw] py-[1.3cqw]">
        <span className="size-[1.25cqw] rounded-full bg-[#ff5f57]" />
        <span className="size-[1.25cqw] rounded-full bg-[#febc2e]" />
        <span className="size-[1.25cqw] rounded-full bg-[#28c840]" />
        <span className="mx-auto rounded-full bg-white px-[3cqw] py-[0.45cqw] text-[1.3cqw] text-[#555]">{domain}</span>
        <span className="w-[4.5cqw]" />
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  )
}

function Photo({ theme, className = '' }: { theme: DemoTheme; className?: string }) {
  const d = demos[theme]
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: d.photo }}>
      {theme === 'forest' ? (
        <>
          <div className="absolute right-[16%] top-[14%] aspect-square w-[15%] rounded-full bg-[#fff4d1]" />
          <div
            className="absolute inset-x-0 bottom-0 h-[72%] bg-[#4f7d56]"
            style={{ clipPath: 'polygon(0 52%, 20% 18%, 38% 46%, 62% 4%, 84% 40%, 100% 22%, 100% 100%, 0 100%)' }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-[46%] bg-[#2a4d30]"
            style={{ clipPath: 'polygon(0 38%, 28% 8%, 54% 44%, 78% 18%, 100% 48%, 100% 100%, 0 100%)' }}
          />
        </>
      ) : (
        <>
          <div className="absolute -right-[12%] -top-[14%] aspect-square w-[72%] rounded-full bg-white/25" />
          <div className="absolute -bottom-[20%] -left-[14%] aspect-square w-[62%] rounded-full bg-black/10" />
          <div className="absolute bottom-[12%] right-[12%] aspect-square w-[26%] rounded-full bg-white/30" />
        </>
      )}
    </div>
  )
}

/** დესკტოპის დემო საიტი (ლეპტოპში და ნამუშევრების ბარათებში). */
export function MiniSite({ theme }: { theme: DemoTheme }) {
  const d = demos[theme]
  return (
    <div className="flex h-full flex-col text-[1.45cqw] leading-tight" style={{ background: d.bg, color: d.fg }}>
      <div className="flex items-center justify-between px-[4cqw] pb-[1.8cqw] pt-[2.4cqw]">
        <div className="flex items-center gap-[1cqw] text-[1.75cqw] font-bold">
          <span className="size-[2.3cqw] rounded-[0.6cqw]" style={{ background: d.accent }} />
          {d.name}
        </div>
        <div className="flex items-center gap-[2.6cqw]">
          {d.links.map((l) => (
            <span key={l}>{l}</span>
          ))}
          <span className="rounded-full px-[1.8cqw] py-[0.8cqw] font-semibold text-white" style={{ background: d.accent }}>
            {d.cta}
          </span>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1.05fr_1fr] gap-[3.2cqw] px-[4cqw] pb-[2.4cqw]">
        <div className="flex flex-col justify-center">
          <span className="w-fit rounded-full px-[1.4cqw] py-[0.6cqw] text-[1.25cqw] font-semibold" style={{ background: d.soft }}>
            {d.kicker}
          </span>
          <div className="mt-[1.8cqw] text-[4cqw] font-bold leading-[1.08] tracking-[-0.02em] text-balance">{d.headline}</div>
          <div className="mt-[2cqw] space-y-[0.9cqw]">
            <div className="h-[0.9cqw] w-[92%] rounded-full" style={{ background: d.soft }} />
            <div className="h-[0.9cqw] w-[68%] rounded-full" style={{ background: d.soft }} />
          </div>
          <div className="mt-[2.6cqw] flex items-center gap-[1.2cqw]">
            <span className="flex items-center gap-[0.8cqw] rounded-full bg-[#0f7a4a] px-[1.8cqw] py-[1cqw] font-semibold text-white">
              <WhatsAppIcon className="size-[1.7cqw]" /> WhatsApp
            </span>
            <span className="rounded-full border px-[1.8cqw] py-[1cqw] font-semibold" style={{ borderColor: `${d.fg}33` }}>
              დარეკე
            </span>
          </div>
        </div>
        <Photo theme={theme} className="rounded-[1.8cqw]" />
      </div>

      <div className="grid grid-cols-3 gap-[1.6cqw] px-[4cqw] pb-[3cqw]">
        {d.services.map((s) => (
          <div key={s} className="flex items-center gap-[1cqw] rounded-[1.2cqw] px-[1.4cqw] py-[1.3cqw]" style={{ background: d.soft }}>
            <span className="size-[2.3cqw] shrink-0 rounded-full" style={{ background: d.accent }} />
            <span className="font-semibold">{s}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** ტელეფონის დემო საიტი (hero-ში). */
export function MiniPhoneSite({ theme }: { theme: DemoTheme }) {
  const d = demos[theme]
  return (
    <div className="relative flex h-full flex-col text-[4.2cqw] leading-tight" style={{ background: d.bg, color: d.fg }}>
      <div className="flex items-center justify-between px-[8cqw] pt-[4.6cqw] text-[3.6cqw] font-semibold">
        <span>9:41</span>
        <span className="block h-[2.6cqw] w-[5.4cqw] rounded-[0.9cqw] border-[0.5cqw] border-current" />
      </div>
      <div className="mt-[6cqw] flex items-center justify-between px-[6cqw]">
        <div className="flex items-center gap-[2cqw] text-[5cqw] font-bold">
          <span className="size-[5.6cqw] rounded-[1.6cqw]" style={{ background: d.accent }} />
          {d.name}
        </div>
        <div className="space-y-[1.2cqw]">
          <span className="block h-[0.8cqw] w-[5.5cqw] rounded-full bg-current" />
          <span className="block h-[0.8cqw] w-[5.5cqw] rounded-full bg-current" />
          <span className="block h-[0.8cqw] w-[3.6cqw] rounded-full bg-current" />
        </div>
      </div>
      <Photo theme={theme} className="mx-[5cqw] mt-[5cqw] h-[54cqw] shrink-0 rounded-[5cqw]" />
      <div className="px-[6cqw] pt-[5cqw]">
        <div className="text-[3.5cqw] font-semibold" style={{ color: d.accent }}>
          {d.kicker}
        </div>
        <div className="mt-[1.5cqw] text-[7.4cqw] font-bold leading-[1.1] tracking-[-0.02em]">{d.headline}</div>
      </div>
      <div className="mt-[5cqw] grid grid-cols-2 gap-[2.5cqw] px-[6cqw]">
        <span className="flex items-center justify-center gap-[1.6cqw] rounded-full py-[3cqw] font-semibold text-white" style={{ background: d.accent }}>
          <PhoneIcon className="size-[4cqw]" /> დარეკე
        </span>
        <span className="flex items-center justify-center gap-[1.6cqw] rounded-full border py-[3cqw] font-semibold" style={{ borderColor: `${d.fg}33` }}>
          <MapPin className="size-[4cqw]" /> რუკა
        </span>
      </div>
      <MiniMap className="mx-[5cqw] mb-[6cqw] mt-[5cqw] min-h-0 flex-1 rounded-[5cqw]" />
      <span className="absolute bottom-[9cqw] right-[8cqw] grid size-[12cqw] place-items-center rounded-full bg-[#25d366] text-white shadow-lg">
        <WhatsAppIcon className="size-[6.4cqw]" />
      </span>
    </div>
  )
}

/** პატარა "Google Maps" რუკა პინით. */
export function MiniMap({ className = '', pinClassName = 'w-[16%] max-w-12' }: { className?: string; pinClassName?: string }) {
  return (
    <div className={`relative overflow-hidden bg-[#e6ede3] ${className}`}>
      <div className="absolute left-[-10%] top-[40%] h-[9%] w-[130%] -rotate-12 bg-white" />
      <div className="absolute left-[58%] top-[-15%] h-[140%] w-[7%] rotate-[16deg] bg-white" />
      <div className="absolute left-[-5%] top-[74%] h-[5%] w-[70%] rotate-6 bg-white/80" />
      <div className="absolute bottom-[10%] right-[6%] h-[28%] w-[24%] rounded-[22%] bg-[#cde2c3]" />
      <div className="absolute left-[8%] top-[8%] h-[22%] w-[30%] rounded-[22%] bg-[#d6e3ee]" />
      <div className={`absolute left-[46%] top-[44%] -translate-x-1/2 -translate-y-full ${pinClassName}`}>
        <MapPin className="block h-auto w-full text-[#e5483b] drop-shadow" fill="currentColor" stroke="#fff" strokeWidth={1.5} />
      </div>
    </div>
  )
}
