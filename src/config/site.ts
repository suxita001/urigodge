/**
 * ყველა კონტაქტი, ფასი და ტექსტი, რომლის შეცვლაც მოგინდება, აქ არის.
 * შეცვალე მნიშვნელობები, შეინახე ფაილი და საიტი თავისით განახლდება.
 * ფრჩხილებში [ასე] მოცემული ტექსტები placeholder-ებია: ჩაანაცვლე შენი მონაცემებით.
 *
 * ფასები: price არის მხოლოდ რიცხვი ლარში (₾ თავისით დაემატება).
 */

/**
 * საიტები (ცალობით, ერთჯერადი გადახდა).
 * time: მზადების ვადა; ჩანს ბარათზე ("მზადაა ...") და კითხვაში "რამდენ ხანში იქნება მზად?".
 * revisions: რამდენი რაუნდი ცვლილება შედის.
 */
const sites = [
  {
    id: 'site',
    name: 'საიტი',
    price: 250,
    period: 'ერთჯერადად',
    time: '3–5 დღეში',
    revisions: 3,
    description: 'საიტი 5 გვერდამდე: ბიზნესი, რომელიც ინტერნეტში ლამაზად და სერიოზულად გამოიყურება.',
    features: [
      '5 გვერდამდე',
      'ტელეფონზე მორგება',
      'WhatsApp, დარეკვა და Google Maps',
      'გალერეა და საკონტაქტო ფორმა',
      'Google Business პროფილი და Analytics',
      'ჰოსტინგი 1 წელი უფასოდ',
    ],
  },
  {
    id: 'site-pro',
    name: 'საიტი ჯავშნით',
    price: 500,
    period: 'ერთჯერადად',
    time: '7–10 დღეში',
    revisions: 5,
    description: 'ბიზნესისთვის, რომელიც კლიენტებს ონლაინ ემსახურება: ჯავშანი ან კატალოგი, ორი ენა, ადმინ-პანელი.',
    features: [
      'ყველაფერი, რაც „საიტში“ შედის',
      'ონლაინ ჯავშანი ან მენიუ/კატალოგი',
      'ორენოვანი (ქართ./ინგლ.)',
      'ადმინ-პანელი',
      'ინტეგრაციები',
      'ჰოსტინგი 1 წელი უფასოდ',
    ],
  },
] as const

/** მოუშენ-გრაფიკა (ცალობით). time: შესრულების ვადა, revisions: რამდენი რევიზია შედის ერთ ვიდეოზე. */
const motion = {
  name: 'მოუშენ-გრაფიკა',
  price: 5,
  unit: '1 ვიდეო',
  revisions: 2,
  time: '48 საათში',
}

/** პოსტების დიზაინი (ცალობით). perSet: რამდენი პოსტია ერთ ნაკრებში, price: ერთი ნაკრების ფასი. */
const posts = {
  name: 'პოსტების დიზაინი',
  price: 5,
  perSet: 3,
  unit: '3 პოსტი',
  revisions: 2,
  time: '48 საათში',
}

/** საიტის მხარდაჭერა (ყოველთვიური). */
const support = {
  name: 'საიტის მხარდაჭერა',
  price: 29,
  period: '/თვე',
  features: ['ჰოსტინგი', 'SSL', 'უსაფრთხოების ასლები', 'თვეში 2 პატარა ცვლილება'],
}

/**
 * თვიური პაკეტები. motion / posts: რამდენი ვიდეო და პოსტი შედის თვეში.
 * support: true = საიტის მხარდაჭერაც შედის. time: შესრულების ვადა.
 * featured: true = ბარათი გამოყოფილია ნიშნით "ჩვენი რჩევა".
 * "ცალობით რამდენი დაჯდებოდა" და დანაზოგი ზემოთა ფასებიდან ავტომატურად ითვლება.
 */
const packages = [
  {
    id: 'start',
    name: 'სტარტი',
    price: 39,
    motion: 6,
    posts: 15,
    support: false,
    time: '48 საათში',
    description: 'რეგულარული კონტენტი: პოსტი დაახლოებით ყოველ მეორე დღეს.',
    featured: false,
  },
  {
    id: 'business',
    name: 'ბიზნესი',
    price: 79,
    motion: 12,
    posts: 30,
    support: false,
    time: '48 საათში',
    description: 'პოსტი ყოველ დღე და კვირაში სამი ვიდეო.',
    featured: true,
  },
  {
    id: 'urigod',
    name: 'ურიგოდ',
    price: 149,
    motion: 20,
    posts: 45,
    support: true,
    time: '24 საათში',
    description: 'სოციალური მედია და საიტი ერთად, რიგის გარეშე: ყველაფერი 24 საათში.',
    featured: false,
  },
] as const

