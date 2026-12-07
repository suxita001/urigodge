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
          lead="ქვემოთ დემო პროექტებია. თითოეულს შენი ბიზნესის ფერებით, ფოტოებით და ტექსტით ავაწყობ."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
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

function ProjectCard({ project }: { project: Project }) {
  const p = project
  const theme = (p.theme in demos ? p.theme : 'rose') as DemoTheme
  const body = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-bg [container-type:inline-size]">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset(p.image)}
            alt={`${p.title} — ${p.category}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div aria-hidden="true" className="h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <BrowserFrame domain={demos[theme].domain}>
              <MiniSite theme={theme} />
            </BrowserFrame>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-4 px-3 pt-4 pb-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-lg font-semibold">{p.category}</h3>
          {p.demo ? (
            <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent-text">დემო პროექტი</span>
          ) : (
            <p className="w-full text-sm text-muted">{p.title}</p>
          )}
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-[#111]">
          <ArrowUpRight className="size-[18px]" aria-hidden="true" />
        </span>
      </div>
    </>
  )

  const cls =
    'spot group block rounded-[1.75rem] border border-line bg-card p-2.5 shadow-[var(--shadow)] transition duration-300 hover:-translate-y-1 hover:border-accent/30'

  return p.href ? (
    <a href={p.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  )
}
