'use client'

import { useMemo, useState } from 'react'
import { LocateFixed } from 'lucide-react'
import { VenueCard } from '../VenueCard'
import { distanceKm, districtCentres, neighborhoods } from '@/lib/taxonomy'
import type { TbilisiNow } from '@/lib/hours'
import type { NeighborhoodId, VenueSummary } from '@/lib/types'

type Pos = { lat: number; lng: number }

const where = (v: VenueSummary): Pos | null => v.coords ?? (v.district ? districtCentres[v.district] : null)

export function NearbySection({ venues, districts, now }: { venues: VenueSummary[]; districts: NeighborhoodId[]; now: TbilisiNow }) {
  const [district, setDistrict] = useState<NeighborhoodId | 'near'>(districts[0])
  const [pos, setPos] = useState<Pos | null>(null)
  const [geo, setGeo] = useState<'idle' | 'asking' | 'denied' | 'unsupported'>('idle')

  const list = useMemo(() => {
    if (district === 'near' && pos) {
      return venues
        .map((v) => ({ v, km: where(v) ? distanceKm(pos, where(v)!) : Infinity }))
        .sort((a, b) => a.km - b.km)
        .slice(0, 4)
    }
    return venues
      .filter((v) => v.district === district)
      .slice(0, 4)
      .map((v) => ({ v, km: undefined as number | undefined }))
  }, [venues, district, pos])

  const locate = () => {
    if (!('geolocation' in navigator)) return setGeo('unsupported')
    setGeo('asking')
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setPos({ lat: p.coords.latitude, lng: p.coords.longitude })
        setDistrict('near')
        setGeo('idle')
      },
      () => setGeo('denied'),
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 300_000 },
    )
  }

  return (
    <div>
      <div className="scroller -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <button type="button" onClick={locate} aria-pressed={district === 'near'} className="chip shrink-0" disabled={geo === 'asking'}>
          <LocateFixed className="size-4" aria-hidden="true" />
          {geo === 'asking' ? 'ვეძებ…' : 'ჩემთან ახლოს'}
        </button>
        {districts.map((d) => (
          <button key={d} type="button" onClick={() => setDistrict(d)} aria-pressed={district === d} className="chip shrink-0">
            {neighborhoods[d]}
          </button>
        ))}
      </div>
      {geo === 'denied' || geo === 'unsupported' ? (
        <p className="mt-3 text-sm text-muted" role="status">
          მდებარეობა ვერ განისაზღვრა. ნებართვა ბრაუზერის პარამეტრებში ჩართე ან აირჩიე რაიონი.
        </p>
      ) : null}
      {district === 'near' ? <p className="mt-3 text-sm text-muted">მანძილი მიახლოებითია — ზოგ ადგილზე რაიონის ცენტრით ვითვლით.</p> : null}
      <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map(({ v, km }) => (
          <li key={v.slug}>
            <VenueCard venue={v} now={now} hint={km !== undefined && Number.isFinite(km) ? `~${km < 1 ? km.toFixed(1) : Math.round(km)} კმ · ${v.district ? neighborhoods[v.district] : ''}` : undefined} />
          </li>
        ))}
      </ul>
    </div>
  )
}