type Package = (typeof packages)[number]

/** რამდენი დაჯდებოდა პაკეტის შიგთავსი ცალობით (55 / 110 / 204 ₾). */
export function packageValue(p: Package): number {
  return p.motion * motion.price + (p.posts / posts.perSet) * posts.price + (p.support ? support.price : 0)
}

/** ყველაზე დაბალი ფასები: ჩანს Hero-ში და Google-ის აღწერაში ("250₾-დან" და ა.შ.). */
export const from = {
  site: Math.min(...sites.map((s) => s.price)),
  motion: motion.price,
  posts: posts.price,
  packages: Math.min(...packages.map((p) => p.price)),
}

/** ინდივიდუალური პროექტის ბარათი (ფასების ბოლოს). */
const custom = {
  name: 'ინდივიდუალური',
  price: 'ფასი შეთანხმებით',
  time: 'შეთანხმებით',
  text: 'გაქვს განსაკუთრებული იდეა? ონლაინ მაღაზია, პლატფორმა, გრძელი ვიდეო ან სრული ბრენდინგი — მოგვწერე და ინდივიდუალურ ფასს შემოგთავაზებთ.',
  cta: 'მოგვწერე',
  /** WhatsApp-ის ტექსტი ამ ბარათის ღილაკისთვის. */
  whatsappMessage: 'გამარჯობა! ინდივიდუალური პროექტი მაინტერესებს',
}

/** დამატებითი მომსახურება (ცალობით ფასების სიაში). */
const extras = [
  { name: 'დომეინი', price: 'რეგისტრაციის ფასად', note: '' },
  { name: 'ინგლისური ვერსია', price: '+149₾', note: '„საიტი ჯავშნით“-ში უკვე შედის' },
]

const urigodPackage = packages.find((p) => p.id === 'urigod') ?? packages[packages.length - 1]

