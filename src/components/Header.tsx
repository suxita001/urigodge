import { Moon, Sun } from 'lucide-react'
import { site, whatsappLink } from '@/config/site'
import { LogoMark, WhatsAppIcon } from './icons'

export const nav = [
  { href: '#services', label: 'სერვისები' },
  { href: '#works', label: 'საიტები' },
  { href: '#motion', label: 'მოუშენი' },
  { href: '#process', label: 'პროცესი' },
  { href: '#pricing', label: 'ფასები' },
  { href: '#faq', label: 'კითხვები' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/75 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-5 sm:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-2.5 text-[15px] font-bold tracking-tight">
          <LogoMark className="size-8 shrink-0" />
          <span className="truncate">{site.name}</span>
        </a>

        <nav aria-label="მთავარი მენიუ" className="ml-auto hidden items-center lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-card hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-3">
          <button
            type="button"
            data-theme-toggle
            aria-label="ღია / მუქი რეჟიმი"
            title="ღია / მუქი რეჟიმი"
            className="grid size-11 place-items-center rounded-full border border-line text-fg transition hover:bg-card hover:shadow-[var(--shadow)]"
          >
            <Moon className="size-[18px] dark:hidden" aria-hidden="true" />
            <Sun className="hidden size-[18px] dark:block" aria-hidden="true" />
          </button>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-fg px-4 text-sm font-semibold text-bg transition hover:-translate-y-0.5 hover:opacity-90"
          >
            <WhatsAppIcon className="size-4" />
            მოგვწერე
          </a>
        </div>
      </div>
    </header>
  )
}
