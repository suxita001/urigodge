import { ImageResponse } from 'next/og'

// Built once into out/apple-touch-icon.png: the icon iPhones use when the site is added to the home screen.
export const dynamic = 'force-static'

export async function GET() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#ff5a1f' }}>
        <svg width="110" height="110" viewBox="0 0 32 32">
          <path d="M9 23 23 9M12.5 9H23v10.5" fill="none" stroke="#111" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    { width: 180, height: 180 },
  )
}
