'use client'

import Link from 'next/link'

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container-x flex flex-col items-center py-24 text-center sm:py-32">
      <h1 className="text-2xl font-extrabold sm:text-3xl">რაღაც შეცდომა მოხდა</h1>
      <p className="mt-3 max-w-md text-muted">გვერდი ვერ ჩაიტვირთა. სცადე თავიდან — თუ პრობლემა განმეორდა, მოგვწერე.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="btn btn-primary">
          თავიდან ცდა
        </button>
        <Link href="/" className="btn btn-outline">
          მთავარი გვერდი
        </Link>
      </div>
    </div>
  )
}
