/**
 * ყველა კონტაქტი, ფასი და ტექსტი, რომლის შეცვლაც მოგინდება, აქ არის.
 * შეცვალე მნიშვნელობები, შეინახე ფაილი და საიტი თავისით განახლდება.
 *
 * ფასები: price არის მხოლოდ რიცხვი ლარში (₾ თავისით დაემატება).
 */

/**
 * საიტის ორი ვარიანტი (ერთჯერადი გადახდა).
 * time: მზადების ვადა; ჩანს Hero-ში, ბარათზე ("მზადაა ...") და კითხვა-პასუხში.
 * revisions: რამდენი რაუნდი ცვლილება შედის.
 * featured: true = ბარათი გამოყოფილია ნიშნით "ყველაზე ხშირად ირჩევენ".
 */
const sites = [
  {
    id: 'site',
    name: 'საიტი',
    price: 300,
    period: 'ერთჯერადად',
    time: '48 საათში',
    revisions: 3,
    featured: true,
    description: 'საიტი 5 გვერდამდე: კლიენტი გპოულობს Google-ში, ნახულობს სერვისებს და ფასებს და ერთი შეხებით გწერს ან გირეკავს.',
    features: [
      '5 გვერდამდე',
      'ტელეფონზე მორგება',
      'WhatsApp, დარეკვა და Google Maps',
      'გალერეა და საკონტაქტო ფორმა',
      'Google Business პროფილი და Analytics',
      'დომეინი და ჰოსტინგი 1 წელი შედის',
    ],
  },
  {
    id: 'site-pro',
    name: 'საიტი ჯავშნით',
    price: 500,
    period: 'ერთჯერადად',
    time: '72 საათში',
    revisions: 5,
    featured: false,
    description: 'ბიზნესისთვის, რომელიც კლიენტებს ონლაინ ემსახურება: ჯავშანი ან კატალოგი, ორი ენა და ადმინ-პანელი.',
    features: [
      'ყველაფერი, რაც „საიტში“ შედის',
      'ონლაინ ჯავშანი ან მენიუ/კატალოგი',
      'ორენოვანი (ქართ./ინგლ.)',
      'ადმინ-პანელი: ფასებს და ფოტოებს თავად ცვლი',
      'ინტეგრაციები',
      'დომეინი და ჰოსტინგი 1 წელი შედის',
    ],
  },
] as const

/** საიტის მხარდაჭერა (ყოველთვიური, არასავალდებულო): პირველი წლის შემდეგ ან მეტი ცვლილებისთვის. */
const support = {
  name: 'საიტის მხარდაჭერა',
  price: 29,
  period: '/თვე',
  features: ['ჰოსტინგი', 'SSL', 'უსაფრთხოების ასლები', 'თვეში 2 პატარა ცვლილება'],
}

/** ყველაზე დაბალი ფასი და ყველაზე მოკლე ვადა: ჩანს Hero-ში და Google-ის აღწერაში. */
export const from = {
  site: Math.min(...sites.map((s) => s.price)),
  time: sites[0].time,
}

/** ინდივიდუალური პროექტის ბარათი (ფასების ბოლოს). */
const custom = {
  name: 'ინდივიდუალური',
  price: 'ფასი შეთანხმებით',
  time: 'შეთანხმებით',
  text: 'გჭირდება ონლაინ მაღაზია, დიდი კატალოგი ან რამე განსაკუთრებული? მოგვწერე, ერთად დავგეგმავთ და ფასს წინასწარ გეტყვით.',
  cta: 'მოგვწერე',
  /** WhatsApp-ის ტექსტი ამ ბარათის ღილაკისთვის. */
  whatsappMessage: 'გამარჯობა! ინდივიდუალური საიტი მაინტერესებს',
}

/** დამატებითი მომსახურება (ფასების ქვეშ). */
const extras = [
  { name: support.name, price: `${support.price}₾${support.period}`, note: `არასავალდებულო: ${support.features.join(', ')}` },
  { name: 'დომეინი', price: 'პირველი წელი შედის', note: 'შენს სახელზე რეგისტრირდება; შემდეგ — რეგისტრაციის ფასად' },
  { name: 'ინგლისური ვერსია', price: '+149₾', note: '„საიტი ჯავშნით“-ში უკვე შედის' },
]

