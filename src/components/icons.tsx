import { Beef, CakeSlice, Coffee, CookingPot, Fish, Flame, Hamburger, Leaf, Martini, Pizza, Salad, Shell, Soup, Wine, type LucideIcon } from 'lucide-react'

const collectionIcons: Record<string, LucideIcon> = { CookingPot, Pizza, Hamburger, Beef, Soup, Fish, Shell, Leaf, CakeSlice, Coffee, Wine, Martini, Salad, Flame }

export function CollectionIcon({ name, className = 'size-5' }: { name: string; className?: string }) {
  const Icon = collectionIcons[name] ?? CookingPot
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />
}

type SvgProps = { className?: string }

export const InstagramIcon = ({ className = 'size-5' }: SvgProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
)

export const FacebookIcon = ({ className = 'size-5' }: SvgProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3Z" />
  </svg>
)

export const TiktokIcon = ({ className = 'size-5' }: SvgProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v2.6c-1.4.1-2.6-.3-3.9-1.1v5.2c0 6.5-7.1 8.5-10 3.9-1.9-3-.7-8.2 5.4-8.4v2.7c-.5.1-1 .2-1.4.4-1.4.5-2.1 1.3-1.9 2.8.4 2.9 5.7 3.8 5.3-1.9V3h2.6Z" />
  </svg>
)

export const WhatsappIcon = ({ className = 'size-5' }: SvgProps) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.5-.6-2.5-1.5-.7-.6-1.2-1.4-1.4-1.7-.1-.2 0-.4.1-.5l.4-.4.2-.4v-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3Z" />
  </svg>
)
