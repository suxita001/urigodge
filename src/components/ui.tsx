import type { CSSProperties, ReactNode } from 'react'
import { whatsappLink } from '@/config/site'
import { WhatsAppIcon } from './icons'

/** ანიმაციის დაყოვნება (ms) სქროლზე გამოჩენისთვის. */
export function delay(ms: number): CSSProperties {
  return { '--d': `${ms}ms` } as CSSProperties
}

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  className = '',
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  className?: string
}) {
  return (
    <div data-reveal className={`max-w-2xl ${className}`}>
      <p className="flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.08em] text-accent-text uppercase">
        <span className="h-px w-6 bg-current" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-[clamp(1.6rem,8.4vw,1.9rem)] leading-[1.15] font-bold tracking-[-0.015em] text-balance sm:text-5xl sm:leading-[1.1]">
        {title}
      </h2>
      {lead ? <p className="mt-4 text-base text-pretty text-muted sm:text-lg">{lead}</p> : null}
    </div>
  )
}

const base =
  'inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold transition duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0'

export const buttonStyles = {
  primary: `${base} bg-accent text-[#111] shadow-[0_10px_28px_-10px_var(--accent)] hover:shadow-[0_16px_36px_-12px_var(--accent)]`,
  secondary: `${base} border border-line bg-card text-fg shadow-[var(--shadow)] hover:border-fg/20`,
}

export function WhatsAppButton({
  children = 'მოგვწერე WhatsApp-ზე',
  extra,
  className = '',
}: {
  children?: ReactNode
  extra?: string
  className?: string
}) {
  return (
    <a href={whatsappLink(extra)} target="_blank" rel="noopener noreferrer" className={`${buttonStyles.primary} ${className}`}>
      <WhatsAppIcon className="size-5" />
      {children}
    </a>
  )
}
