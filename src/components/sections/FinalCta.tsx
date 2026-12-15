import { Container, WhatsAppButton } from '../ui'

export function FinalCta() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[2rem] bg-[#121212] px-4 py-16 text-center text-white ring-1 ring-white/10 sm:px-12 sm:py-24 dark:bg-[#18181a]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_100%,#000_20%,transparent_75%)]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-[-60%] left-1/2 -z-10 h-[120%] w-[90%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(255_90_31/0.45),transparent)]"
          />

          <h2 className="mx-auto max-w-3xl text-[2rem] leading-[1.12] font-bold tracking-[-0.02em] text-balance sm:text-5xl lg:text-6xl">
            მზად ხარ?
            <span className="mt-2 block text-white/75">მოგვწერე დღეს — 48 საათში ნახავ შენს საიტს</span>
          </h2>
          <div className="mt-10 flex justify-center">
            <WhatsAppButton className="h-14 w-full max-w-sm px-4 text-base whitespace-nowrap sm:w-auto sm:px-8" />
          </div>
          <p className="mt-5 text-sm text-white/70">გადაიხდი მხოლოდ მაშინ, თუ მოგეწონა</p>
        </div>
      </Container>
    </section>
  )
}
