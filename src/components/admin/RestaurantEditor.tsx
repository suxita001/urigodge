'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ExternalLink, LoaderCircle, Plus, Star, Trash2 } from 'lucide-react'
import { useAdmin } from './AdminShell'
import { Card, Field, ImageField, MoveButtons, PriceInput, move, newId } from './fields'
import { problems, toDraft, toPatch, type Draft } from './draft'
import { Photo } from '../Photo'
import { errorMessage } from '@/lib/firebase/errors'
import { slugify } from '@/lib/format'
import { venuePath } from '@/lib/site'
import { categories, cuisines, dayKeys, dayNames, dishTags, features, neighborhoods } from '@/lib/taxonomy'
import type { CategoryId, CuisineId, DayKey, DishTag, NeighborhoodId, StoredMenuItem, StoredOffer, StoredRestaurant } from '@/lib/types'

const sections = [
  ['basics', 'ძირითადი'],
  ['contact', 'მისამართი'],
  ['hours', 'საათები'],
  ['photos', 'ფოტოები'],
  ['menu', 'მენიუ'],
  ['offers', 'შეთავაზებები'],
  ['booking', 'ჯავშანი'],
] as const

function Toggle({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <label className={`flex items-center gap-3 text-[0.9375rem] ${disabled ? 'opacity-50' : 'cursor-pointer'}`}>
      <span className="relative inline-flex shrink-0">
        <input type="checkbox" className="peer sr-only" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
        <span className="h-6 w-10 rounded-full bg-line-2 transition peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent" />
        <span className="absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition peer-checked:translate-x-4" />
      </span>
      {label}
    </label>
  )
}

