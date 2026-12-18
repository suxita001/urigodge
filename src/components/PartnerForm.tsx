'use client'

import { useState } from 'react'
import { Mail, Send } from 'lucide-react'
import { WhatsappIcon } from './icons'
import { site, whatsappLink } from '@/lib/site'
import { neighborhoods } from '@/lib/taxonomy'
import { validPhone } from '@/lib/format'

/**
 * The request is sent from the visitor's own WhatsApp or mail app, with everything filled in —
 * nothing is stored on the site.
 */
export function PartnerForm() {
  const [v, setV] = useState({ venue: '', person: '', phone: '', district: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sentVia, setSentVia] = useState<'' | 'whatsapp' | 'email'>('')
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV((s) => ({ ...s, [k]: e.target.value }))

  const text = () =>
    [
      'გამარჯობა! მინდა რესტორნის დამატება Urigod.ge-ზე.',
      `რესტორანი: ${v.venue.trim()}`,
      v.district ? `რაიონი: ${neighborhoods[v.district as keyof typeof neighborhoods]}` : '',
      `საკონტაქტო პირი: ${v.person.trim()}`,
      `ტელეფონი: ${v.phone.trim()}`,
      v.message.trim() ? `\n${v.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')

  const validate = () => {
    const e: Record<string, string> = {}
    if (v.venue.trim().length < 2) e.venue = 'შეიყვანე რესტორნის სახელი.'
    if (v.person.trim().length < 2) e.person = 'შეიყვანე სახელი.'
    if (!validPhone(v.phone)) e.phone = 'შეიყვანე ტელეფონის ნომერი.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const send = (via: 'whatsapp' | 'email') => {
    if (!validate()) return
    const href = via === 'whatsapp' ? whatsappLink(text()) : `mailto:${site.email}?subject=${encodeURIComponent(`რესტორნის დამატება — ${v.venue.trim()}`)}&body=${encodeURIComponent(text())}`
    if (via === 'whatsapp') window.open(href, '_blank', 'noopener,noreferrer')
    else window.location.href = href
    setSentVia(via)
  }

  const field = (k: keyof typeof v, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label className="label" htmlFor={`pf-${k}`}>
        {label}
      </label>
      <input id={`pf-${k}`} className="field" value={v[k]} onChange={set(k)} aria-invalid={Boolean(errors[k])} {...props} />
      {errors[k] ? <p className="mt-1 text-sm text-accent">{errors[k]}</p> : null}
    </div>
  )

  return (
    <form
      className="space-y-4"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        send('whatsapp')
      }}
    >
      {field('venue', 'რესტორნის სახელი', { maxLength: 80, autoComplete: 'organization' })}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {field('person', 'შენი სახელი', { maxLength: 80, autoComplete: 'name' })}
        {field('phone', 'ტელეფონი', { type: 'tel', maxLength: 30, autoComplete: 'tel', inputMode: 'tel', placeholder: '5XX XX XX XX' })}
      </div>
      <div>
        <label className="label" htmlFor="pf-district">
          რაიონი
        </label>
        <select id="pf-district" className="field" value={v.district} onChange={set('district')}>
          <option value="">აირჩიე</option>
          {Object.entries(neighborhoods).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="pf-message">
          დამატებითი ინფორმაცია <span className="font-normal text-faint">(არასავალდებულო)</span>
        </label>
        <textarea id="pf-message" className="field min-h-24 resize-y" value={v.message} onChange={set('message')} maxLength={600} placeholder="სამზარეულო, ფილიალების რაოდენობა, გინდა თუ არა ონლაინ ჯავშანი…" />
      </div>
      <div className="flex flex-wrap gap-2 pt-1">
        <button type="submit" className="btn btn-primary h-12 grow basis-[15rem]">
          <WhatsappIcon className="size-5" />
          WhatsApp-ით გაგზავნა
        </button>
        <button type="button" className="btn btn-outline h-12 grow basis-[15rem]" onClick={() => send('email')}>
          <Mail className="size-5" aria-hidden="true" />
          ელფოსტით გაგზავნა
        </button>
      </div>
      {sentVia ? (
        <p className="flex items-start gap-2 rounded-lg bg-green-soft px-3 py-2.5 text-sm text-green" role="status">
          <Send className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {sentVia === 'whatsapp' ? 'WhatsApp-ში შეტყობინება უკვე შევსებულია — დააჭირე გაგზავნას.' : 'ფოსტის პროგრამაში წერილი შევსებულია — დააჭირე გაგზავნას.'} მალე დაგიკავშირდებით.
        </p>
      ) : (
        <p className="text-xs text-muted">შეტყობინება გაიხსნება შენს WhatsApp-ში ან ფოსტაში — საიტზე არაფერი ინახება.</p>
      )}
    </form>
  )
}
