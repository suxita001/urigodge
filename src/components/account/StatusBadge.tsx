import type { ReservationStatus } from '@/lib/types'

export const statusLabels: Record<ReservationStatus, string> = {
  pending: 'მოლოდინში',
  confirmed: 'დადასტურებული',
  declined: 'უარყოფილი',
  cancelled: 'გაუქმებული',
}

const styles: Record<ReservationStatus, string> = {
  pending: 'bg-amber-soft text-amber',
  confirmed: 'bg-green-soft text-green',
  declined: 'bg-accent-soft text-accent-hover',
  cancelled: 'bg-sunken text-muted',
}

export function StatusBadge({ status }: { status: ReservationStatus }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs leading-none font-semibold whitespace-nowrap ${styles[status]}`}>{statusLabels[status]}</span>
}