export const site = {
  /** ბრენდის სახელი: ჩანს ლოგოში, ტაბის სათაურში, footer-ში და გაზიარების სურათზე. */
  name: 'urigod',
  /** სლოგანი: ჩანს მთავარ სათაურში და გაზიარების სურათზე. */
  slogan: 'საიტი, ვიდეო, დიზაინი. ურიგოდ.',
  /** მთავარი დაპირება. */
  promise: 'უფასო დემო 48 საათში — გადაიხდი, თუ მოგეწონა.',
  tagline: 'საიტები, მოუშენ-გრაფიკა და პოსტების დიზაინი ბიზნესებისთვის საქართველოში',

  /** საიტის მისამართი (დომეინი), https:// ით. */
  url: 'https://www.urigod.ge',

  /** Google-ისთვის და გაზიარებისთვის (Facebook, WhatsApp, Messenger). */
  seo: {
    title: 'საიტები, მოუშენ-გრაფიკა და პოსტების დიზაინი',
    description: `საიტი, ვიდეო, დიზაინი. ურიგოდ. საიტები ${from.site}₾-დან, მოუშენ-გრაფიკა ${from.motion}₾-დან, თვიური პაკეტები ${from.packages}₾-დან. უფასო დემო 48 საათში — გადაიხდი, თუ მოგეწონა.`,
  },

  contacts: {
    /** WhatsApp ნომერი მხოლოდ ციფრებით, ქვეყნის კოდით, მაგ: '995555123456'. ცარიელი = ნომრის გარეშე ბმული. */
    whatsappNumber: '',
    /** როგორ ჩანდეს ნომერი საიტზე, მაგ: '+995 555 12 34 56'. */
    whatsappLabel: '[WhatsApp ნომერი]',
    /** ტექსტი, რომლითაც WhatsApp-ის ჩატი გაიხსნება. */
    whatsappMessage: 'გამარჯობა! მაინტერესებს თქვენი მომსახურება',
    /** Instagram-ის სახელი @-ის გარეშე, მაგ: 'mybrand'. */
    instagram: '',
    instagramLabel: '[Instagram]',
    /** ელ-ფოსტა, მაგ: 'hello@mybrand.ge'. */
    email: '',
    emailLabel: '[ელ-ფოსტა]',
    city: '[ქალაქი]',
  },

  pricing: { sites, motion, posts, support, packages, custom, extras },

  /**
   * საიტების ნამუშევრები. ახლა აქ 4 დემო საიტია (/demo/...). როცა რეალური პროექტი გექნება:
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

  /**
   * მოუშენ-გრაფიკის ნიმუშები ("მოუშენ-გრაფიკა" სექციაში). ახლა აქ კოდით აწყობილი ანიმაციებია
   * (reel: 'salon' | 'cafe' | 'dental' | 'tour'), დემო ბრენდებზე.
   * როცა შენი ვიდეოები გექნება: ჩადე ფაილები public/motion/ საქაღალდეში (MP4, ვერტიკალური 9:16, უხმოდ)
   * და ჩაწერე, მაგ: { title: 'ბრენდი', category: 'კაფე', format: 'Reels', video: '/motion/brand.mp4', poster: '/motion/brand.jpg' }.
   * poster: ვიდეოს პირველი კადრი სურათად (არასავალდებულო, მაგრამ სასურველია).
   * sample: false, რომ "ნიმუშის" ნიშანი მოიხსნას.
   */
  reels: [
    { title: 'ლუნა', category: 'სილამაზის სალონი', format: 'Reels', reel: 'salon', sample: true },
    { title: 'ბუნი', category: 'კაფე', format: 'Stories', reel: 'cafe', sample: true },
    { title: 'სმაილ კლინიკა', category: 'სტომატოლოგია', format: 'Reels', reel: 'dental', sample: true },
    { title: 'ქარავანი', category: 'ტურიზმი', format: 'TikTok', reel: 'tour', sample: true },
  ],

  faq: [
    {
      q: 'რამდენ ხანში იქნება მზად?',
      a: `უფასო დემოს 48 საათში ნახავ. საიტი: ${sites.map((s) => `„${s.name}“ — ${s.time}`).join(', ')}. მოუშენ-გრაფიკა და პოსტები — ${motion.time}, „${urigodPackage.name}“ პაკეტით — ${urigodPackage.time}. ${custom.name} პროექტი — ${custom.time}.`,
    },
    {
      q: 'რამდენი რევიზია შედის?',
      a: `ყოველ ვიდეოზე და პოსტზე — ${motion.revisions} რევიზია. საიტზე — ${sites.map((s) => `„${s.name}“ — ${s.revisions} რაუნდი`).join(', ')}. რევიზია ნიშნავს შესწორებას შენი შენიშვნებით: ტექსტი, ფერები, ფოტოები, მუსიკა.`,
    },
    {
      q: 'როგორ ვიხდი?',
      a: 'საიტს იხდი გაშვებისას, როცა შედეგი უკვე მოგწონს. ცალობით შეკვეთილ ვიდეოს და პოსტებს — მზა ფაილების მიღებისას. თვიურ პაკეტს — ყოველთვიურად; პირველ თვეს იხდი მას შემდეგ, რაც დემო მოგეწონება. გადახდის მოსახერხებელ გზაზე WhatsApp-ში შევთანხმდებით.',
    },
    {
      q: 'პაკეტის გაუქმება შეიძლება?',
      a: 'კი, ნებისმიერ დროს, ხელშეკრულებისა და ჯარიმის გარეშე. უბრალოდ მოგვწერე: მიმდინარე თვე ბოლომდე მოქმედებს, მომდევნო თვეს აღარ გადაიხდი. პაკეტის შეცვლაც ნებისმიერ თვეს შეიძლება.',
    },
    {
      q: 'თუ არ მომეწონა?',
      a: 'მაშინ არაფერს გადაიხდი. ჯერ ნახავ უფასო დემოს და გადაიხდი მხოლოდ მაშინ, თუ შედეგი მოგეწონა.',
    },
    {
      q: 'რა ფორმატში მივიღებ ვიდეოს და პოსტებს?',
      a: 'ვიდეოს — MP4 ფაილად, ვერტიკალურად (9:16) Reels-ისთვის, Stories-ისთვის და TikTok-ისთვის, ან კვადრატულად პოსტისთვის. პოსტებს — მზა სურათებად, Instagram-ისა და Facebook-ის ზომაზე.',
    },
    {
      q: 'დომეინს ვინ იხდის?',
      a: 'დომეინი (მაგ. shenibiznesi.ge) შენს სახელზე რეგისტრირდება და შენ გეკუთვნის. მის საფასურს შენ იხდი, რეგისტრაციის ფასად. შერჩევასა და შეძენაში დაგეხმარებით.',
    },
    {
      q: 'საიტში ცვლილებების შეტანა მერეც შეიძლება?',
      a: `კი. გაშვების შემდეგაც შეგიძლია ტექსტის, ფოტოების ან ფასების შეცვლა: „${support.name}“ (${support.price}₾${support.period}, ${support.features[3]}) ან ცალკე შეთანხმებით.`,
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

/** One sample in "მოუშენ-გრაფიკა": a built-in animation (reel) or a video file (video). */
export type ReelSample = {
  title: string
  category: string
  format: string
  sample: boolean
  reel?: string
  video?: string
  poster?: string
}

export type SitePlan = (typeof sites)[number]
export type { Package }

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
