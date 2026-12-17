/** Brand, contacts and switches for the whole site. */
export const site = {
  name: 'Urigod.ge',
  brand: 'Urigod',
  url: 'https://www.urigod.ge',
  city: 'თბილისი',
  title: 'Urigod.ge — რესტორნები, მენიუები და მაგიდის დაჯავშნა თბილისში',
  description:
    'იპოვე რესტორანი, კაფე ან ბარი თბილისში: მენიუები ფოტოებით და ფასებით, სამუშაო საათები, შეთავაზებები და მაგიდის დაჯავშნა.',
  email: 'info@urigod.ge',
  whatsapp: '995555922389',
  whatsappLabel: '+995 555 92 23 89',
  /** Urigod's own social pages. A link shows in the footer only once it is filled in. */
  social: { instagram: '', facebook: '', tiktok: '' },
  /**
   * Sample restaurants (src/lib/demo.ts) fill the site while few real ones are published.
   * They are labelled as demo everywhere and cannot be booked. Set to false to hide them.
   */
  showDemo: true,
}

export const whatsappLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

export const absoluteUrl = (path = '/') => `${site.url}${path === '/' ? '' : path}`

export const venuePath = (slug: string) => `/restaurants/${slug}`
