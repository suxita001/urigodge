'use client'

import { ReservationsBoard } from '@/components/admin/ReservationsBoard'

export default function AdminReservations() {
  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold">ჯავშნები</h1>
      <p className="mb-6 text-muted">დაადასტურე ან უარყავი მოთხოვნები. სტუმარი სტატუსს თავის ანგარიშში ხედავს.</p>
      <ReservationsBoard />
    </div>
  )
}
