import 'server-only'
import { firebaseConfig } from './firebase/config'
import type { StoredRestaurant } from './types'

/**
 * Server-side reads of published restaurants through the Firestore REST API. No credentials:
 * the security rules let anyone read restaurants whose status is "published".
 */
const BASE = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents`

type FsValue = {
  stringValue?: string
  integerValue?: string
  doubleValue?: number
  booleanValue?: boolean
  nullValue?: null
  timestampValue?: string
  arrayValue?: { values?: FsValue[] }
  mapValue?: { fields?: Record<string, FsValue> }
  geoPointValue?: { latitude: number; longitude: number }
  referenceValue?: string
}

function decode(v: FsValue): unknown {
  if (v.stringValue !== undefined) return v.stringValue
  if (v.integerValue !== undefined) return Number(v.integerValue)
  if (v.doubleValue !== undefined) return v.doubleValue
  if (v.booleanValue !== undefined) return v.booleanValue
  if (v.timestampValue !== undefined) return v.timestampValue
  if (v.arrayValue !== undefined) return (v.arrayValue.values ?? []).map(decode)
  if (v.mapValue !== undefined) return decodeFields(v.mapValue.fields)
  if (v.geoPointValue !== undefined) return { lat: v.geoPointValue.latitude, lng: v.geoPointValue.longitude }
  if (v.referenceValue !== undefined) return v.referenceValue
  return null
}

function decodeFields(fields: Record<string, FsValue> = {}): Record<string, unknown> {
  return Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, decode(v)]))
}

export type StoredDoc = { id: string; data: Partial<StoredRestaurant> }

export async function fetchPublishedRestaurants(): Promise<StoredDoc[]> {
  const res = await fetch(`${BASE}:runQuery`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'restaurants' }],
        where: { fieldFilter: { field: { fieldPath: 'status' }, op: 'EQUAL', value: { stringValue: 'published' } } },
        limit: 500,
      },
    }),
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`Firestore ${res.status}`)
  const rows = (await res.json()) as { document?: { name: string; fields?: Record<string, FsValue> } }[]
  return rows
    .filter((r) => r.document)
    .map((r) => ({ id: r.document!.name.split('/').pop()!, data: decodeFields(r.document!.fields) as Partial<StoredRestaurant> }))
}
