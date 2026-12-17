'use client'

import { useCallback, useEffect, useState } from 'react'
import type { User } from 'firebase/auth'
import type { Profile } from './types'

export type AuthState =
  | { status: 'loading' }
  | { status: 'out' }
  | { status: 'in'; user: User; profile: Profile | null; profileError?: boolean }

/** Sign-in state. Loads the sign-in code only on pages that ask for it. */
export function useAuth() {
  const [state, setState] = useState<AuthState>({ status: 'loading' })
  const [tick, setTick] = useState(0)

  useEffect(() => {
    let alive = true
    let unsub = () => {}
    import('./firebase/auth')
      .then((m) => {
        if (!alive) return
        unsub = m.onUser(async (u) => {
          if (!alive) return
          if (!u) return setState({ status: 'out' })
          setState((s) => (s.status === 'in' && s.user.uid === u.uid ? s : { status: 'in', user: u, profile: null }))
          try {
            const profile = await m.loadProfile(u)
            if (alive) setState({ status: 'in', user: u, profile })
          } catch {
            if (alive) setState({ status: 'in', user: u, profile: null, profileError: true })
          }
        })
      })
      .catch(() => alive && setState({ status: 'out' }))
    return () => {
      alive = false
      unsub()
    }
  }, [tick])

  const refresh = useCallback(() => setTick((t) => t + 1), [])
  return { state, refresh }
}

export const isAdminRole = (p: Profile | null | undefined) => p?.role === 'admin' || p?.role === 'super_admin'
export const isManagerRole = (p: Profile | null | undefined) => p?.role === 'restaurant_manager' && p.managedRestaurantIds.length > 0
