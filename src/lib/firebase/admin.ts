'use client'

import { collection, deleteDoc, doc, getDoc, getDocs, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore'
import type { Role, StoredRestaurant } from '../types'
import { cloudinary } from './config'
import { db } from './client'

export type RestaurantDoc = { id: string; data: Partial<StoredRestaurant> }

const restaurants = collection(db, 'restaurants')

/** Every restaurant, drafts included. Only admins may list without a status filter. */
export async function listAllRestaurants(): Promise<RestaurantDoc[]> {
  const snap = await getDocs(restaurants)
  return snap.docs.map((d) => ({ id: d.id, data: d.data() as Partial<StoredRestaurant> }))
}

export async function getRestaurant(id: string): Promise<RestaurantDoc | null> {
  const snap = await getDoc(doc(restaurants, id))
  return snap.exists() ? { id: snap.id, data: snap.data() as Partial<StoredRestaurant> } : null
}

export async function restaurantExists(id: string): Promise<boolean> {
  try {
    return (await getDoc(doc(restaurants, id))).exists()
  } catch {
    return false
  }
}

export async function saveRestaurant(id: string, patch: Partial<StoredRestaurant>, opts: { isNew: boolean; uid: string }) {
  await setDoc(
    doc(restaurants, id),
    {
      ...patch,
      updatedAt: serverTimestamp(),
      ...(opts.isNew ? { slug: id, createdAt: serverTimestamp(), createdBy: opts.uid, popularity: 0 } : {}),
    },
    { merge: true },
  )
}

export async function deleteRestaurant(id: string) {
  await deleteDoc(doc(restaurants, id))
}

export type UploadKind = 'cover' | 'gallery' | 'menu' | 'logo' | 'offer'

/** Uploads an image to the site's Cloudinary account and returns its address. */
export async function uploadImage(file: File, restaurantId: string, kind: UploadKind): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('მხოლოდ სურათის ატვირთვა შეიძლება.')
  if (file.size > 5 * 1024 * 1024) throw new Error('სურათი 5 მბ-ზე დიდია.')
  const body = new FormData()
  body.append('file', file)
  body.append('upload_preset', cloudinary.uploadPreset)
  body.append('folder', `restaurants/${restaurantId}/${kind === 'offer' ? 'gallery' : kind}`)
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudinary.cloudName}/image/upload`, { method: 'POST', body })
  const json = (await res.json().catch(() => ({}))) as { secure_url?: string; error?: { message?: string } }
  if (!res.ok || !json.secure_url) throw new Error(json.error?.message ? `ატვირთვა ვერ მოხერხდა: ${json.error.message}` : 'ატვირთვა ვერ მოხერხდა.')
  return json.secure_url
}

export type UserRow = { uid: string; name: string; email: string; role: Role; status: string; managedRestaurantIds: string[] }

export async function listUsers(): Promise<UserRow[]> {
  const snap = await getDocs(collection(db, 'users'))
  return snap.docs
    .map((d) => {
      const x = d.data()
      return {
        uid: d.id,
        name: x.name ?? '',
        email: x.email ?? '',
        role: (x.role as Role) ?? 'user',
        status: x.status ?? 'active',
        managedRestaurantIds: Array.isArray(x.managedRestaurantIds) ? x.managedRestaurantIds : [],
      }
    })
    .sort((a, b) => a.email.localeCompare(b.email))
}

export async function updateUserAccess(uid: string, data: { role: Role; managedRestaurantIds: string[]; status: string }) {
  await updateDoc(doc(db, 'users', uid), { ...data, updatedAt: serverTimestamp() })
}
