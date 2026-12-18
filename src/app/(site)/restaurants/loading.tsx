export default function Loading() {
  return (
    <div className="container-x pt-6 sm:pt-8" aria-busy="true" aria-label="იტვირთება">
      <div className="skeleton h-4 w-40 rounded" />
      <div className="skeleton mt-5 h-10 w-72 max-w-full rounded-lg" />
      <div className="skeleton mt-8 h-12 w-full rounded-xl" />
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[17rem_1fr]">
        <div className="skeleton hidden h-[28rem] rounded-2xl lg:block" />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <li key={i} className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="skeleton aspect-[4/3]" />
              <div className="space-y-2.5 p-4">
                <div className="skeleton h-5 w-2/3 rounded" />
                <div className="skeleton h-4 w-1/2 rounded" />
                <div className="skeleton h-4 w-1/3 rounded" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
