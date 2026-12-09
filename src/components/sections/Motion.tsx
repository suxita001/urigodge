import { Pause, Play } from 'lucide-react'
import { asset, site, type ReelSample } from '@/config/site'
import { cafePosts, isReelId, Reel } from '../reels'
import { Container, delay, SectionHeading, WhatsAppButton } from '../ui'

const { motion, posts } = site.pricing

/** How wide one reel is on screen: a swipeable row on phones, four columns on wide screens. */
const reelSizes = '(min-width: 1024px) 250px, (min-width: 640px) 40vw, 68vw'
const postSizes = '(min-width: 1024px) 240px, (min-width: 640px) 30vw, 72vw'

/* Swipeable on phones (the next card peeks in), a plain grid from lg up. */
const row =
  'flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto pb-2 [scrollbar-width:none] sm:scroll-px-8 [&::-webkit-scrollbar]:hidden'

export function Motion() {
  const reels = site.reels as readonly ReelSample[]

  return (
    <section id="motion" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow={motion.name}
          title="ვიდეოები, რომლებიც სქროლს აჩერებს"
          lead={`Reels, Stories და TikTok — შენი ბრენდის ფერებით. ქვემოთ ნიმუშებია, აწყობილი ჩვენს დემო ბრენდებზე. ერთი ვიდეო — ${motion.price}₾.`}
        />
      </Container>

      <div className="mx-auto mt-12 max-w-6xl lg:px-8">
        <ul data-reel-group className={`${row} px-5 sm:px-8 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0`}>
          {reels.map((r, i) => (
            <li
              key={`${r.title}-${i}`}
              data-reveal
              style={delay(i * 90)}
              className="w-[68vw] max-w-[17rem] shrink-0 snap-start sm:w-[40vw] lg:w-auto lg:max-w-none"
            >
              <ReelCard sample={r} />
            </li>
          ))}
        </ul>
      </div>

      <Container>
        <div data-reveal className="mt-10 flex flex-col items-start gap-5 rounded-3xl border border-line bg-card p-6 shadow-[var(--shadow)] sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <p className="max-w-xl text-[15px] text-pretty text-muted sm:text-base">
            <span className="block text-lg font-semibold text-fg">გინდა ასეთი ვიდეო შენი ბრენდისთვის?</span>
            პირველს {motion.time} ნახავ, უფასოდ. თითოეულ ვიდეოზე {motion.revisions} რევიზია შედის.
          </p>
          <WhatsAppButton extra={`(${motion.name})`} className="w-full shrink-0 sm:w-auto">
            შეუკვეთე ვიდეო
          </WhatsAppButton>
        </div>

        <div id="posts" className="mt-24 grid scroll-mt-24 gap-10 lg:mt-28 lg:grid-cols-[0.9fr_2fr] lg:items-center lg:gap-12">
          <div data-reveal>
            <p className="flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.08em] text-accent-text uppercase">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              {posts.name}
            </p>
            <h3 className="mt-4 text-[1.65rem] leading-[1.15] font-bold tracking-[-0.015em] text-balance sm:text-4xl">
              პოსტები, რომლებიც ერთ სტილში ჩანს
            </h3>
            <p className="mt-4 text-base text-pretty text-muted sm:text-lg">
              ერთი ნაკრები — {posts.perSet} პოსტი — {posts.price}₾. შენი ლოგოთი, ფერებით და ფოტოებით. ნიმუში: კაფე „ბუნი“.
            </p>
            <WhatsAppButton extra={`(${posts.name})`} className="mt-7 w-full sm:w-auto">
              შეუკვეთე პოსტები
            </WhatsAppButton>
          </div>

          <ul className={`${row} -mx-5 px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0`}>
            {cafePosts.map(({ id, label, Post }, i) => (
              <li
                key={id}
                data-reveal
                style={delay(i * 90)}
                className="w-[72vw] max-w-[20rem] shrink-0 snap-start overflow-hidden rounded-2xl shadow-[var(--shadow)] ring-1 ring-line sm:w-auto sm:max-w-none"
              >
                <div role="img" aria-label={label}>
                  <Post sizes={postSizes} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

function ReelCard({ sample }: { sample: ReelSample }) {
  const s = sample
  const media = s.video ? (
    <video
      data-reel
      src={asset(s.video)}
      poster={s.poster ? asset(s.poster) : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`${s.title} — ვიდეო`}
      className="block aspect-[9/16] w-full object-cover"
    />
  ) : isReelId(s.reel) ? (
    <Reel id={s.reel} sizes={reelSizes} />
  ) : null

  if (!media) return null

  return (
    <figure>
      <div data-reel-box className="relative overflow-hidden rounded-[1.6rem] shadow-[var(--shadow)] ring-1 ring-line">
        {media}
        <button
          type="button"
          data-reel-toggle
          aria-pressed="false"
          aria-label="ვიდეოს შეჩერება"
          className="absolute top-5 right-2 z-10 grid size-11 place-items-center rounded-full bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/55"
        >
          <Pause className="i-pause size-4" fill="currentColor" aria-hidden="true" />
          <Play className="i-play size-4 translate-x-px" fill="currentColor" aria-hidden="true" />
        </button>
      </div>
      <figcaption className="mt-4 flex items-start justify-between gap-3 px-1">
        <span className="min-w-0">
          <span className="block font-semibold">{s.title}</span>
          <span className="block text-sm text-muted">
            {s.category} · {s.format}
          </span>
        </span>
        {s.sample ? (
          <span className="shrink-0 rounded-full border border-line bg-card px-2.5 py-1 text-xs font-semibold text-muted">ნიმუში</span>
        ) : null}
      </figcaption>
    </figure>
  )
}
