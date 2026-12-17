'use client'

import { useSyncExternalStore } from 'react'

/*
 * Favorites live in this browser (localStorage), so they work without an account.
 * When someone is signed in, every change is also saved to their account (users/{uid}/favorites),
 * and the account's list is merged in when they open "რჩეულები" or their account page.
 */
const KEY = 'urigod-favorites'
export const UID_KEY = 'urigod-uid'

const EMPTY: string[] = []
let cache: string[] | null = null
const listeners = new Set<() => void>()

function read(): string[] {
  if (cache) return cache
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]')
    cache = Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []
  } catch {
    cache = []
  }
  return cache!
}

function write(list: string[]) {
  cache = list
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {}
  listeners.forEach((l) => l())
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null
      cb()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(cb)
    window.removeEventListener('storage', onStorage)
  }
}

export function useFavorites(): string[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY)
}

/** null on the server and during hydration, so pages can tell "not loaded yet" from "empty". */
export function useFavoritesReady(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
}

function signedInUid(): string | null {
  try {
    return localStorage.getItem(UID_KEY)
  } catch {
    return null
  }
}

export async function toggleFavorite(slug: string): Promise<boolean> {
  const list = read()
  const on = !list.includes(slug)
  write(on ? [slug, ...list] : list.filter((x) => x !== slug))
  const uid = signedInUid()
  if (uid) {
    try {
      const remote = await import('./firebase/favorites')
      await (on ? remote.addFavorite(uid, slug) : remote.removeFavorite(uid, slug))
    } catch (e) {
      console.warn('Saving the favorite to the account failed', e)
    }
  }
  return on
}

/** Adds the account's favorites to this browser and returns the ones only this browser had. */
export function mergeFavorites(remote: string[]): string[] {
  const local = read()
  const merged = [...local, ...remote.filter((x) => !local.includes(x))]
  if (merged.length !== local.length) write(merged)
  return local.filter((x) => !remote.includes(x))
}
