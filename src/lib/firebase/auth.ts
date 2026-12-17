'use client'

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
  type User,
} from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore'
import type { Profile, Role } from '../types'
import { UID_KEY } from '../favorites-store'
import { auth, db } from './client'

export type { User }

export function onUser(cb: (u: User | null) => void) {
  return onAuthStateChanged(auth, (u) => {
    try {
      if (u) localStorage.setItem(UID_KEY, u.uid)
      else localStorage.removeItem(UID_KEY)
    } catch {}
    cb(u)
  })
}

const defaultName = (u: User) => (u.displayName || u.email?.split('@')[0] || 'სტუმარი').slice(0, 80)

/** The account's profile document; created on first sign-in if an older account has none. */
export async function loadProfile(u: User): Promise<Profile> {
  const ref = doc(db, 'users', u.uid)
  const snap = await getDoc(ref)
  if (snap.exists()) {
    const d = snap.data()
    return {
      uid: u.uid,
      name: typeof d.name === 'string' ? d.name : defaultName(u),
      email: typeof d.email === 'string' ? d.email : (u.email ?? ''),
      phone: typeof d.phone === 'string' ? d.phone : undefined,
      role: (d.role as Role) ?? 'user',
      status: typeof d.status === 'string' ? d.status : 'active',
      managedRestaurantIds: Array.isArray(d.managedRestaurantIds) ? d.managedRestaurantIds : [],
    }
  }
  const profile: Profile = { uid: u.uid, name: defaultName(u), email: u.email ?? '', role: 'user', status: 'active', managedRestaurantIds: [] }
  await setDoc(ref, { uid: u.uid, name: profile.name, email: profile.email, role: 'user', status: 'active', managedRestaurantIds: [], createdAt: serverTimestamp() })
  return profile
}

async function sendVerification(u: User) {
  try {
    await sendEmailVerification(u, { url: `${window.location.origin}/account` })
  } catch {
    // The site's address may not be on the sign-in provider's allowed list yet; send a plain link instead.
    await sendEmailVerification(u).catch(() => {})
  }
}

export async function register(name: string, email: string, password: string) {
  const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password)
  const clean = name.trim().slice(0, 80)
  await updateProfile(user, { displayName: clean }).catch(() => {})
  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    name: clean,
    email: user.email ?? email.trim(),
    role: 'user',
    status: 'active',
    managedRestaurantIds: [],
    createdAt: serverTimestamp(),
  })
  void sendVerification(user)
  return user
}

export async function signIn(email: string, password: string) {
  const { user } = await signInWithEmailAndPassword(auth, email.trim(), password)
  return user
}

export const resetPassword = (email: string) => sendPasswordResetEmail(auth, email.trim())

export const resendVerification = () => (auth.currentUser ? sendVerification(auth.currentUser) : Promise.resolve())

export const signOut = () => firebaseSignOut(auth)

export async function updateMyProfile(uid: string, data: { name: string; phone: string }) {
  await updateDoc(doc(db, 'users', uid), { name: data.name.trim().slice(0, 80), phone: data.phone.trim().slice(0, 30), updatedAt: serverTimestamp() })
}
