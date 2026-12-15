import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Noto_Sans_Georgian } from 'next/font/google'
import { site } from '@/config/site'
import './globals.css'

const sans = Noto_Sans_Georgian({
  subsets: ['georgian', 'latin'],
  variable: '--font-georgian',
  display: 'swap',
})

const title = `${site.seo.title} | ${site.name}`

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.seo.description,
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'ka_GE',
    url: '/',
    siteName: site.name,
    title,
    description: site.seo.description,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: site.seo.title }],
  },
  twitter: { card: 'summary_large_image', title, description: site.seo.description, images: ['/og.png'] },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfaf7' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b0c' },
  ],
}

/* Runs before the first paint: picks the saved or system theme, so the page never flashes the wrong colors. */
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var s=localStorage.getItem('theme');d.dataset.theme=s||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){d.dataset.theme='light'}})()`

/* Scroll reveal, card spotlight, the theme button, and img[data-src] (later hero slides, work screenshots) filled in after load. Plain JS. */
const effectsScript = `(function(){var d=document,h=d.documentElement;
var els=d.querySelectorAll('[data-reveal]');
function swap(){setTimeout(function(){document.querySelectorAll('img[data-src]').forEach(function(i){if(i.dataset.srcset)i.srcset=i.dataset.srcset;i.src=i.dataset.src})},400)}if(document.readyState==='complete')swap();else addEventListener('load',swap);if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0.08});els.forEach(function(el){io.observe(el)})}else{els.forEach(function(el){el.classList.add('is-in')})}
d.addEventListener('pointermove',function(e){var t=e.target&&e.target.closest&&e.target.closest('.spot');if(!t)return;var r=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
d.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('[data-theme-toggle]');if(!b)return;var next=h.dataset.theme==='dark'?'light':'dark';var apply=function(){h.dataset.theme=next;try{localStorage.setItem('theme',next)}catch(_){}};if(d.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.startViewTransition(apply)}else{apply()}});
var mq=matchMedia('(prefers-color-scheme: dark)');if(mq.addEventListener){mq.addEventListener('change',function(e){try{if(localStorage.getItem('theme'))return}catch(_){}h.dataset.theme=e.matches?'dark':'light'})}
})()`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ka" className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-bg font-sans text-fg">
        {children}
        <script dangerouslySetInnerHTML={{ __html: effectsScript }} />
      </body>
    </html>
  )
}
