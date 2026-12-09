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

/* Scroll reveal, card spotlight, the theme button, and the motion samples (play only on screen, pause button). Plain JS, so it works before React loads. */
const effectsScript = `(function(){var d=document,h=d.documentElement;
var els=d.querySelectorAll('[data-reveal]');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0.08});els.forEach(function(el){io.observe(el)})}else{els.forEach(function(el){el.classList.add('is-in')})}
d.addEventListener('pointermove',function(e){var t=e.target&&e.target.closest&&e.target.closest('.spot');if(!t)return;var r=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
var reels=d.querySelectorAll('[data-reel]'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var near=function(t){(t.classList.contains('reel')?[t]:t.querySelectorAll('.reel')).forEach(function(r){r.classList.add('is-near')})};
var lazy=d.querySelectorAll('[data-reel-group], .reel:not([data-reel-group] .reel)');
if('IntersectionObserver' in window){var no=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){near(e.target);no.unobserve(e.target)}})},{rootMargin:'60% 0px'});lazy.forEach(function(el){no.observe(el)})}else{lazy.forEach(near)}
var play=function(el,on){el.classList.toggle('is-playing',on);if(el.tagName==='VIDEO'){var box=el.closest('[data-reel-box]');if(on&&!still&&!(box&&box.classList.contains('is-paused'))){var p=el.play();if(p&&p.catch)p.catch(function(){})}else{el.pause()}}};
if('IntersectionObserver' in window){var ro=new IntersectionObserver(function(es){es.forEach(function(e){play(e.target,e.isIntersecting)})},{threshold:0.2});reels.forEach(function(el){ro.observe(el)})}else{reels.forEach(function(el){play(el,true)})}
d.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('[data-reel-toggle]');if(t){var box=t.closest('[data-reel-box]'),off=box.classList.toggle('is-paused'),v=box.querySelector('video');t.setAttribute('aria-pressed',off?'true':'false');if(v){if(off){v.pause()}else{var p=v.play();if(p&&p.catch)p.catch(function(){})}}return}var b=e.target&&e.target.closest&&e.target.closest('[data-theme-toggle]');if(!b)return;var next=h.dataset.theme==='dark'?'light':'dark';var apply=function(){h.dataset.theme=next;try{localStorage.setItem('theme',next)}catch(_){}};if(d.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.startViewTransition(apply)}else{apply()}});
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
