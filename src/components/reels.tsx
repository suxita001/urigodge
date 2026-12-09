import type { CSSProperties, ReactNode } from 'react'
import { asset } from '@/config/site'
import './reels.css'

/*
 * Motion-graphics samples built in code: four short Stories/Reels loops for the demo brands,
 * and one set of three Instagram posts. How the timing works is explained at the top of reels.css.
 */

export type ReelId = 'salon' | 'cafe' | 'dental' | 'tour'

/**
 * Georgian capitals (Mtavruli). Browsers do not apply CSS text-transform: uppercase to Georgian,
 * so the letters are swapped for their Mtavruli code points (U+10D0… → U+1C90…).
 */
function caps(text: string): string {
  return text.replace(/[ა-ჺ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x0bc0))
}

/** Starts an animated element s seconds into its scene. */
function at(s: number, style?: CSSProperties): CSSProperties {
  return { '--s': `${s}s`, ...style } as CSSProperties
}

function Scene({ k, className = '', children }: { k: 0 | 1 | 2; className?: string; children: ReactNode }) {
  return (
    <div data-k={k} className={`sc ${className}`} style={{ '--k': k } as CSSProperties}>
      {children}
    </div>
  )
}

/** A line of text that slides up from behind a mask. */
function Line({ s, className = '', children }: { s: number; className?: string; children: ReactNode }) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className}`}>
      <span className="a r-up block" style={at(s)}>
        {children}
      </span>
    </span>
  )
}

function Photo({
  src,
  w = [400, 800],
  sizes,
  zoom = true,
  className = '',
}: {
  src: string
  w?: [number, number]
  sizes: string
  zoom?: boolean
  className?: string
}) {
  const [small, large] = w
  const url = (width: number) => asset(`/photos/${src}-${width}.webp`)
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url(small)}
      srcSet={`${url(small)} ${small}w, ${url(large)} ${large}w`}
      sizes={sizes}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
      className={`absolute inset-0 size-full object-cover ${zoom ? 'a r-zoom' : ''} ${className}`}
    />
  )
}

/** A call-to-action button that pops in, then gets "tapped" by a finger a second later. */
function TapButton({ s, className = '', children }: { s: number; className?: string; children: ReactNode }) {
  return (
    <div className="a r-pop" style={at(s)}>
      <div
        className={`a r-press relative flex h-[13cqw] items-center justify-center overflow-hidden rounded-full text-[5cqw] font-bold ${className}`}
        style={at(s + 1.1)}
      >
        {children}
        <span className="a r-tap absolute top-1/2 left-[64%] size-[11cqw] rounded-full bg-white/70" style={at(s + 1.05)} />
      </div>
    </div>
  )
}

function StoryTop({ name, mark, bg, fg }: { name: string; mark: string; bg: string; fg: string }) {
  return (
    <div className="story-top">
      <div className="prog">
        <span>
          <i />
        </span>
        <span>
          <i />
        </span>
        <span>
          <i />
        </span>
      </div>
      <div className="mt-[2.8cqw] flex items-center gap-[2.2cqw] text-[3.9cqw] font-semibold">
        <span
          className="grid size-[7.5cqw] place-items-center rounded-full text-[3.8cqw] font-bold ring-[0.5cqw] ring-white/70"
          style={{ background: bg, color: fg }}
        >
          {mark}
        </span>
        {name}
      </div>
    </div>
  )
}

const sparkle = 'M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z'

function Check({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

type ReelDef = {
  name: string
  mark: string
  bg: string
  fg: string
  wipe: string
  wipeColor: string
  /** What the reel shows, for screen readers. */
  label: string
  scenes: (sizes: string) => ReactNode
}

const reels: Record<ReelId, ReelDef> = {
  salon: {
    name: 'ლუნა',
    mark: 'ლ',
    bg: '#3a2c28',
    fg: '#fbf6f1',
    wipe: 'wipe-y',
    wipeColor: '#e9cfc5',
    label: 'ვიდეოს ნიმუში, სილამაზის სტუდია „ლუნა“: ახალი სეზონი; მანიკური გელ-ლაქით — 50 ₾; დაჯავშნე ონლაინ.',
    scenes: (sizes) => (
      <>
        <Scene k={0} className="bg-[#3a2c28] text-[#fbf6f1]">
          <Photo src="salon/hero" w={[480, 800]} sizes={sizes} />
          <div className="absolute inset-0 bg-linear-to-t from-[#2a1d19]/90 via-[#2a1d19]/10 to-transparent" />
          <div className="absolute inset-x-[7cqw] bottom-[15cqw]">
            <Line s={0.25} className="text-[5.6cqw] font-normal tracking-[0.3em]">
              {caps('ახალი')}
            </Line>
            <Line s={0.4} className="mt-[0.5cqw] text-[17cqw] leading-[1.02] font-extrabold tracking-[-0.02em]">
              სეზონი
            </Line>
            <span className="a r-line mt-[4cqw] block h-[0.8cqw] w-[30cqw] bg-[#b4925a]" style={at(0.7)} />
            <span className="a r-fade mt-[3.5cqw] block text-[4.6cqw] text-[#fbf6f1]/90" style={at(0.85)}>
              თმა · ფრჩხილები · მაკიაჟი
            </span>
          </div>
        </Scene>

        <Scene k={1} className="bg-[#fbf6f1] text-[#3a2c28]">
          <div className="absolute inset-x-[7cqw] top-[23cqw]">
            <Line s={0.15} className="text-[13cqw] leading-[1.04] font-extrabold tracking-[-0.02em]">
              მანიკური
            </Line>
            <Line s={0.3} className="text-[7.5cqw] font-light text-[#7d5f30]">
              გელ-ლაქით
            </Line>
          </div>
          <div className="a r-fade absolute top-[66cqw] right-[12cqw] bottom-[13cqw] left-[12cqw] overflow-hidden rounded-t-full" style={at(0.35)}>
            <Photo src="salon/g2" sizes={sizes} />
          </div>
          <div
            className="a r-pop absolute top-[58cqw] right-[5cqw] grid size-[27cqw] place-items-center rounded-full bg-[#b4925a] text-center text-white shadow-[0_3cqw_6cqw_-2cqw_rgb(0_0_0/0.35)]"
            style={at(0.9, { rotate: '-10deg' })}
          >
            <span className="text-[10cqw] leading-none font-extrabold">
              50<span className="text-[6cqw]">₾</span>
            </span>
          </div>
        </Scene>

        <Scene k={2} className="bg-[#3a2c28] text-[#fbf6f1]">
          <div className="absolute inset-x-[7cqw] top-[42cqw]">
            <Line s={0.15} className="text-[15cqw] leading-[1.04] font-extrabold tracking-[-0.02em]">
              დაჯავშნე
            </Line>
            <Line s={0.3} className="text-[15cqw] leading-[1.04] font-light text-[#e9cfc5]">
              ონლაინ
            </Line>
            <span className="a r-fade mt-[6cqw] block text-[4.6cqw] text-[#fbf6f1]/75" style={at(0.55)}>
              ვაკე · ორშ–შაბ 10:00-დან
            </span>
          </div>
          <div className="absolute inset-x-[7cqw] bottom-[17cqw]">
            <TapButton s={0.75} className="bg-[#b4925a] text-white">
              დაჯავშნა →
            </TapButton>
          </div>
        </Scene>
      </>
    ),
  },

  cafe: {
    name: 'ბუნი',
    mark: 'ბ',
    bg: '#c8773a',
    fg: '#f5ece0',
    wipe: 'wipe-circle',
    wipeColor: '#e8b27c',
    label: 'ვიდეოს ნიმუში, კაფე „ბუნი“: ყავა ყოველ დილით 08:00-დან; ახალი კაპუჩინო; კაპუჩინო — 7 ₾.',
    scenes: (sizes) => (
      <>
        <Scene k={0} className="bg-[#c8773a] text-[#f5ece0]">
          <svg
            viewBox="0 0 60 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="absolute top-[42cqw] left-1/2 w-[34cqw] -translate-x-1/2"
          >
            {[15, 30, 45].map((x, i) => (
              <path
                key={x}
                className="a r-draw"
                style={at(0.55 + i * 0.12)}
                pathLength={1}
                d={`M${x} 38C${x - 6} 31 ${x + 6} 27 ${x} 20S${x + 6} 9 ${x} 2`}
              />
            ))}
          </svg>
          <div className="absolute inset-x-0 top-[68cqw] flex justify-center text-[31cqw] leading-none font-black tracking-[-0.03em]">
            {['ყ', 'ა', 'ვ', 'ა'].map((c, i) => (
              <span key={i} className="a r-drop inline-block" style={at(0.12 + i * 0.09)}>
                {c}
              </span>
            ))}
          </div>
          <Line s={0.75} className="absolute inset-x-0 top-[114cqw] text-center text-[6cqw] font-semibold">
            ყოველ დილით 08:00-დან
          </Line>
        </Scene>

        <Scene k={1} className="bg-[#f5ece0] text-[#2a1c15]">
          <div
            className="a r-pop absolute top-[25cqw] right-[10cqw] left-[10cqw] aspect-square overflow-hidden rounded-[8cqw] shadow-[0_4cqw_10cqw_-4cqw_rgb(42_28_21/0.5)]"
            style={at(0.1, { rotate: '-4deg' })}
          >
            <Photo src="cafe/menu-coffee" sizes={sizes} />
          </div>
          <div className="a r-pop absolute top-[17cqw] left-[3cqw] size-[30cqw]" style={at(0.6, { rotate: '-12deg' })}>
            <svg viewBox="0 0 100 100" className="r-spin absolute inset-0 size-full" fill="none">
              <circle cx="50" cy="50" r="46" stroke="#2a1c15" strokeWidth="3" strokeDasharray="5 6" />
            </svg>
            <span className="absolute inset-[11%] grid place-items-center rounded-full bg-[#2a1c15] text-[5cqw] font-black text-[#e8b27c]">
              ახალი!
            </span>
          </div>
          <div className="absolute inset-x-[8cqw] top-[113cqw]">
            <Line s={0.35} className="text-[12.5cqw] leading-[1.05] font-black tracking-[-0.02em]">
              კაპუჩინო
            </Line>
            <Line s={0.5} className="mt-[1.5cqw] text-[5.2cqw] text-[#6d5a4d]">
              ხავერდოვანი რძის ქაფით
            </Line>
          </div>
        </Scene>

        <Scene k={2} className="bg-[#2a1c15] text-[#f5ece0]">
          <div className="absolute inset-x-0 top-[44cqw] text-center">
            <div className="a r-pop inline-block text-[42cqw] leading-none font-black tracking-[-0.03em] text-[#e8b27c]" style={at(0.15)}>
              7<span className="text-[22cqw]">₾</span>
            </div>
            <Line s={0.45} className="mt-[4cqw] text-[9cqw] font-black">
              კაპუჩინო
            </Line>
            <Line s={0.6} className="mt-[1cqw] text-[5cqw] text-[#f5ece0]/70">
              და ცხელი კრუასანი
            </Line>
          </div>
          <span
            className="a r-fade absolute inset-x-0 bottom-[13cqw] text-center text-[4cqw] font-semibold tracking-[0.24em] text-[#e8b27c]"
            style={at(0.9)}
          >
            {caps('ბუნი · კაფე')}
          </span>
        </Scene>
      </>
    ),
  },

  dental: {
    name: 'სმაილ კლინიკა',
    mark: 'ს',
    bg: '#0f766e',
    fg: '#ffffff',
    wipe: 'wipe-x',
    wipeColor: '#5eead4',
    label: 'ვიდეოს ნიმუში, „სმაილ კლინიკა“: გათეთრება ერთ ვიზიტში; უმტკივნეულოდ, შედეგი მაშინვე; 350 ₾-დან, დაჯავშნე ვიზიტი.',
    scenes: (sizes) => (
      <>
        <Scene k={0} className="bg-[#f0f9f8] text-[#0c2733]">
          <svg viewBox="0 0 100 100" fill="none" className="absolute top-[30cqw] left-[24cqw] w-[52cqw]">
            <path
              className="a r-draw"
              style={at(0.1)}
              pathLength={1}
              stroke="#0f766e"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M30 12C18 12 12 24 14 38C16 50 22 56 24 70C26 82 28 92 34 92C40 92 40 78 44 70C46 66 48 64 50 64C52 64 54 66 56 70C60 78 60 92 66 92C72 92 74 82 76 70C78 56 84 50 86 38C88 24 82 12 70 12C62 12 58 17 50 17C42 17 38 12 30 12Z"
            />
          </svg>
          {[
            ['top-[28cqw] left-[70cqw] size-[10cqw]', 1.0],
            ['top-[48cqw] left-[14cqw] size-[7cqw]', 1.15],
            ['top-[74cqw] left-[74cqw] size-[6cqw]', 1.3],
          ].map(([pos, s]) => (
            <svg key={pos as string} viewBox="0 0 24 24" className={`a r-pop absolute fill-[#14b8a6] ${pos}`} style={at(s as number)}>
              <path d={sparkle} />
            </svg>
          ))}
          <div className="absolute inset-x-[6cqw] top-[96cqw] text-center">
            <Line s={0.55} className="text-[13cqw] font-extrabold tracking-[-0.02em]">
              გათეთრება
            </Line>
            <Line s={0.7} className="mt-[1cqw] text-[6.4cqw] font-semibold text-[#0f766e]">
              ერთ ვიზიტში
            </Line>
          </div>
        </Scene>

        <Scene k={1} className="bg-[#0f766e] text-white">
          <div
            className="a r-pop absolute top-[23cqw] left-[23cqw] size-[54cqw] overflow-hidden rounded-full ring-[1.6cqw] ring-white/25"
            style={at(0.1)}
          >
            <Photo src="dental/smile" sizes={sizes} />
          </div>
          <div className="absolute inset-x-[10cqw] top-[90cqw] space-y-[4.5cqw] text-[6.4cqw] font-semibold">
            {['ერთი ვიზიტი', 'უმტკივნეულოდ', 'შედეგი მაშინვე'].map((t, i) => (
              <div key={t} className="a r-left flex items-center gap-[3cqw]" style={at(0.5 + i * 0.18)}>
                <span className="grid size-[9cqw] shrink-0 place-items-center rounded-full bg-[#5eead4] text-[#0c2733]">
                  <Check className="size-[5.4cqw]" />
                </span>
                {t}
              </div>
            ))}
          </div>
        </Scene>

        <Scene k={2} className="bg-[#0c2733] text-white">
          <div className="absolute inset-x-[8cqw] top-[42cqw]">
            <Line s={0.15} className="text-[6.4cqw] font-semibold text-[#5eead4]">
              გათეთრება
            </Line>
            <div className="a r-pop mt-[2cqw] w-fit origin-left text-[26cqw] leading-none font-black tracking-[-0.03em]" style={at(0.3)}>
              350<span className="text-[9cqw] tracking-normal">₾-დან</span>
            </div>
            <Line s={0.5} className="mt-[4cqw] text-[5cqw] text-white/70">
              უმტკივნეულოდ, ერთ ვიზიტში
            </Line>
          </div>
          <div className="absolute inset-x-[8cqw] bottom-[22cqw]">
            <TapButton s={0.75} className="bg-[#5eead4] text-[#0c2733]">
              დაჯავშნე ვიზიტი
            </TapButton>
          </div>
          <span className="a r-fade absolute inset-x-0 bottom-[9cqw] text-center text-[4.2cqw] font-semibold text-white/70" style={at(0.95)}>
            სმაილ კლინიკა
          </span>
        </Scene>
      </>
    ),
  },

  tour: {
    name: 'ქარავანი',
    mark: 'ქ',
    bg: '#0a0d0b',
    fg: '#e8b04b',
    wipe: 'wipe-fade',
    wipeColor: '#0a0d0b',
    label: 'ვიდეოს ნიმუში, ტურისტული კომპანია „ქარავანი“: ყაზბეგი, ერთდღიანი ტური; მარშრუტი თბილისიდან ყაზბეგამდე; 120 ₾, დაჯავშნე ადგილი.',
    scenes: (sizes) => (
      <>
        <Scene k={0} className="bg-[#0a0d0b] text-[#f1efe8]">
          <Photo src="tour/kazbegi" sizes={sizes} />
          <div className="absolute inset-0 bg-linear-to-t from-[#0a0d0b]/95 via-[#0a0d0b]/10 to-[#0a0d0b]/30" />
          <span className="a r-fade absolute top-[25cqw] left-[7cqw] font-mono text-[3.6cqw] tracking-[0.12em] text-[#f1efe8]/85" style={at(0.2)}>
            42.66°N · 44.62°E
          </span>
          <div className="absolute inset-x-[7cqw] bottom-[17cqw]">
            <Line s={0.3} className="text-[12.5cqw] leading-[1] font-black tracking-[-0.01em] text-[#e8b04b]">
              {caps('ყაზბეგი')}
            </Line>
            <Line s={0.5} className="mt-[3cqw] text-[5.6cqw] font-semibold">
              ერთდღიანი ტური მთაში
            </Line>
          </div>
        </Scene>

        <Scene k={1} className="bg-[#0f1a14] text-[#f1efe8]">
          <svg viewBox="0 0 100 178" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" fill="none">
            <g stroke="#e8b04b" strokeOpacity="0.13" strokeWidth="0.5">
              <ellipse cx="40" cy="48" rx="32" ry="18" />
              <ellipse cx="40" cy="48" rx="21" ry="11" />
              <ellipse cx="40" cy="48" rx="10" ry="5" />
              <ellipse cx="60" cy="128" rx="34" ry="16" />
              <ellipse cx="60" cy="128" rx="18" ry="8" />
            </g>
            <path d="M62 132C72 120 50 114 56 104S60 84 48 74S34 56 40 46" stroke="#f1efe8" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="2 2" />
            <path
              className="a r-draw"
              style={at(0.2)}
              pathLength={1}
              d="M62 132C72 120 50 114 56 104S60 84 48 74S34 56 40 46"
              stroke="#e8b04b"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {(
              [
                [62, 132, 0.2, 'თბილისი'],
                [56, 104, 0.6, 'ჟინვალი'],
                [48, 74, 0.95, 'გუდაური'],
              ] as const
            ).map(([x, y, s, name]) => (
              <g key={name}>
                <circle className="a r-pop" style={at(s)} cx={x} cy={y} r="2.2" fill="#f1efe8" />
                <text className="a r-fade" style={at(s + 0.1)} x={x + 5} y={y + 1.6} fontSize="4.6" fill="#f1efe8" fillOpacity="0.85">
                  {name}
                </text>
              </g>
            ))}
            <circle className="a r-pop" style={at(1.35)} cx="40" cy="46" r="3.4" fill="#e8b04b" />
            <text className="a r-fade" style={at(1.45)} x="46" y="48" fontSize="6.6" fontWeight="800" fill="#e8b04b">
              ყაზბეგი
            </text>
          </svg>
          <Line s={0.1} className="absolute top-[24cqw] left-[7cqw] text-[4.2cqw] font-semibold tracking-[0.2em] text-[#e8b04b]">
            {caps('მარშრუტი')}
          </Line>
          <div className="absolute inset-x-[7cqw] bottom-[13cqw]">
            <Line s={0.4} className="text-[8cqw] leading-[1.05] font-black">
              თბილისი → ყაზბეგი
            </Line>
            <Line s={0.55} className="mt-[1.5cqw] text-[5cqw] text-[#f1efe8]/70">
              1 დღე · მთის გზა · გიდით
            </Line>
          </div>
        </Scene>

        <Scene k={2} className="bg-[#0a0d0b] text-[#f1efe8]">
          <Photo src="tour/hero-m" w={[480, 800]} sizes={sizes} />
          <div className="absolute inset-0 bg-[#0a0d0b]/55" />
          <div className="absolute inset-x-[7cqw] top-[34cqw]">
            <Line s={0.15} className="text-[4.4cqw] font-semibold tracking-[0.16em] text-[#f1efe8]/90">
              {caps('ყაზბეგი · 1 დღე')}
            </Line>
            <div className="a r-pop mt-[2cqw] w-fit origin-left text-[30cqw] leading-[0.95] font-black text-[#e8b04b]" style={at(0.3)}>
              120<span className="text-[15cqw]">₾</span>
            </div>
            <div className="mt-[5cqw] flex flex-wrap gap-[2cqw]">
              {['ტრანსფერი', 'გიდი', 'სადილი'].map((t, i) => (
                <span
                  key={t}
                  className="a r-pop rounded-full border border-white/40 bg-black/30 px-[3cqw] py-[1.4cqw] text-[4.2cqw] font-semibold"
                  style={at(0.6 + i * 0.12)}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="absolute inset-x-[7cqw] bottom-[18cqw]">
            <TapButton s={0.95} className="bg-[#e8b04b] text-[#0a0d0b]">
              დაჯავშნე ადგილი
            </TapButton>
          </div>
          <span className="a r-fade absolute inset-x-0 bottom-[8cqw] text-center text-[3.6cqw] font-semibold tracking-[0.28em] text-white/70" style={at(1.1)}>
            {caps('ქარავანი')}
          </span>
        </Scene>
      </>
    ),
  },
}

export const reelIds = Object.keys(reels) as ReelId[]

export function isReelId(id: string | undefined): id is ReelId {
  return !!id && id in reels
}

/**
 * One looping motion sample.
 * sizes: how wide the reel is on screen, so phones download a small photo.
 * fill: stretch to the parent's height (inside a phone mockup) instead of a fixed 9:16 box.
 */
export function Reel({ id, sizes, fill = false, className = '' }: { id: ReelId; sizes: string; fill?: boolean; className?: string }) {
  const r = reels[id]
  return (
    <div data-reel role="img" aria-label={r.label} className={`reel ${fill ? 'reel-fill' : ''} ${className}`} style={{ background: r.bg }}>
      {r.scenes(sizes)}
      <div className={`wipe ${r.wipe}`} style={{ background: r.wipeColor }} />
      <StoryTop name={r.name} mark={r.mark} bg={r.bg} fg={r.fg} />
    </div>
  )
}

/* ---------- Post samples: one set of three posts for the cafe "ბუნი" ---------- */

function CafeLogo({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  return (
    <span
      className={`absolute top-[6cqw] left-[6cqw] rounded-full px-[3.6cqw] py-[1.3cqw] text-[4.6cqw] font-black ${
        dark ? 'bg-[#2a1c15] text-[#f5ece0]' : 'bg-[#f5ece0] text-[#2a1c15]'
      } ${className}`}
    >
      ბუნი
    </span>
  )
}

function PostMenu({ sizes }: { sizes: string }) {
  return (
    <div className="post bg-[#2a1c15] text-[#f5ece0]">
      <Photo src="cafe/menu-breakfast" sizes={sizes} zoom={false} />
      <div className="absolute inset-0 bg-linear-to-t from-[#2a1c15] via-[#2a1c15]/25 to-transparent" />
      <CafeLogo />
      <div className="absolute inset-x-[7cqw] bottom-[8cqw]">
        <span className="block text-[4.8cqw] font-bold tracking-[0.2em] text-[#e8b27c]">{caps('ახალი')}</span>
        <span className="mt-[1cqw] block text-[12.5cqw] leading-[1.04] font-black tracking-[-0.02em]">საუზმის მენიუ</span>
        <span className="mt-[3cqw] block text-[4.8cqw] text-[#f5ece0]/80">ყოველ დილით 08:00-დან</span>
      </div>
    </div>
  )
}

function PostPrice({ sizes }: { sizes: string }) {
  return (
    <div className="post bg-[#c8773a] text-[#f5ece0]">
      <CafeLogo />
      <div className="absolute top-[15cqw] left-[19cqw] size-[62cqw] overflow-hidden rounded-full ring-[2cqw] ring-[#f5ece0]/25">
        <Photo src="cafe/menu-coffee" sizes={sizes} zoom={false} />
      </div>
      <span className="absolute top-[56cqw] right-[8cqw] grid size-[25cqw] rotate-[10deg] place-items-center rounded-full bg-[#2a1c15] text-[10cqw] font-black text-[#e8b27c]">
        8₾
      </span>
      <div className="absolute inset-x-[6cqw] bottom-[8cqw] text-center">
        <span className="block text-[11.5cqw] leading-none font-black">ფლეტ უაიტი</span>
        <span className="mt-[2.5cqw] block text-[4.8cqw] text-[#f5ece0]/85">ორმაგი რისტრეტო, ნაკლები ქაფი</span>
      </div>
    </div>
  )
}

function PostHours({ sizes }: { sizes: string }) {
  return (
    <div className="post bg-[#f5ece0] text-[#2a1c15]">
      <CafeLogo dark />
      <div className="absolute inset-x-[7cqw] top-[24cqw]">
        <span className="block text-[8cqw] font-bold">ყოველ დილით</span>
        <span className="block text-[26cqw] leading-[0.98] font-black tracking-[-0.04em] text-[#c8773a]">08:00</span>
        <span className="mt-[3cqw] block w-[52cqw] text-[5cqw] leading-snug text-[#6d5a4d]">ახლად გამომცხვარი კრუასანი და ცხელი ყავა</span>
      </div>
      <div className="absolute -right-[12cqw] -bottom-[12cqw] size-[58cqw] overflow-hidden rounded-full ring-[2cqw] ring-[#e8d6bf]">
        <Photo src="cafe/g4" sizes={sizes} zoom={false} />
      </div>
    </div>
  )
}

export const cafePosts = [
  { id: 'menu', label: 'პოსტის ნიმუში, კაფე „ბუნი“: ახალი საუზმის მენიუ, ყოველ დილით 08:00-დან.', Post: PostMenu },
  { id: 'price', label: 'პოსტის ნიმუში, კაფე „ბუნი“: ფლეტ უაიტი — 8 ₾.', Post: PostPrice },
  { id: 'hours', label: 'პოსტის ნიმუში, კაფე „ბუნი“: ყოველ დილით 08:00-დან, ახლად გამომცხვარი კრუასანი და ცხელი ყავა.', Post: PostHours },
]
