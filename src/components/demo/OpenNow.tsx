'use client'

import { useEffect, useState } from 'react'

/** Opening hours: days are 0 = Sunday … 6 = Saturday, times are "HH:MM" in Tbilisi time. */
export type Hours = { days: number[]; open: string; close: string }[]

const dayNames = ['კვირას', 'ორშაბათს', 'სამშაბათს', 'ოთხშაბათს', 'ხუთშაბათს', 'პარასკევს', 'შაბათს']

function minutes(t: string) {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

/** Day of week and minutes since midnight in Tbilisi, whatever the visitor's own time zone. */
function tbilisiNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Tbilisi',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, min: Number(get('hour')) * 60 + Number(get('minute')) }
}

function status(hours: Hours) {
  const { day, min } = tbilisiNow()
  const today = hours.find((h) => h.days.includes(day))
  if (today && min >= minutes(today.open) && min < minutes(today.close)) {
    return { open: true, text: `ღიაა · დაიკეტება ${today.close}-ზე` }
  }
  if (today && min < minutes(today.open)) return { open: false, text: `დაკეტილია · გაიხსნება ${today.open}-ზე` }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7
    const next = hours.find((h) => h.days.includes(d))
    if (next) return { open: false, text: `დაკეტილია · გაიხსნება ${i === 1 ? 'ხვალ' : dayNames[d]} ${next.open}-ზე` }
  }
  return { open: false, text: 'დაკეტილია' }
}

/**
 * "Open now · closes at 20:00" / "Closed · opens tomorrow at 10:00", worked out from the hours in Tbilisi time.
 * Renders nothing on the server (the time is only known in the browser), then fills in and updates every minute.
 */
export function OpenNow({
  hours,
  className = '',
  dotOpen = '#22c55e',
  dotClosed = '#ef4444',
}: {
  hours: Hours
  className?: string
  dotOpen?: string
  dotClosed?: string
}) {
  const [s, setS] = useState<{ open: boolean; text: string } | null>(null)
  useEffect(() => {
    const tick = () => setS(status(hours))
    tick()
    const id = setInterval(tick, 60_000)
    return () => clearInterval(id)
  }, [hours])

  return (
    <span className={`inline-flex min-h-[1.5em] items-center gap-2 ${className}`} aria-live="polite">
      {s ? (
        <>
          <span className="relative flex size-2 shrink-0" aria-hidden="true">
            {s.open ? <span className="absolute inset-0 animate-ping rounded-full opacity-60" style={{ background: dotOpen }} /> : null}
            <span className="relative size-2 rounded-full" style={{ background: s.open ? dotOpen : dotClosed }} />
          </span>
          {s.text}
        </>
      ) : null}
    </span>
  )
}
