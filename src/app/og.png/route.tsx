import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { site } from '@/config/site'

// Built once into out/og.png: the picture shown when the site is shared on Facebook, WhatsApp, Messenger etc.
export const dynamic = 'force-static'

const size = { width: 1200, height: 630 }

// The share image needs real Georgian glyphs, so it loads Noto Sans Georgian from the @fontsource package at build time.
async function font(subset: string, weight: 500 | 700) {
  const file = join(process.cwd(), 'node_modules/@fontsource/noto-sans-georgian/files', `noto-sans-georgian-${subset}-${weight}-normal.woff`)
  return readFile(file)
}

export async function GET() {
  const [geo700, lat700, geo500, lat500] = await Promise.all([
    font('georgian', 700),
    font('latin', 700),
    font('georgian', 500),
    font('latin', 500),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#111111',
          backgroundImage: 'radial-gradient(circle at 85% 110%, rgba(255,90,31,0.55), transparent 55%)',
          color: '#f3f2ee',
          fontFamily: 'Geo, Lat',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: '#ff5a1f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="34" height="34" viewBox="0 0 32 32">
              <path d="M9 23 23 9M12.5 9H23v10.5" fill="none" stroke="#111" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ fontSize: 30, fontWeight: 700 }}>{site.name}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', fontSize: 78, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1.5 }}>
            <span>საიტი შენი ბიზნესისთვის —&nbsp;</span>
            <span style={{ color: '#ff6a33' }}>48 საათში</span>
          </div>
          <div style={{ marginTop: 26, fontSize: 34, fontWeight: 500, color: 'rgba(243,242,238,0.78)' }}>გადაიხდი მხოლოდ მაშინ, თუ მოგეწონება</div>
        </div>

        <div style={{ display: 'flex', fontSize: 24, fontWeight: 500, color: 'rgba(243,242,238,0.6)' }}>{site.tagline}</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Geo', data: geo700, weight: 700, style: 'normal' },
        { name: 'Geo', data: geo500, weight: 500, style: 'normal' },
        { name: 'Lat', data: lat700, weight: 700, style: 'normal' },
        { name: 'Lat', data: lat500, weight: 500, style: 'normal' },
      ],
    },
  )
}
