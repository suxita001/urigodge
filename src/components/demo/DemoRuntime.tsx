'use client'

import { useEffect, useRef, useState } from 'react'
import { whatsappLink } from '@/config/site'
import { WhatsAppIcon } from '../icons'

const messages = {
  call: {
    title: 'აქ შენი ნომერი იქნება',
    text: 'შენს საიტზე ამ ღილაკით კლიენტი ერთი შეხებით დაგირეკავს — ნომრის აკრეფა არ დასჭირდება.',
  },
  whatsapp: {
    title: 'აქ შენი WhatsApp იქნება',
    text: 'კლიენტს პირდაპირ შენთან გაეხსნება ჩატი, უკვე მზა ტექსტით. შენ უბრალოდ პასუხობ.',
  },
  book: {
    title: 'ჯავშანი პირდაპირ შენთან',
    text: 'შენს საიტზე ჯავშნის მოთხოვნა პირდაპირ შენს WhatsApp-ზე ან ელ-ფოსტაზე მოვა.',
  },
} as const

type Note = { title: string; text: string }

/**
 * Everything a demo needs in the browser:
 * - buttons with data-demo-action="call|whatsapp|book" and forms with data-demo-form open a short note
 *   ("this is a demo, on your site this button calls you") with a link to order a site like this one;
 * - adds data-scrolled to <html> once the page is scrolled, so headers can turn solid.
 */
export function DemoRuntime({
  demo,
  notes,
  cta = 'მინდა ასეთი საიტი',
  ctaMessage,
  ctaNote,
}: {
  demo: string
  /** A personal demo's own notes (they talk to the owner: "your number"), and extra kinds such as "gift". */
  notes?: Record<string, Note>
  cta?: string
  ctaMessage?: string
  /** Small line under the button, e.g. the price. */
  ctaNote?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const [kind, setKind] = useState('call')
  const all: Record<string, Note> = { ...messages, ...notes }

  useEffect(() => {
    const kinds = { ...messages, ...notes }
    const open = (k: string | null) => {
      setKind(k && k in kinds ? k : 'book')
      ref.current?.showModal()
    }
    const onClick = (e: MouseEvent) => {
      // A link to an accordion item (e.g. a tour card → its details) also opens that item.
      const link = (e.target as Element | null)?.closest?.('a[href^="#"]')
      const target = link ? document.getElementById(link.getAttribute('href')!.slice(1)) : null
      if (target instanceof HTMLDetailsElement) target.open = true

      const el = (e.target as Element | null)?.closest?.('[data-demo-action]')
      if (!el) return
      e.preventDefault()
      open(el.getAttribute('data-demo-action'))
    }
    const onSubmit = (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement
      if (!form.matches('[data-demo-form]')) return
      e.preventDefault()
      open('book')
    }
    const root = document.documentElement
    const onScroll = () => root.toggleAttribute('data-scrolled', window.scrollY > 24)
    onScroll()
    document.addEventListener('click', onClick)
    document.addEventListener('submit', onSubmit)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('submit', onSubmit)
      window.removeEventListener('scroll', onScroll)
      root.removeAttribute('data-scrolled')
    }
  }, [notes])

  const m = all[kind] ?? all.book
  return (
    <dialog
      ref={ref}
      className="demo-dialog m-auto w-[min(92vw,24rem)] rounded-[1.75rem] bg-white p-0 font-sans text-[#111] shadow-2xl"
      aria-labelledby="demo-dialog-title"
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close()
      }}
    >
      <div className="p-6 sm:p-7">
        <p className="flex items-center gap-2 text-[12px] font-semibold tracking-wide text-[#c2410c]">
          <span className="size-1.5 rounded-full bg-[#ff5a1f]" aria-hidden="true" />
          ეს დემოა
        </p>
        <h2 id="demo-dialog-title" className="mt-3 text-xl leading-snug font-bold">
          {m.title}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-[#5c5a56]">{m.text}</p>
        <a
          href={whatsappLink(undefined, ctaMessage ?? `გამარჯობა! დემო „${demo}“ ვნახე და მსგავსი საიტი მაინტერესებს`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#ff5a1f] text-[15px] font-semibold text-[#111] transition hover:brightness-105"
        >
          <WhatsAppIcon className="size-5" />
          {cta}
        </a>
        {ctaNote ? <p className="mt-2.5 text-center text-[13px] text-[#5c5a56]">{ctaNote}</p> : null}
        <button
          type="button"
          onClick={() => ref.current?.close()}
          className="mt-2 h-11 w-full rounded-full text-[14px] font-medium text-[#5c5a56] transition hover:bg-black/5"
        >
          დემოს დათვალიერება გავაგრძელო
        </button>
      </div>
    </dialog>
  )
}
