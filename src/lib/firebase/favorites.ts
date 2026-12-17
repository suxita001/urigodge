'use client'

import { collection, deleteDoc, doc, getDocs, serverTimestamp, setDoc } from 'firebase/firestore'
import { db } from './client'

const col = (uid: string) => collection(db, 'users', uid, 'favorites')

export async function addFavorite(uid: string, slug: string) {
  await setDoc(doc(col(uid), slug), { restaurantId: slug, createdAt: serverTimestamp() })
}

export async function removeFavorite(uid: string, slug: string) {
  await deleteDoc(doc(col(uid), slug))
}

export async function listFavorites(uid: string): Promise<string[]> {
  const snap = await getDocs(col(uid))
  return snap.docs.map((d) => d.id)
}
