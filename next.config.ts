import type { NextConfig } from 'next'

// GitHub Pages serves a copy of the site from /urigodge/; Vercel (the real domain) serves it from the root.
const basePath = process.env.GITHUB_PAGES === 'true' ? '/urigodge' : ''

const nextConfig: NextConfig = {
  output: 'export',
  basePath: basePath || undefined,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
}

export default nextConfig
