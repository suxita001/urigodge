'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'
import { LoaderCircle } from 'lucide-react'
import { useAdmin } from '@/components/admin/AdminShell'
import { RestaurantEditor } from '@/components/admin/RestaurantEditor'
import type { RestaurantDoc } from '@/lib/firebase/admin'
import { errorMessage } from '@/lib/firebase/errors'

function EditorLoader() {
  const params = useSearchParams()
  const id = params.get('id') ?? ''
  const isNew = params.get('new') === '1' && !id
  const { isAdmin, managedIds } = useAdmin()
  const [doc, setDoc] = useState<RestaurantDoc | null | undefined>(isNew ? null : undefined)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isNew || !id) return
    setDoc(undefined)
    import('@/lib/firebase/admin')
      .then((m) => m.getRestaurant(id))
      .then((d) => (d ? setDoc(d) : setError('რესტორანი ვერ მოიძებნა.')))
      .catch((e) => setError(errorMessage(e)))
  }, [id, isNew])

  if (isNew && !isAdmin) return <p className="text-muted">ახალი რესტორნის დამატება მხოლოდ ადმინისტრატორს შეუძლია.</p>
  if (!isNew && !id) return <p className="text-muted">რესტორანი არ არის არჩეული.</p>
  if (!isNew && !isAdmin && !managedIds.includes(id)) return <p className="text-muted">ამ რესტორნის რედაქტირების უფლება არ გაქვს.</p>
  if (error) {
    return (
      <div>
        <p className="text-accent">{error}</p>
        <Link href="/admin/restaurants" className="mt-3 inline-block font-semibold underline">
          რესტორნების სია
        </Link>
      </div>
    )
  }
  if (doc === undefined) return <LoaderCircle className="mx-auto mt-10 size-8 animate-spin text-muted" aria-label="იტვირთება" />
  return <RestaurantEditor key={doc?.id ?? 'new'} id={doc?.id ?? ''} initial={doc?.data ?? null} isNew={isNew} />
}

export default function EditPage() {
  return (
    <Suspense fallback={<LoaderCircle className="mx-auto mt-10 size-8 animate-spin text-muted" aria-label="იტვირთება" />}>
      <EditorLoader />
    </Suspense>
  )
}
