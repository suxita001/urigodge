import type { Metadata, Viewport } from 'next'
import { Noto_Sans_Georgian } from 'next/font/google'
import { site } from '@/lib/site'
import './globals.css'

const georgian = Noto_Sans_Georgian({
  subsets: ['georgian', 'latin'],
  axes: ['wdth'],
  variable: '--font-georgian',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: '%s — Urigod.ge' },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: 'website',
    locale: 'ka_GE',
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: '/',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Urigod.ge — თბილისის რესტორნები' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.jpg'] },
  formatDetection: { telephone: false, address: false, email: false },
}

export const viewport: Viewport = {
  themeColor: '#faf7f2',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ka" className={georgian.variable}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  )
}
