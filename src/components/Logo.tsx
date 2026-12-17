/** The mark: a fork and a spoon crossed inside a rounded square. */
export function LogoMark({ className = 'size-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="var(--accent)" />
      <g fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* fork */}
        <path d="M13.5 9.5v6.2a3 3 0 0 0 6 0V9.5" />
        <path d="M16.5 9.5v6" />
        <path d="M16.5 18.7v12" />
        {/* spoon */}
        <path d="M26 18.4c2.1 0 3.4-2.3 3.4-4.8S28.1 9 26 9s-3.4 2.1-3.4 4.6 1.3 4.8 3.4 4.8Z" />
        <path d="M26 18.4v12.3" />
      </g>
    </svg>
  )
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="text-[1.3rem] leading-none font-extrabold tracking-[-0.02em]">
        Urigod<span className="text-accent">.ge</span>
      </span>
    </span>
  )
}