export const site = {
  /** ბრენდის სახელი: ჩანს ლოგოში, ტაბის სათაურში, footer-ში და გაზიარების სურათზე. */
  name: 'urigod',
  /** სლოგანი: ჩანს footer-ში და გაზიარების სურათზე. */
  slogan: `საიტი ${from.time}. ურიგოდ.`,
  /** მთავარი დაპირება. */
  promise: 'გადაიხდი მხოლოდ მაშინ, თუ მოგეწონა.',
  tagline: 'საიტები პატარა ბიზნესებისთვის საქართველოში',

  /** საიტის მისამართი (დომეინი), https:// ით. */
  url: 'https://www.urigod.ge',

  /** Google-ისთვის და გაზიარებისთვის (Facebook, WhatsApp, Messenger). */
  seo: {
    title: `საიტი ${from.time} — საიტები პატარა ბიზნესებისთვის`,
    description: `საიტი ${sites[0].price}₾, მზადაა ${sites[0].time}. საიტი ჯავშნით და ადმინ-პანელით — ${sites[1].price}₾, ${sites[1].time}. გადაიხდი მხოლოდ მაშინ, თუ მოგეწონა.`,
  },

  contacts: {
    /** WhatsApp ნომერი მხოლოდ ციფრებით, ქვეყნის კოდით (995...). */
    whatsappNumber: '995555922389',
    /** როგორ ჩანდეს ნომერი საიტზე. */
    whatsappLabel: '+995 555 92 23 89',
    /** ტექსტი, რომლითაც WhatsApp-ის ჩატი გაიხსნება. */
    whatsappMessage: 'გამარჯობა! საიტი მაინტერესებს',
  },

  pricing: { sites, support, custom, extras },

  projects: [
    {
      title: 'ლუნა',
      category: 'სილამაზის სალონი',
      theme: 'rose',
      demo: true,
      href: '/demo/salon',
      image: '/works/salon-desktop-1100.webp',
      imageSmall: '/works/salon-desktop-640.webp',
      phone: '/works/salon-phone.webp',
    },
    {
      title: 'ბუნი',
      category: 'კაფე',
      theme: 'coffee',
      demo: true,
      href: '/demo/cafe',
      image: '/works/cafe-desktop-1100.webp',
      imageSmall: '/works/cafe-desktop-640.webp',
      phone: '/works/cafe-phone.webp',
    },
    {
      title: 'სმაილ კლინიკა',
      category: 'სტომატოლოგია',
      theme: 'teal',
      demo: true,
      href: '/demo/dental',
      image: '/works/dental-desktop-1100.webp',
      imageSmall: '/works/dental-desktop-640.webp',
      phone: '/works/dental-phone.webp',
    },
    {
      title: 'ქარავანი',
      category: 'ტურიზმი',
      theme: 'forest',
      demo: true,
      href: '/demo/tour',
      image: '/works/tour-desktop-1100.webp',
      imageSmall: '/works/tour-desktop-640.webp',
      phone: '/works/tour-phone.webp',
    },
  ],

  faq: [
    {
      q: 'რამდენ ხანში იქნება მზად?',
      a: `${sites.map((s) => `„${s.name}“ — ${s.time}`).join(', ')}, იმ მომენტიდან, როცა საჭირო ინფორმაციას მოგვწერ. ${custom.name} პროექტის ვადაზე წინასწარ შევთანხმდებით.`,
    },
    {
      q: 'რა უნდა მოგაწოდო?',
      a: 'ბიზნესის სახელი, ლოგო (თუ გაქვს), რამდენიმე ფოტო, სერვისები და ფასები, მისამართი და სამუშაო საათები. ტექსტებს ჩვენ დავწერთ, ფოტო თუ არ გაქვს — შესაფერისს შევარჩევთ.',
    },
    {
      q: 'თუ არ მომეწონა?',
      a: 'მაშინ არაფერს გადაიხდი. ჯერ ნახავ მზა საიტს და იხდი მხოლოდ მაშინ, თუ მოგეწონა.',
    },
    {
      q: 'როგორ ვიხდი?',
      a: 'როცა საიტს ნახავ და დაადასტურებ, გადმორიცხავ საბანკო გადარიცხვით და იმავე დღეს გავუშვებთ შენს დომეინზე. წინასწარი გადახდა არ არის.',
    },
    {
      q: 'რამდენი ცვლილება შედის?',
      a: `${sites.map((s) => `„${s.name}“ — ${s.revisions} რაუნდი`).join(', ')}. რაუნდი ნიშნავს შესწორებას შენი შენიშვნებით: ტექსტი, ფერები, ფოტოები, განლაგება.`,
    },
    {
      q: 'დომეინს ვინ იხდის?',
      a: 'პირველი წლის დომეინი (მაგ. shenibiznesi.ge) ფასში შედის. ის შენს სახელზე რეგისტრირდება და შენ გეკუთვნის. მეორე წლიდან მის საფასურს თავად იხდი, რეგისტრაციის ფასად.',
    },
    {
      q: 'პირველი წლის შემდეგ რა ხდება?',
      a: `ჰოსტინგი პირველი წელი უფასოა. შემდეგ შეგიძლია აირჩიო „${support.name}“ (${support.price}₾${support.period}: ${support.features.join(', ')}) ან საიტი სხვა ჰოსტინგზე გადაიტანო — ფაილებს მოგცემთ.`,
    },
    {
      q: 'საიტში ცვლილებების შეტანა მერეც შეიძლება?',
      a: `კი. „საიტი ჯავშნით“-ში ფასებს და ფოტოებს ადმინ-პანელიდან თავად ცვლი. სხვა ცვლილებები — „${support.name}“-ით ან ცალკე შეთანხმებით.`,
    },
  ],
} as const

/** One card in "ნამუშევრები". Written out so a project can leave the optional fields out. */
export type Project = {
  title: string
  category: string
  theme: string
  demo: boolean
  href: string
  image: string
  imageSmall?: string
  phone?: string
}

export type SitePlan = (typeof sites)[number]

/** WhatsApp-ის ბმული მზა ტექსტით. extra ემატება ტექსტის ბოლოს (მაგ. პაკეტის სახელი); text ცვლის მთელ ტექსტს. */
export function whatsappLink(extra?: string, text: string = site.contacts.whatsappMessage): string {
  const number = site.contacts.whatsappNumber.replace(/\D/g, '')
  const message = extra ? `${text} ${extra}` : text
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

/** ფაილის მისამართი public/ საქაღალდიდან (GitHub Pages-ის ასლზეც სწორად რომ იმუშაოს). */
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`
}
