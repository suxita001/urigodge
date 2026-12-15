import { site } from './site'

/**
 * პერსონალური დემოები: კონკრეტული ბიზნესისთვის აწყობილი საიტები, რომლებსაც მფლობელს ბმულით უგზავნი.
 * მთავარ საიტზე არსად ჩანს, Google-ში არ ინდექსირდება. სია ჩანს მხოლოდ urigod.ge/p გვერდზე.
 *
 * ახლის დასამატებლად: ჩაამატე ჩანაწერი აქ და შექმენი გვერდი src/app/p/<slug>/page.tsx.
 */
export type Personal = {
  /** ბმულის ბოლო ნაწილი: urigod.ge/p/<slug> */
  slug: string
  /** ბიზნესის სახელი, როგორც თავად წერენ. */
  name: string
  /** რა ბიზნესია (სიაში ჩანს). */
  niche: string
  /** მფლობელის WhatsApp, ციფრებით, 995-ით: ღილაკი „გაუგზავნე“ პირდაპირ მათთან გახსნის ჩატს. */
  whatsapp: string
  /** როდის მომზადდა (YYYY-MM-DD). */
  created: string
}

export const personal: Personal[] = [
  {
    slug: 'skiclub',
    name: 'Ski Club Georgia',
    niche: 'თხილამურისა და სნოუბორდის სკოლა',
    whatsapp: '995551332266',
    created: '2026-12-15',
  },
]

/** პერსონალური შეთავაზება: ფასი ლარში (დომეინი შედის) და ვადა. */
export const offer = { price: 300, time: '48 საათში' }

export function personalUrl(slug: string): string {
  return `${site.url}/p/${slug}`
}

/** ტექსტი, რომლითაც დემოს მფლობელს უგზავნი. */
export function pitchText(p: Personal): string {
  return `გამარჯობა! ${p.name}-ისთვის საიტის დემო მოვამზადე, ნახეთ როგორ გამოჩნდებით: ${personalUrl(p.slug)}\n\nთუ მოგეწონებათ, ${offer.time} ავამუშავებთ თქვენს დომეინზე — ${offer.price}₾, დომეინი შედის. გადაიხდით მხოლოდ მაშინ, თუ მოგეწონათ.`
}

/** WhatsApp-ის ბმული, რომელიც მფლობელთან ჩატს ხსნის მზა ტექსტით. */
export function pitchLink(p: Personal): string {
  return `https://wa.me/${p.whatsapp}?text=${encodeURIComponent(pitchText(p))}`
}
