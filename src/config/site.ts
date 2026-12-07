/**
 * ყველა კონტაქტი, ფასი და ტექსტი, რომლის შეცვლაც მოგინდება, აქ არის.
 * შეცვალე მნიშვნელობები, შეინახე ფაილი და საიტი თავისით განახლდება.
 * ფრჩხილებში [ასე] მოცემული ტექსტები placeholder-ებია: ჩაანაცვლე შენი მონაცემებით.
 */

/**
 * ტარიფები. price: მხოლოდ რიცხვი ლარში (₾ თავისით დაემატება).
 * time: მზადების ვადა; ჩანს ბარათზე ("მზადაა ...") და კითხვაში "რამდენ ხანში იქნება საიტი მზად?".
 * popular: true = ბარათი გამოყოფილია ნიშნით "ყველაზე პოპულარული".
 */
const plans = [
  {
    id: 'start',
    name: 'სტარტი',
    price: 150,
    period: 'ერთჯერადად',
    time: '48 საათში',
    description: 'ერთგვერდიანი საიტი, რომ შენი ბიზნესი ინტერნეტში ლამაზად გამოჩნდეს.',
    features: [
      'ერთგვერდიანი საიტი',
      'ტელეფონზე მორგება',
      'WhatsApp და დარეკვის ღილაკები',
      'Google Maps',
      'საბაზისო SEO',
      'ჰოსტინგი 1 წელი უფასოდ',
      '2 რაუნდი ცვლილება',
    ],
    popular: false,
  },
  {
    id: 'standard',
    name: 'სტანდარტი',
    price: 250,
    period: 'ერთჯერადად',
    time: '3–5 დღეში',
    description: 'სრული საიტი რამდენიმე გვერდით ბიზნესისთვის, რომელსაც მეტის ჩვენება უნდა.',
    features: [
      '5 გვერდამდე',
      'გალერეა',
      'საკონტაქტო ფორმა',
      'Google Business პროფილის მოწყობა',
      'Google Analytics',
      'ჰოსტინგი 1 წელი უფასოდ',
      '3 რაუნდი ცვლილება',
    ],
    popular: true,
  },
  {
    id: 'premium',
    name: 'პრემიუმი',
    price: 500,
    period: 'ერთჯერადად',
    time: '7–10 დღეში',
    description: 'ბიზნესისთვის, რომელიც კლიენტებს ონლაინ ემსახურება: ჯავშანი, კატალოგი, ორი ენა.',
    features: [
      'ონლაინ ჯავშანი ან მენიუ/კატალოგი',
      'ორენოვანი (ქართ./ინგლ.)',
      'ადმინ პანელი',
      'ინტეგრაციები',
      'ჰოსტინგი 1 წელი უფასოდ',
      '5 რაუნდი ცვლილება',
    ],
    popular: false,
  },
] as const

/** ყველაზე იაფი ტარიფი: ჩანს Hero-ში და Google-ის აღწერაში ("150₾-დან"). */
export const startingPrice = Math.min(...plans.map((p) => p.price))

/** ინდივიდუალური პროექტის ბარათი (ტარიფების ქვემოთ). */
const custom = {
  name: 'ინდივიდუალური',
  price: 'ფასი შეთანხმებით',
  time: 'შეთანხმებით',
  text: 'გაქვს განსაკუთრებული იდეა? ონლაინ მაღაზია, პლატფორმა, რთული ფუნქციონალი — მოგვწერე და ინდივიდუალურ ფასს შემოგთავაზებთ.',
  cta: 'მოგვწერე',
  /** WhatsApp-ის ტექსტი ამ ბარათის ღილაკისთვის. */
  whatsappMessage: 'გამარჯობა! ინდივიდუალური პროექტი მაინტერესებს',
}

/** ყოველთვიური მოვლა (ტარიფების ქვემოთ). */
const care = {
  name: 'მოვლა',
  price: 29,
  period: '/თვე',
  features: ['ჰოსტინგი', 'SSL', 'უსაფრთხოების ასლები', 'თვეში 2 პატარა ცვლილება'],
}

/** დამატებითი მომსახურება (ტარიფების ქვემოთ). */
const extras = {
  title: 'დამატებით',
  items: [
    { name: 'დომეინი', price: 'რეგისტრაციის ფასად', note: '' },
    { name: 'ინგლისური ვერსია', price: '+149₾', note: '„პრემიუმში“ უკვე შედის' },
  ],
}

