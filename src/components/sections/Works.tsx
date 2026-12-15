import { ArrowUpRight } from 'lucide-react'
import { asset, site, type Project } from '@/config/site'
import { demos, type DemoTheme } from '../demos'
import { BrowserFrame, MiniSite } from '../mockups'
import { Container, delay, SectionHeading } from '../ui'

export function Works() {
  return (
    <section id="works" className="border-y border-line bg-bg-2 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="ნამუშევრები"
          title="ასე შეიძლება გამოიყურებოდეს შენი საიტი"
          lead="4 დემო საიტი სხვადასხვა ბიზნესისთვის — გახსენი და ტელეფონზეც ნახე. შენსას შენი ფოტოებით, ფასებით და ტექსტით ავაწყობთ."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {site.projects.map((p, i) => (
            <div key={`${p.category}-${i}`} data-reveal style={delay((i % 2) * 110)}>
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

/** What the browser bar shows: our own address for the demos, the site's host for real projects. */
function domainOf(p: Project, theme: DemoTheme) {
  if (!p.href) return demos[theme].domain
  if (p.href.startsWith('/')) return `urigod.ge${p.href}`
  try {
    return new URL(p.href).hostname.replace(/^www\./, '')
  } catch {
    return demos[theme].domain
  }
}

function ProjectCard({ project }: { project: Project }) {
  const p = project
  const theme = (p.theme in demos ? p.theme : 'rose') as DemoTheme
  const alt = `${p.title} — საიტის სქრინშოტი`

  const body = (
    <>
      <div className={`relative ${p.phone ? 'pb-3' : ''}`}>
        {/* Desktop screenshot in a browser window. A tall shot pans down slowly on hover. */}
        <div className="overflow-hidden rounded-2xl border border-line bg-bg">
          {p.image ? (
            <>
              <div className="flex items-center gap-1.5 border-b border-black/5 bg-[#f3f3f4] px-3 py-2" aria-hidden="true">
                <span className="size-2 rounded-full bg-[#ff5f57]" />
                <span className="size-2 rounded-full bg-[#febc2e]" />
                <span className="size-2 rounded-full bg-[#28c840]" />
                <span className="mx-auto max-w-[70%] truncate rounded-full bg-white px-3 py-0.5 text-[11px] text-[#555]">{domainOf(p, theme)}</span>
                <span className="w-6" />
              </div>
              <div className="aspect-[16/10] overflow-hidden bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {/* data-src: filled in after the page has loaded (script in layout.tsx), so these never compete with the hero. */}
                <img
                  data-src={asset(p.image)}
                  data-srcset={p.imageSmall ? `${asset(p.imageSmall)} 640w, ${asset(p.image)} 1100w` : undefined}
                  sizes="(min-width: 1024px) 560px, (min-width: 640px) 46vw, 92vw"
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover object-top transition-[object-position] duration-[3.5s] ease-in-out group-hover:object-bottom"
                />
              </div>
            </>
          ) : (
            <div aria-hidden="true" className="aspect-[16/10] [container-type:inline-size]">
              <div className="h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                <BrowserFrame domain={domainOf(p, theme)}>
                  <MiniSite theme={theme} />
                </BrowserFrame>
              </div>
            </div>
          )}
        </div>

        {/* The same site on a phone, overlapping the corner. */}
        {p.phone ? (
          <div className="absolute right-3 bottom-0 w-[23%] max-w-[8.5rem] rounded-[1.15rem] bg-[#0b0b0c] p-[3px] shadow-[0_18px_40px_-14px_rgb(0_0_0/0.55)] ring-1 ring-white/10 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 sm:right-4">
            <div className="relative aspect-[390/844] overflow-hidden rounded-[0.95rem] bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img data-src={asset(p.phone)} alt="" loading="lazy" decoding="async" className="size-full object-cover object-top" />
              <span className="absolute top-1 left-1/2 h-1.5 w-[34%] -translate-x-1/2 rounded-full bg-[#0b0b0c]" aria-hidden="true" />
            </div>
          </div>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-4 px-3 pt-4 pb-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h3 className="text-lg font-semibold">{p.title}</h3>
            {p.demo ? <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent-text">დემო</span> : null}
          </div>
          <p className="mt-0.5 text-sm text-muted">{p.category}</p>
        </div>
        <span className="flex shrink-0 items-center gap-2 text-sm font-semibold">
          {p.href ? <span className="hidden sm:inline">ნახვა</span> : null}
          <span className="grid size-10 place-items-center rounded-full border border-line transition duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-[#111]">
            <ArrowUpRight className="size-[18px]" aria-hidden="true" />
          </span>
        </span>
      </div>
    </>
  )

  const cls =
    'spot group block rounded-[1.75rem] border border-line bg-card p-2.5 shadow-[var(--shadow)] transition duration-300 hover:-translate-y-1 hover:border-accent/30'

  if (!p.href) return <div className={cls}>{body}</div>
  // Our own demo pages open in the same tab (the back button returns here); other sites in a new one.
  const internal = p.href.startsWith('/')
  return (
    <a
      href={internal ? asset(p.href) : p.href}
      {...(internal ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
      className={cls}
    >
      {body}
    </a>
  )
}
