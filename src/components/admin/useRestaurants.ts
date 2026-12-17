'use client'

import { useCallback, useEffect, useState } from 'react'
import { useAdmin } from './AdminShell'
import type { RestaurantDoc } from '@/lib/firebase/admin'
import { errorMessage } from '@/lib/firebase/errors'

/** Every restaurant for admins; the ones they manage for managers. */
export function useRestaurants() {
  const { isAdmin, managedIds } = useAdmin()
  const [list, setList] = useState<RestaurantDoc[] | null>(null)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setError('')
    try {
      const m = await import('@/lib/firebase/admin')
      const rows = isAdmin ? await m.listAllRestaurants() : (await Promise.all(managedIds.map((id) => m.getRestaurant(id)))).filter((x): x is RestaurantDoc => x !== null)
      setList(rows.sort((a, b) => (a.data.name?.ka ?? a.id).localeCompare(b.data.name?.ka ?? b.id)))
    } catch (e) {
      setError(errorMessage(e, 'რესტორნები ვერ ჩაიტვირთა.'))
      setList([])
    }
  }, [isAdmin, managedIds])

  useEffect(() => {
    void load()
  }, [load])

  return { list, error, reload: load }
}
