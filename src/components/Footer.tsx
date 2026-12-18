import Link from 'next/link'
import { Mail } from 'lucide-react'
import { Logo } from './Logo'
import { FacebookIcon, InstagramIcon, TiktokIcon, WhatsappIcon } from './icons'
import { site, whatsappLink } from '@/lib/site'

const columns = [
  {
    title: 'აღმოაჩინე',
    links: [
      ['/restaurants', 'რესტორნები'],
      ['/categories', 'კატეგორიები'],
      ['/offers', 'შეთავაზებები'],
      ['/blog', 'ბლოგი'],
      ['/favorites', 'რჩეულები'],
    ],
  },
  {
    title: 'რესტორნებისთვის',
    links: [
      ['/for-restaurants', 'რესტორნის დამატება'],
      ['/for-restaurants#how', 'როგორ მუშაობს'],
      ['/admin', 'მართვის პანელი'],
    ],
  },
  {
    title: 'Urigod',
    links: [
      ['/about', 'ჩვენ შესახებ'],
      ['/about#contact', 'კონტაქტი'],
      ['/terms', 'წესები და პირობები'],
      ['/privacy', 'კონფიდენციალურობა'],
    ],
  },
]

export function Footer() {
  const socials = [
    { href: site.social.instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: site.social.facebook, label: 'Facebook', Icon: FacebookIcon },
    { href: site.social.tiktok, label: 'TikTok', Icon: TiktokIcon },
  ].filter((s) => s.href)

  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="container-x grid grid-cols-1 gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-14">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">თბილისის რესტორნები, კაფეები და ბარები ერთ ადგილას: მენიუები ფასებით, სამუშაო საათები, შეთავაზებები და მაგიდის დაჯავშნა.</p>
          <ul className="mt-5 space-y-2 text-[0.9375rem]">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-ink-2 hover:text-accent">
                <Mail className="size-[18px]" aria-hidden="true" />
                {site.email}
              </a>
            </li>
            <li>
              <a href={whatsappLink('გამარჯობა!')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ink-2 hover:text-accent">
                <WhatsappIcon className="size-[18px]" />
                {site.whatsappLabel}
              </a>
            </li>
          </ul>
          {socials.length ? (
            <div className="mt-5 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-10 place-items-center rounded-full border border-line text-ink-2 hover:border-ink hover:text-ink">
                  <Icon className="size-[18px]" />
                </a>
              ))}
            </div>
          ) : null}
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="text-sm font-bold">{c.title}</h2>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              {c.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-muted transition hover:text-ink">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Urigod.ge · თბილისი</p>
          <p>ფასები და სამუშაო საათები ადგილზე შეიძლება განსხვავდებოდეს.</p>
        </div>
      </div>
    </footer>
  )
}

export function DemoBar() {
  return (
    <div className="bg-night text-[0.8125rem] text-white/85">
      <div className="container-x flex min-h-9 items-center justify-center gap-2 py-1.5 text-center">
        <span>
          საიტზე ჯერ სადემონსტრაციო რესტორნებიცაა — ისინი <span className="font-semibold text-white">„დემო“</span> ნიშნით არის მონიშნული.
        </span>
        <Link href="/about#demo" className="shrink-0 font-semibold text-white underline underline-offset-2 hover:no-underline">
          დაწვრილებით
        </Link>
      </div>
    </div>
  )
}