export function RestaurantEditor({ id, initial, isNew }: { id: string; initial: Partial<StoredRestaurant> | null; isNew: boolean }) {
  const { isAdmin, user } = useAdmin()
  const router = useRouter()
  const [draft, setDraft] = useState<Draft>(() => toDraft(id, initial ?? {}))
  const [saved, setSaved] = useState(() => JSON.stringify(toDraft(id, initial ?? {})))
  const [slugTouched, setSlugTouched] = useState(false)
  const [state, setState] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [errors, setErrors] = useState<string[]>([])
  const [existing, setExisting] = useState(initial)
  const dirty = useMemo(() => JSON.stringify(draft) !== saved, [draft, saved])
  const set = (p: Partial<Draft>) => setDraft((d) => ({ ...d, ...p }))
  const rid = isNew ? draft.slug : id

  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const save = async () => {
    const p = problems(draft, isNew)
    setErrors(p)
    if (p.length) return
    setState('saving')
    try {
      const m = await import('@/lib/firebase/admin')
      if (isNew && (await m.restaurantExists(draft.slug))) {
        setErrors(['ამ ბმულით რესტორანი უკვე არსებობს — აირჩიე სხვა.'])
        setState('idle')
        return
      }
      await m.saveRestaurant(rid, toPatch(draft, existing, isAdmin), { isNew, uid: user.uid })
      setSaved(JSON.stringify(draft))
      setState('saved')
      if (isNew) {
        router.replace(`/admin/restaurants/edit?id=${encodeURIComponent(rid)}`)
        return
      }
      const fresh = await m.getRestaurant(rid)
      if (fresh) setExisting(fresh.data)
    } catch (e) {
      setErrors([errorMessage(e, 'შენახვა ვერ მოხერხდა.')])
      setState('idle')
    }
  }

  const remove = async () => {
    if (!window.confirm(`წავშალოთ „${draft.name.ka || id}“ სამუდამოდ? ამის გაუქმება შეუძლებელია.`)) return
    try {
      const m = await import('@/lib/firebase/admin')
      await m.deleteRestaurant(id)
      router.replace('/admin/restaurants')
    } catch (e) {
      setErrors([errorMessage(e)])
    }
  }

  /* ---------- menu helpers ---------- */
  const setSection = (si: number, p: Partial<Draft['menu'][number]>) => set({ menu: draft.menu.map((s, i) => (i === si ? { ...s, ...p } : s)) })
  const setItem = (si: number, ii: number, p: Partial<StoredMenuItem>) => setSection(si, { items: draft.menu[si].items.map((it, j) => (j === ii ? { ...it, ...p } : it)) })
  const newItem = (): StoredMenuItem => ({ id: newId(), name: { ka: '', en: '' }, description: { ka: '', en: '' }, price: 0, available: true })
  const setOffer = (oi: number, p: Partial<StoredOffer>) => set({ offers: draft.offers.map((o, i) => (i === oi ? { ...o, ...p } : o)) })
  const setDay = (d: DayKey, p: { open?: string; close?: string; closed?: boolean }) => {
    const cur = draft.openingHours[d] ?? { open: '12:00', close: '23:00' }
    set({ openingHours: { ...draft.openingHours, [d]: { ...cur, ...p } } })
  }

  return (
    <div className="pb-28">
      <Link href="/admin/restaurants" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden="true" />
        რესტორნები
      </Link>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">{isNew ? 'ახალი რესტორანი' : draft.name.ka || id}</h1>
        {!isNew && existing?.status === 'published' ? (
          <a href={venuePath(id)} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
            <ExternalLink className="size-4" aria-hidden="true" />
            საიტზე ნახვა
          </a>
        ) : null}
      </div>

      <nav className="scroller sticky top-[6.75rem] z-20 -mx-4 mt-4 flex gap-1 overflow-x-auto border-b border-line bg-bg px-4 py-2 sm:mx-0 sm:px-0" aria-label="რედაქტორის ნაწილები">
        {sections.map(([sid, label]) => (
          <a key={sid} href={`#${sid}`} className="chip shrink-0">
            {label}
          </a>
        ))}
      </nav>

      <div className="mt-5 space-y-5">
        <Card id="basics" title="ძირითადი ინფორმაცია">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field label="სახელი (ქართულად)">
              <input
                className="field"
                value={draft.name.ka}
                maxLength={80}
                onChange={(e) => set({ name: { ...draft.name, ka: e.target.value }, ...(isNew && !slugTouched ? { slug: slugify(draft.name.en || e.target.value) } : {}) })}
              />
            </Field>
            <Field label="სახელი (ლათინურად)" hint="არასავალდებულო, მაგ. Tkemlis Baghi">
              <input
                className="field"
                value={draft.name.en}
                maxLength={80}
                onChange={(e) => set({ name: { ...draft.name, en: e.target.value }, ...(isNew && !slugTouched ? { slug: slugify(e.target.value || draft.name.ka) } : {}) })}
              />
            </Field>
            <Field label="ბმული (slug)" hint={isNew ? `urigod.ge/restaurants/${draft.slug || '…'} — შემდეგ ვეღარ შეიცვლება` : 'ბმული არ იცვლება'}>
              <input
                className="field font-mono text-sm"
                value={draft.slug}
                disabled={!isNew}
                maxLength={60}
                onChange={(e) => {
                  setSlugTouched(true)
                  set({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })
                }}
              />
            </Field>
            <Field label="ტიპი">
              <select className="field" value={draft.category} onChange={(e) => set({ category: e.target.value as CategoryId })}>
                {Object.entries(categories).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="რაიონი">
              <select className="field" value={draft.neighborhood} onChange={(e) => set({ neighborhood: e.target.value as NeighborhoodId | '' })}>
                <option value="">—</option>
                {Object.entries(neighborhoods).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </Field>
            <div>
              <span className="label">ფასის დონე</span>
              <div className="grid grid-cols-3 gap-2">
                {([1, 2, 3] as const).map((p) => (
                  <button key={p} type="button" className="chip justify-center" aria-pressed={draft.priceLevel === p} onClick={() => set({ priceLevel: p })}>
                    {'₾'.repeat(p)}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 items-end gap-3 md:col-span-2 md:max-w-md">
              <Field label="საშუალო ჩეკი, დან (₾)">
                <input className="field" inputMode="numeric" value={draft.avgFrom} onChange={(e) => set({ avgFrom: e.target.value.replace(/[^0-9]/g, '') })} />
              </Field>
              <Field label="მდე (₾)">
                <input className="field" inputMode="numeric" value={draft.avgTo} onChange={(e) => set({ avgTo: e.target.value.replace(/[^0-9]/g, '') })} />
              </Field>
            </div>
            <Field label="მოკლე აღწერა" hint="ერთი წინადადება ბარათზე და ძიებაში" className="md:col-span-2">
              <input className="field" value={draft.shortDescription.ka} maxLength={140} onChange={(e) => set({ shortDescription: { ...draft.shortDescription, ka: e.target.value } })} />
            </Field>
            <Field label="აღწერა" className="md:col-span-2">
              <textarea className="field min-h-28 resize-y" value={draft.description.ka} maxLength={1500} onChange={(e) => set({ description: { ...draft.description, ka: e.target.value } })} />
            </Field>
          </div>
          <div className="mt-5">
            <span className="label">სამზარეულო</span>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(cuisines) as CuisineId[]).map((c) => (
                <button key={c} type="button" className="chip" aria-pressed={draft.cuisine.includes(c)} onClick={() => set({ cuisine: draft.cuisine.includes(c) ? draft.cuisine.filter((x) => x !== c) : [...draft.cuisine, c] })}>
                  {cuisines[c]}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5">
            <span className="label">მახასიათებლები</span>
            <div className="flex flex-wrap gap-2">
              {Object.entries(features).map(([k, v]) => (
                <button key={k} type="button" className="chip" aria-pressed={draft.features.includes(k)} onClick={() => set({ features: draft.features.includes(k) ? draft.features.filter((x) => x !== k) : [...draft.features, k] })}>
                  {v}
                </button>
              ))}
            </div>
          </div>
        </Card>

        <Card id="contact" title="მისამართი და კონტაქტი">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field label="მისამართი" className="md:col-span-2">
              <input className="field" value={draft.address.ka} maxLength={160} onChange={(e) => set({ address: { ...draft.address, ka: e.target.value } })} placeholder="ქუჩა, ნომერი" />
            </Field>
            <Field label="ტელეფონი">
              <input className="field" type="tel" value={draft.phone} maxLength={30} onChange={(e) => set({ phone: e.target.value })} placeholder="+995 5XX XX XX XX" />
            </Field>
            <Field label="ვებსაიტი">
              <input className="field" type="url" value={draft.website} onChange={(e) => set({ website: e.target.value })} placeholder="https://" />
            </Field>
            <Field label="Instagram">
              <input className="field" type="url" value={draft.instagram} onChange={(e) => set({ instagram: e.target.value })} placeholder="https://instagram.com/…" />
            </Field>
            <Field label="Facebook">
              <input className="field" type="url" value={draft.facebook} onChange={(e) => set({ facebook: e.target.value })} placeholder="https://facebook.com/…" />
            </Field>
            <Field label="რუკის ბმული" hint="Google Maps-ის ბმული" className="md:col-span-2">
              <input className="field" type="url" value={draft.mapsUrl} onChange={(e) => set({ mapsUrl: e.target.value })} placeholder="https://maps.app.goo.gl/…" />
            </Field>
            <div className="grid grid-cols-2 gap-3 md:col-span-2 md:max-w-md">
              <Field label="განედი (lat)" hint="„ჩემთან ახლოს“ ძიებისთვის">
                <input className="field" inputMode="decimal" value={draft.lat} onChange={(e) => set({ lat: e.target.value })} placeholder="41.7" />
              </Field>
              <Field label="გრძედი (lng)">
                <input className="field" inputMode="decimal" value={draft.lng} onChange={(e) => set({ lng: e.target.value })} placeholder="44.8" />
              </Field>
            </div>
          </div>
        </Card>

        <Card
          id="hours"
          title="სამუშაო საათები"
          text="შუაღამის შემდეგ დაკეტვისთვის მიუთითე მაგ. 02:00."
          actions={
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                const mon = draft.openingHours.mon ?? { open: '12:00', close: '23:00' }
                set({ openingHours: Object.fromEntries(dayKeys.map((d) => [d, { ...mon }])) })
              }}
            >
              ორშაბათის საათები ყველა დღეზე
            </button>
          }
        >
          <ul className="divide-y divide-line">
            {dayKeys.map((d) => {
              const h = draft.openingHours[d]
              const closed = !h || h.closed
              return (
                <li key={d} className="flex flex-wrap items-center gap-3 py-2.5">
                  <span className="w-28 font-semibold">{dayNames[d]}</span>
                  <Toggle label={closed ? 'დაკეტილია' : 'ღიაა'} checked={!closed} onChange={(open) => setDay(d, { closed: !open })} />
                  {!closed ? (
                    <span className="flex w-full items-center gap-2 sm:w-auto">
                      <input type="time" className="field h-10 min-w-0 flex-1 sm:w-36 sm:flex-none" value={h?.open ?? '12:00'} onChange={(e) => setDay(d, { open: e.target.value })} aria-label={`${dayNames[d]} — გახსნა`} />
                      –
                      <input type="time" className="field h-10 min-w-0 flex-1 sm:w-36 sm:flex-none" value={h?.close ?? '23:00'} onChange={(e) => setDay(d, { close: e.target.value })} aria-label={`${dayNames[d]} — დაკეტვა`} />
                    </span>
                  ) : null}
                </li>
              )
            })}
          </ul>
        </Card>

        <Card id="photos" title="ფოტოები" text="მთავარი ფოტო ჩანს ბარათზე და გვერდის თავში. JPG ან PNG, 5 მბ-მდე.">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-[15rem_1fr]">
            <div>
              <span className="label">მთავარი ფოტო</span>
              <ImageField value={draft.coverImage} onChange={(coverImage) => set({ coverImage })} restaurantId={rid} kind="cover" label="მთავარი ფოტო" />
            </div>
            <div>
              <span className="label">გალერეა ({draft.images.length})</span>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {draft.images.map((src, i) => (
                  <li key={`${src}-${i}`} className="rounded-xl border border-line p-2">
                    <Photo src={src} alt={`ფოტო ${i + 1}`} ratio={4 / 3} widths={[320]} className="aspect-[4/3] w-full rounded-lg" />
                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-y-1">
                      <button type="button" className="btn btn-ghost btn-sm px-2" onClick={() => set({ coverImage: src })} title="მთავარ ფოტოდ" aria-label={`ფოტო ${i + 1} — მთავარ ფოტოდ`}>
                        <Star className={`size-4 ${draft.coverImage === src ? 'fill-star text-star' : ''}`} aria-hidden="true" />
                      </button>
                      <MoveButtons index={i} count={draft.images.length} label={`ფოტო ${i + 1}`} onMove={(to) => set({ images: move(draft.images, i, to) })} onRemove={() => set({ images: draft.images.filter((_, j) => j !== i) })} />
                    </div>
                  </li>
                ))}
                <li className="rounded-xl border border-dashed border-line-2 p-1.5">
                  <ImageField key={draft.images.length} value="" onChange={(src) => src && set({ images: [...draft.images, src] })} restaurantId={rid} kind="gallery" label="ახალი ფოტო" compact />
                </li>
              </ul>
            </div>
          </div>
        </Card>

        <Card
          id="menu"
          title="მენიუ"
          text={`${draft.menu.length} კატეგორია · ${draft.menu.reduce((n, s) => n + s.items.length, 0)} კერძი`}
          actions={
            <button type="button" className="btn btn-dark btn-sm" onClick={() => set({ menu: [...draft.menu, { id: newId(), name: { ka: '', en: '' }, items: [newItem()] }] })}>
              <Plus className="size-4" aria-hidden="true" />
              კატეგორია
            </button>
          }
        >
          {draft.menu.length ? (
            <div className="space-y-5">
              {draft.menu.map((s, si) => (
                <div key={s.id} className="rounded-xl border border-line bg-bg p-3 sm:p-4">
                  <div className="flex items-center gap-2">
                    <input className="field h-11 font-bold" value={s.name.ka} placeholder="კატეგორიის სახელი, მაგ. ცხელი კერძები" onChange={(e) => setSection(si, { name: { ...s.name, ka: e.target.value } })} aria-label="კატეგორიის სახელი" />
                    <MoveButtons
                      index={si}
                      count={draft.menu.length}
                      label={s.name.ka || 'კატეგორია'}
                      onMove={(to) => set({ menu: move(draft.menu, si, to) })}
                      onRemove={() => (s.items.length === 0 || window.confirm(`წავშალოთ კატეგორია „${s.name.ka}“ და მისი ${s.items.length} კერძი?`)) && set({ menu: draft.menu.filter((_, j) => j !== si) })}
                    />
                  </div>
                  <ul className="mt-3 space-y-3">
                    {s.items.map((it, ii) => (
                      <li key={it.id} className="grid grid-cols-1 gap-3 rounded-xl border border-line bg-surface p-3 sm:grid-cols-[auto_1fr_8rem]">
                        <ImageField size="sm" value={it.image} onChange={(image) => setItem(si, ii, { image: image || undefined })} restaurantId={rid} kind="menu" label={it.name.ka || 'კერძის ფოტო'} />
                        <div className="min-w-0 space-y-2">
                          <input className="field h-10" value={it.name.ka} placeholder="კერძის სახელი" onChange={(e) => setItem(si, ii, { name: { ...it.name, ka: e.target.value } })} aria-label="კერძის სახელი" />
                          <textarea className="field min-h-16 resize-y text-sm" value={it.description.ka} placeholder="აღწერა, შემადგენლობა, წონა" onChange={(e) => setItem(si, ii, { description: { ...it.description, ka: e.target.value } })} aria-label="აღწერა" />
                          <div className="flex flex-wrap gap-1.5">
                            {(Object.keys(dishTags) as DishTag[]).map((t) => (
                              <button
                                key={t}
                                type="button"
                                className="chip min-h-7 px-2.5 text-xs"
                                aria-pressed={(it.tags ?? []).includes(t)}
                                onClick={() => setItem(si, ii, { tags: (it.tags ?? []).includes(t) ? (it.tags ?? []).filter((x) => x !== t) : [...(it.tags ?? []), t] })}
                              >
                                {dishTags[t]}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <PriceInput value={it.price} onChange={(price) => setItem(si, ii, { price })} />
                          <Toggle label="მარაგშია" checked={it.available !== false} onChange={(available) => setItem(si, ii, { available })} />
                          <MoveButtons
                            index={ii}
                            count={s.items.length}
                            label={it.name.ka || 'კერძი'}
                            onMove={(to) => setSection(si, { items: move(s.items, ii, to) })}
                            onRemove={() => setSection(si, { items: s.items.filter((_, j) => j !== ii) })}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                  <button type="button" className="btn btn-ghost btn-sm mt-2" onClick={() => setSection(si, { items: [...s.items, newItem()] })}>
                    <Plus className="size-4" aria-hidden="true" />
                    კერძის დამატება
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted">მენიუ ცარიელია. დაამატე პირველი კატეგორია.</p>
          )}
        </Card>

        <Card
          id="offers"
          title="შეთავაზებები"
          text="აქტიური შეთავაზება ჩანს რესტორნის გვერდზე, ბარათზე და შეთავაზებების გვერდზე."
          actions={
            <button type="button" className="btn btn-dark btn-sm" onClick={() => set({ offers: [...draft.offers, { id: newId(), title: { ka: '', en: '' }, text: { ka: '', en: '' }, active: true }] })}>
              <Plus className="size-4" aria-hidden="true" />
              შეთავაზება
            </button>
          }
        >
          {draft.offers.length ? (
            <ul className="space-y-4">
              {draft.offers.map((o, oi) => (
                <li key={o.id} className="grid grid-cols-1 gap-4 rounded-xl border border-line bg-bg p-4 md:grid-cols-[13rem_1fr]">
                  <ImageField value={o.image} onChange={(image) => setOffer(oi, { image: image || undefined })} restaurantId={rid} kind="offer" label="შეთავაზების ფოტო" />
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Field label="სათაური" className="sm:col-span-2">
                      <input className="field" value={o.title.ka} maxLength={80} placeholder="მაგ. −20% ყველა პიცაზე" onChange={(e) => setOffer(oi, { title: { ...o.title, ka: e.target.value } })} />
                    </Field>
                    <Field label="ტექსტი" className="sm:col-span-2">
                      <textarea className="field min-h-16 resize-y" value={o.text.ka} maxLength={240} onChange={(e) => setOffer(oi, { text: { ...o.text, ka: e.target.value } })} />
                    </Field>
                    <Field label="ნიშანი" hint="მაგ. −20%, 24 ₾, 2 = 1">
                      <input className="field" value={o.badge ?? ''} maxLength={12} onChange={(e) => setOffer(oi, { badge: e.target.value })} />
                    </Field>
                    <Field label="როდის" hint="მაგ. ორშაბათი–პარასკევი, 12:00–16:00">
                      <input className="field" value={o.when ?? ''} maxLength={60} onChange={(e) => setOffer(oi, { when: e.target.value })} />
                    </Field>
                    <Field label="მოქმედებს (ბოლო დღე)" hint="ცარიელი — ვადის გარეშე">
                      <input type="date" className="field" value={o.until ?? ''} onChange={(e) => setOffer(oi, { until: e.target.value || undefined })} />
                    </Field>
                    <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
                      <Toggle label="აქტიური" checked={o.active !== false} onChange={(active) => setOffer(oi, { active })} />
                      <button type="button" className="btn btn-ghost btn-sm text-accent" onClick={() => set({ offers: draft.offers.filter((_, j) => j !== oi) })}>
                        <Trash2 className="size-4" aria-hidden="true" />
                        წაშლა
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">შეთავაზებები არ არის.</p>
          )}
        </Card>

        <Card id="booking" title="ჯავშანი და გამოქვეყნება">
          <div className="space-y-4">
            <Toggle label="ონლაინ ჯავშანი ჩართულია" checked={draft.bookingEnabled} disabled={!isAdmin} onChange={(bookingEnabled) => set({ bookingEnabled })} />
            {!isAdmin ? <p className="-mt-2 text-xs text-muted">ონლაინ ჯავშნის ჩასართავად მოგვწერე.</p> : null}
            <Toggle label="ჯავშნის მყისიერი დადასტურება" checked={draft.prefs.autoConfirm} onChange={(autoConfirm) => set({ prefs: { ...draft.prefs, autoConfirm } })} />
            <div className="grid grid-cols-1 max-w-2xl gap-3 sm:grid-cols-4">
              {(
                [
                  ['slotMinutes', 'ინტერვალი (წთ)', 15, 120],
                  ['durationMinutes', 'ხანგრძლივობა (წთ)', 30, 360],
                  ['maxParty', 'მაქს. სტუმარი', 1, 30],
                  ['daysAhead', 'დღე წინასწარ', 1, 90],
                ] as const
              ).map(([k, label, min, max]) => (
                <Field key={k} label={label}>
                  <input
                    type="number"
                    className="field"
                    min={min}
                    max={max}
                    value={draft.prefs[k]}
                    onChange={(e) => set({ prefs: { ...draft.prefs, [k]: Math.min(max, Math.max(min, Number(e.target.value) || min)) } })}
                  />
                </Field>
              ))}
            </div>
            {isAdmin ? (
              <div className="space-y-4 border-t border-line pt-4">
                <Toggle label="გამოქვეყნებულია საიტზე" checked={draft.status === 'published'} onChange={(on) => set({ status: on ? 'published' : 'draft' })} />
                <Toggle label="რჩეული (პოპულარულებში პირველი)" checked={draft.featured} onChange={(featured) => set({ featured })} />
              </div>
            ) : null}
          </div>
        </Card>

        {isAdmin && !isNew ? (
          <div className="flex justify-end">
            <button type="button" className="btn btn-ghost text-accent" onClick={remove}>
              <Trash2 className="size-4" aria-hidden="true" />
              რესტორნის წაშლა
            </button>
          </div>
        ) : null}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur-sm">
        <div className="container-x flex flex-wrap items-center gap-3 py-3">
          <div className="min-w-0 flex-1 text-sm" role="status" aria-live="polite">
            {errors.length ? (
              <span className="text-accent">{errors[0]}</span>
            ) : state === 'saving' ? (
              <span className="text-muted">ინახება…</span>
            ) : dirty ? (
              <span className="font-semibold text-amber">შეუნახავი ცვლილებებია</span>
            ) : state === 'saved' ? (
              <span className="text-green">შენახულია — საიტზე დაახლოებით ერთ წუთში გამოჩნდება.</span>
            ) : (
              <span className="text-muted">ცვლილებები არ არის.</span>
            )}
          </div>
          <button type="button" className="btn btn-primary" onClick={save} disabled={state === 'saving' || (!dirty && !isNew)}>
            {state === 'saving' ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : null}
            {isNew ? 'შექმნა' : 'შენახვა'}
          </button>
        </div>
      </div>
    </div>
  )
}