export const site = {
  /** ბრენდის სახელი: ჩანს ლოგოში, ტაბის სათაურში, footer-ში და გაზიარების სურათზე. */
  name: 'urigod',
  tagline: 'ვაწყობ საიტებს პატარა ბიზნესებისთვის საქართველოში',

  /** საიტის მისამართი (დომეინი), https:// ით. */
  url: 'https://www.urigod.ge',

  /** Google-ისთვის და გაზიარებისთვის (Facebook, WhatsApp, Messenger). */
  seo: {
    title: 'საიტი შენი ბიზნესისთვის — 48 საათში',
    description: `თანამედროვე საიტები პატარა ბიზნესებისთვის ${startingPrice}₾-დან. უფასო დემო 48 საათში — გადაიხდი მხოლოდ თუ მოგეწონება.`,
  },

  contacts: {
    /** WhatsApp ნომერი მხოლოდ ციფრებით, ქვეყნის კოდით, მაგ: '995555123456'. ცარიელი = ნომრის გარეშე ბმული. */
    whatsappNumber: '',
    /** როგორ ჩანდეს ნომერი საიტზე, მაგ: '+995 555 12 34 56'. */
    whatsappLabel: '[WhatsApp ნომერი]',
    /** ტექსტი, რომლითაც WhatsApp-ის ჩატი გაიხსნება. */
    whatsappMessage: 'გამარჯობა! საიტი მაინტერესებს',
    /** Instagram-ის სახელი @-ის გარეშე, მაგ: 'mybrand'. */
    instagram: '',
    instagramLabel: '[Instagram]',
    /** ელ-ფოსტა, მაგ: 'hello@mybrand.ge'. */
    email: '',
    emailLabel: '[ელ-ფოსტა]',
    city: '[ქალაქი]',
  },

  pricing: { plans, custom, care, extras },

  /**
   * ნამუშევრები. ახლა აქ 4 დემო საიტია (/demo/...). როცა რეალური პროექტი გექნება:
   * - title: პროექტის სახელი, category: ბიზნესის ტიპი
   * - href: საიტის ბმული — სხვა საიტი ახალ ჩანართში გაიხსნება
   * - image: კომპიუტერის სქრინშოტი public/works/ საქაღალდიდან, მაგ: '/works/salon.webp'.
   *   მაღალი (გვერდის რამდენიმე ეკრანი) სქრინშოტი ბარათზე მაუსის მიტანისას ნელა ჩამოსქროლავს.
   * - imageSmall: იგივე, უფრო პატარა ზომით, ტელეფონებისთვის (არასავალდებულო)
   * - phone: ტელეფონის სქრინშოტი (არასავალდებულო) — ბარათზე ტელეფონის სახით გამოჩნდება
   * - demo: false, რომ "დემო"-ს ნიშანი მოიხსნას
   * სქრინშოტის გარეშე ბარათზე დახატული მაკეტი ჩანს (theme-ის ფერებით).
   */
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
      q: 'რამდენ ხანში იქნება საიტი მზად?',
      // აეწყობა ტარიფების ვადებიდან: "სტარტი — 48 საათში, სტანდარტი — 3–5 დღეში, ..."
      a: `${plans.map((p) => `${p.name} — ${p.time}`).join(', ')}. ${custom.name} — ${custom.time}.`,
    },
    {
      q: 'დომეინს ვინ იხდის?',
      a: 'დომეინი (მაგ. shenibiznesi.ge) შენს სახელზე რეგისტრირდება და შენ გეკუთვნის. მის საფასურს შენ იხდი, რეგისტრაციის ფასად. შერჩევასა და შეძენაში დაგეხმარები.',
    },
    {
      q: 'თუ არ მომეწონა?',
      a: 'მაშინ არაფერს გადაიხდი. გადახდა მხოლოდ მაშინ ხდება, როცა საიტი მოგწონს და მზად ხარ, რომ გავუშვათ.',
    },
    {
      q: 'ცვლილებების შეტანა მერეც შეიძლება?',
      a: `კი. გაშვების შემდეგაც შეგიძლია ტექსტის, ფოტოების ან ფასების შეცვლა: „${care.name}“ პაკეტით (${care.price}₾${care.period}, ${care.features[3]}) ან ცალკე შეთანხმებით.`,
    },
    {
      q: 'როგორ გადავიხადო?',
      a: 'გადახდა ხდება საიტის გაშვებისას, როცა შედეგი უკვე მოგწონს. გადახდის მოსახერხებელ გზაზე WhatsApp-ში შევთანხმდებით.',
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
export type Plan = (typeof plans)[number]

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
