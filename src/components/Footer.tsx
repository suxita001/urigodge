import { Mail, MapPin } from 'lucide-react'
import { site, whatsappLink } from '@/config/site'
import { nav } from './Header'
import { InstagramIcon, LogoMark, WhatsAppIcon } from './icons'
import { Container } from './ui'

export function Footer() {
  const c = site.contacts
  const contacts = [
    { icon: WhatsAppIcon, label: c.whatsappLabel, href: whatsappLink(), external: true },
    {
      icon: InstagramIcon,
      label: c.instagram ? `@${c.instagram}` : c.instagramLabel,
      href: c.instagram ? `https://instagram.com/${c.instagram}` : undefined,
      external: true,
    },
    { icon: Mail, label: c.email || c.emailLabel, href: c.email ? `mailto:${c.email}` : undefined, external: false },
    { icon: MapPin, label: c.city, href: undefined, external: false },
  ]

  return (
    <footer className="border-t border-line">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="#top" className="inline-flex items-center gap-2.5 text-base font-bold">
            <LogoMark className="size-9" />
            {site.name}
          </a>
          <p className="mt-4 max-w-xs text-sm text-muted">{site.slogan}</p>
          <p className="mt-2 max-w-xs text-sm text-muted">{site.tagline}.</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold">კონტაქტი</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {contacts.map(({ icon: Icon, label, href, external }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="inline-flex items-center gap-3 text-muted transition-colors hover:text-fg"
                  >
                    <Icon className="size-[18px] shrink-0" aria-hidden="true" />
                    {label}
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-3 text-muted">
                    <Icon className="size-[18px] shrink-0" aria-hidden="true" />
                    {label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold">გვერდზე</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-muted transition-colors hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>{c.city}</p>
      </Container>
    </footer>
  )
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="მოგვწერე WhatsApp-ზე"
      title="მოგვწერე WhatsApp-ზე"
      className="pulse-ring fixed right-4 bottom-4 z-50 isolate grid size-14 place-items-center rounded-full bg-wa text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.75)] transition duration-300 hover:scale-110 sm:right-6 sm:bottom-6 sm:size-16"
    >
      <WhatsAppIcon className="size-7 sm:size-8" />
    </a>
  )
}
