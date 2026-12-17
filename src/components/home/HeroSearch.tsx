import Form from 'next/form'
import { MapPin, Search } from 'lucide-react'
import { neighborhoods } from '@/lib/taxonomy'
import type { NeighborhoodId } from '@/lib/types'

/** A plain GET form: it works before any script loads, and next/form makes it a client navigation after. */
export function HeroSearch({ districts }: { districts: NeighborhoodId[] }) {
  return (
    <Form action="/restaurants" className="mt-8 flex w-full max-w-[44rem] flex-col gap-2 rounded-2xl bg-white p-2 text-ink shadow-pop sm:flex-row sm:items-center sm:gap-0" role="search">
      <label className="flex min-w-0 flex-1 items-center gap-3 px-3">
        <Search className="size-5 shrink-0 text-muted" aria-hidden="true" />
        <span className="sr-only">რას ეძებ?</span>
        <input
          name="q"
          type="search"
          placeholder="რესტორანი, სამზარეულო ან კერძი"
          autoComplete="off"
          enterKeyHint="search"
          className="h-12 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-faint"
        />
      </label>
      <div className="hidden h-8 w-px bg-line sm:block" aria-hidden="true" />
      <label className="relative flex items-center gap-2 border-t border-line px-3 sm:w-60 sm:border-t-0">
        <MapPin className="size-5 shrink-0 text-accent" aria-hidden="true" />
        <span className="sr-only">მდებარეობა</span>
        <select name="district" defaultValue="" className="h-12 min-w-0 flex-1 cursor-pointer appearance-none bg-transparent pr-6 text-base font-medium outline-none">
          <option value="">თბილისი</option>
          {districts.map((d) => (
            <option key={d} value={d}>
              {neighborhoods[d]}
            </option>
          ))}
        </select>
        <svg className="pointer-events-none absolute right-3 size-4 text-muted" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </label>
      <button type="submit" className="btn btn-primary h-12 px-7 text-base">
        ძებნა
      </button>
    </Form>
  )
}
