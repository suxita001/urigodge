import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container-x flex flex-col items-center py-24 text-center sm:py-32">
      <p className="text-[5rem] leading-none font-extrabold tracking-[-0.04em] text-accent">404</p>
      <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl">გვერდი ვერ მოიძებნა</h1>
      <p className="mt-3 max-w-md text-muted">შესაძლოა ბმული შეიცვალა ან რესტორანი აღარ არის საიტზე.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/restaurants" className="btn btn-primary">
          რესტორნების ნახვა
        </Link>
        <Link href="/" className="btn btn-outline">
          მთავარი გვერდი
        </Link>
      </div>
    </div>
  )
}
