import { getSummaries } from '@/lib/venues'

export const revalidate = 60

/** The small list the header search runs on in the browser. */
export async function GET() {
  const list = await getSummaries()
  return Response.json(list, { headers: { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' } })
}
