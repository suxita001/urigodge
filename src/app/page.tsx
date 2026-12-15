import { Footer, WhatsAppFloat } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Audience } from '@/components/sections/Audience'
import { Compare } from '@/components/sections/Compare'
import { Faq } from '@/components/sections/Faq'
import { Features } from '@/components/sections/Features'
import { FinalCta } from '@/components/sections/FinalCta'
import { Hero } from '@/components/sections/Hero'
import { Pricing } from '@/components/sections/Pricing'
import { Process } from '@/components/sections/Process'
import { Works } from '@/components/sections/Works'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Works />
        <Compare />
        <Process />
        <Features />
        <Audience />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
