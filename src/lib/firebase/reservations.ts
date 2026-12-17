'use client'

import { addDoc, collection, doc, getDocs, orderBy, query, serverTimestamp, updateDoc, where, type DocumentData, type Timestamp } from 'firebase/firestore'
import type { Reservation, ReservationStatus } from '../types'
import { db } from './client'
import { errorCode } from './errors'

const col = collection(db, 'reservations')

function fromDoc(id: string, d: DocumentData): Reservation {
  return {
    id,
    restaurantId: d.restaurantId ?? '',
    restaurantName: d.restaurantName ?? '',
    mode: d.mode === 'table' ? 'table' : 'form',
    date: d.date ?? '',
    start: d.start ?? '',
    end: d.end,
    partySize: Number(d.partySize) || 1,
    name: d.name ?? '',
    phone: d.phone ?? '',
    note: d.note ?? '',
    status: (d.status as ReservationStatus) ?? 'pending',
    managerNote: d.managerNote,
    createdBy: d.createdBy ?? '',
    createdAt: (d.createdAt as Timestamp | undefined)?.toDate?.() ?? null,
  }
}

const byWhen = (a: Reservation, b: Reservation) => `${a.date} ${a.start}`.localeCompare(`${b.date} ${b.start}`)

export type NewReservation = {
  restaurantId: string
  restaurantName: string
  date: string
  start: string
  end: string
  partySize: number
  name: string
  phone: string
  note: string
  autoConfirm: boolean
}

export async function createReservation(uid: string, r: NewReservation): Promise<{ id: string; status: ReservationStatus }> {
  const write = (status: ReservationStatus) =>
    addDoc(col, {
      restaurantId: r.restaurantId,
      restaurantName: r.restaurantName,
      mode: 'form',
      date: r.date,
      start: r.start,
      end: r.end,
      partySize: r.partySize,
      name: r.name,
      phone: r.phone,
      note: r.note,
      status,
      createdBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  if (r.autoConfirm) {
    try {
      return { id: (await write('confirmed')).id, status: 'confirmed' }
    } catch (e) {
      // The restaurant may have just switched instant confirmation off.
      if (errorCode(e) !== 'permission-denied') throw e
    }
  }
  return { id: (await write('pending')).id, status: 'pending' }
}

export async function listMyReservations(uid: string): Promise<Reservation[]> {
  const snap = await getDocs(query(col, where('createdBy', '==', uid)))
  return snap.docs.map((d) => fromDoc(d.id, d.data())).sort(byWhen)
}

export async function cancelMyReservation(id: string) {
  await updateDoc(doc(col, id), { status: 'cancelled', updatedAt: serverTimestamp() })
}

/** Everything from a date on (admins). */
export async function listReservationsFrom(date: string): Promise<Reservation[]> {
  const snap = await getDocs(query(col, where('date', '>=', date), orderBy('date')))
  return snap.docs.map((d) => fromDoc(d.id, d.data())).sort(byWhen)
}

/** One restaurant's bookings (its managers). */
export async function listRestaurantReservations(restaurantId: string): Promise<Reservation[]> {
  const snap = await getDocs(query(col, where('restaurantId', '==', restaurantId)))
  return snap.docs.map((d) => fromDoc(d.id, d.data())).sort(byWhen)
}

export async function setReservationStatus(id: string, status: ReservationStatus, managerNote?: string) {
  await updateDoc(doc(col, id), { status, updatedAt: serverTimestamp(), ...(managerNote !== undefined ? { managerNote: managerNote.slice(0, 300) } : {}) })
}
