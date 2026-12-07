import { buttonStyles } from '@/components/ui'

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <p className="text-sm font-semibold text-accent-text">404</p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">ეს გვერდი ვერ მოიძებნა</h1>
        <p className="mt-3 text-muted">შესაძლოა ბმული შეიცვალა ან წაიშალა.</p>
        <a href="/" className={`${buttonStyles.primary} mt-8`}>
          მთავარ გვერდზე
        </a>
      </div>
    </main>
  )
}
