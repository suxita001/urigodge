import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Noto_Sans_Georgian } from 'next/font/google'
import {
  ArrowRight,
  Baby,
  Bus,
  CalendarCheck,
  CalendarX,
  Check,
  ChevronDown,
  Clock,
  CloudSnow,
  CreditCard,
  Footprints,
  Languages,
  MapPin,
  Minus,
  Phone,
  Star,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { delay } from '@/components/ui'
import { WhatsAppIcon } from '@/components/icons'
import { DemoRuntime } from '@/components/demo/DemoRuntime'
import { CallBar, DEMO_PHONE, DemoBar, RealMap } from '@/components/demo/kit'
import { MobileMenu } from '@/components/demo/MobileMenu'
import { OpenNow } from '@/components/demo/OpenNow'
import { Photo } from '@/components/demo/Photo'
import type { PhotoKey } from '@/components/demo/photos'
import './tour.css'

// Condensed and in capitals (Mtavruli) for the logo and headings; everything else is the site's plain sans.
const display = Noto_Sans_Georgian({ subsets: ['georgian', 'latin'], axes: ['wdth'], variable: '--f-tour', display: 'swap' })

const title = 'ქარავანი — ტურები თბილისიდან, პატარა ჯგუფებით | დემო საიტი'
const description =
  'ერთდღიანი და მრავალდღიანი ტურები თბილისიდან: ყაზბეგი, კახეთი, სვანეთი და ბათუმი, 8 კაციან ჯგუფებში. ტურისტული კომპანიის დემო საიტი urigod-ისგან.'

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true },
  alternates: { canonical: '/demo/tour' },
  openGraph: {
    type: 'website',
    locale: 'ka_GE',
    url: '/demo/tour',
    title,
    description,
    images: [{ url: '/og/tour.jpg', width: 1200, height: 630, alt: 'ქარავანი — ტურები საქართველოში' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/tour.jpg'] },
}

export const viewport: Viewport = { themeColor: '#0a0d0b' }

const head = 'font-[family-name:var(--f-tour)] font-extrabold uppercase [font-stretch:72%] leading-[0.98] tracking-[0.01em]'
const h2 = `${head} text-[2.15rem] sm:text-[2.7rem] lg:text-[3rem]`
const small = 'font-[family-name:var(--f-tour)] font-bold uppercase [font-stretch:85%] tracking-[0.08em] text-[12.5px] text-white/50'
const btnMain =
  'inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#e8b04b] px-6 text-[15px] font-semibold text-[#0a0d0b] transition hover:bg-[#f2c265]'
const btnGhost =
  'inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold ring-1 ring-white/25 transition hover:bg-white/10'

/** The phone line and the office: every day 09:00–21:00. */
const phoneHours = [{ days: [0, 1, 2, 3, 4, 5, 6], open: '09:00', close: '21:00' }]

const nav = [
  { href: '#tours', label: 'ტურები' },
  { href: '#about', label: 'ჩვენ შესახებ' },
  { href: '#reviews', label: 'შეფასებები' },
  { href: '#faq', label: 'კითხვები' },
  { href: '#book', label: 'კონტაქტი' },
]

const nextDepartures = [
  { id: 'svaneti', name: 'სვანეთი, 3 დღე', when: 'პარასკევს, 07:00', seats: '2 ადგილი დარჩა', few: true },
  { id: 'kazbegi', name: 'ყაზბეგი', when: 'შაბათს, 08:00', seats: '3 ადგილი დარჩა', few: true },
  { id: 'kakheti', name: 'კახეთი', when: 'კვირას, 09:00', seats: 'ადგილები არის', few: false },
]

type Tour = {
  id: string
  photo: PhotoKey
  /** Where to crop the tall photo in the wide frame. */
  pos: string
  alt: string
  name: string
  kind: string
  sub: string
  text: string
  days: string
  time: string
  level: string
  price: number
  child: string
  plan: [string, string][]
  inc: string[]
  exc: string[]
  bring: string[]
  note: string
}

const tours: Tour[] = [
  {
    id: 'kazbegi',
    photo: 'tour/kazbegi',
    pos: 'object-[50%_62%]',
    alt: 'გერგეტის სამება მწვანე ბორცვზე, ღრუბლებში',
    name: 'ყაზბეგი',
    kind: 'ერთდღიანი',
    sub: 'ანანური, ჯვრის უღელტეხილი და გერგეტის სამება',
    text: 'ჩვენი პირველი და დღემდე ყველაზე მოთხოვნადი ტური. სამხედრო გზით ავდივართ სტეფანწმინდამდე და ვჩერდებით ყველგან, სადაც ხედი ღირს.',
    days: 'სამ, ხუთ, შაბ, კვი',
    time: '08:00 – 20:00',
    level: 'მსუბუქი',
    price: 120,
    child: 'ბავშვი 12 წლამდე — 80 ₾',
    plan: [
      ['08:00', 'გასვლა თავისუფლების მოედნიდან'],
      ['09:15', 'ჟინვალის წყალსაცავი და ანანურის ციხე'],
      ['11:00', 'მეგობრობის თაღი და ჯვრის უღელტეხილი (2\u00a0379\u00a0მ)'],
      ['12:30', 'სტეფანწმინდა — ჯიპით ან ფეხით გერგეტის სამებამდე'],
      ['14:30', 'სადილი: ხინკალი, ლობიო, მჭადი, ყველი'],
      ['16:00', 'უკან, თბილისისკენ. გზად — ფასანაური'],
      ['20:00', 'ვბრუნდებით თავისუფლების მოედანზე'],
    ],
    inc: ['მიკროავტობუსი და საწვავი', 'გიდი', 'სადილი', 'წყალი გზაში'],
    exc: ['ჯიპი გერგეტამდე — 20 ₾, თუ მოისურვებთ', 'სასმელი სადილზე'],
    bring: ['თბილი ქურთუკი — უღელტეხილზე ზაფხულშიც გრილა', 'კომფორტული ფეხსაცმელი', 'მზის სათვალე', 'ცოტა ნაღდი ფული'],
    note: 'ზამთარში ჯვრის უღელტეხილი ხანდახან იკეტება. ასეთ დღეს ან სხვა თარიღს შემოგთავაზებთ, ან თანხას სრულად დაგიბრუნებთ.',
  },
  {
    id: 'kakheti',
    photo: 'tour/kakheti',
    pos: 'object-[50%_78%]',
    alt: 'ქვევრები ძველი მარნის ეზოში',
    name: 'კახეთი',
    kind: 'ერთდღიანი · ღვინის ტური',
    sub: 'ბოდბე, სიღნაღი და ოჯახური მარანი',
    text: 'ღვინოს ქარხანაში კი არა, ოჯახთან ვსინჯავთ, რომელიც ქვევრში თავად აყენებს. გზაში თამუნა მოგიყვებათ, რით განსხვავდება რქაწითელი საფერავისგან.',
    days: 'ოთხ, კვი',
    time: '09:00 – 20:00',
    level: 'მსუბუქი',
    price: 150,
    child: 'ბავშვი 12 წლამდე — 90 ₾ (ღვინის გარეშე)',
    plan: [
      ['09:00', 'გასვლა თავისუფლების მოედნიდან'],
      ['11:00', 'ბოდბის მონასტერი'],
      ['12:00', 'სიღნაღი: გალავანი და ხედი ალაზნის ველზე'],
      ['14:00', 'ოჯახური მარანი — 5 ღვინის დეგუსტაცია'],
      ['15:00', 'კახური სადილი, მწვადი თონის პურით'],
      ['17:00', 'უკან, თბილისისკენ'],
    ],
    inc: ['მიკროავტობუსი და საწვავი', 'გიდი', '5 ღვინის დეგუსტაცია', 'სადილი'],
    exc: ['ღვინო სახლში წასაღებად — ბოთლი 20–35 ₾', 'ჭაჭის დეგუსტაცია — 10 ₾'],
    bring: ['კომფორტული ფეხსაცმელი — სიღნაღში ქვაფენილია', 'ქალებს — თავსაფარი მონასტრისთვის (შესასვლელთანაც გასცემენ)', 'წყალი'],
    note: 'ამ ტურს წვიმა ხელს არ უშლის. თუ ძალიან წვიმს, სიღნაღში ნაკლებს ვივლით და მარანში უფრო დიდხანს დავრჩებით.',
  },
  {
    id: 'svaneti',
    photo: 'tour/svaneti',
    pos: 'object-[50%_70%]',
    alt: 'სვანური კოშკი თოვლიანი მთების ფონზე',
    name: 'სვანეთი',
    kind: '3 დღე, 2 ღამე',
    sub: 'მესტია, უშგული და ჩალაადის მყინვარი',
    text: 'გზა გრძელია, მაგრამ ეს ტური ყველაზე მეტს გაძლევს. ორ ღამეს მესტიაში, ოჯახურ სასტუმროში ვათევთ. ნიკა აქ გაიზარდა და სვანეთს ისე გაჩვენებთ, როგორც საკუთარ სტუმრებს.',
    days: 'ყოველ პარასკევს',
    time: 'პარ 07:00 – კვი 22:00',
    level: 'საშუალო',
    price: 690,
    child: 'ბავშვი 12 წლამდე — 520 ₾',
    plan: [
      ['I დღე', 'გზა მესტიამდე (≈9 სთ), გაჩერება ენგურის კაშხალთან. საღამოს — ვახშამი სასტუმროში'],
      ['II დღე', 'ჯიპით უშგულში: ლამარიას ეკლესია და კოშკები. ვახშამზე — კუბდარი'],
      ['III დღე', 'ლაშქრობა ჩალაადის მყინვარამდე (2–3 სთ), ზამთარში — ჰაწვალის საბაგირო. 13:00-ზე — უკან, თბილისისკენ'],
    ],
    inc: ['მიკროავტობუსი და ჯიპი უშგულამდე', '2 ღამე ოჯახურ სასტუმროში, ორადგილიან ოთახში', 'საუზმე და ვახშამი', 'გიდი'],
    exc: ['სადილები', 'მუზეუმის და საბაგიროს ბილეთები', 'ცალკე ოთახი — +80 ₾'],
    bring: ['თბილი ტანსაცმელი, ზამთარში — თერმოსაცვალი', 'სალაშქრო ფეხსაცმელი', 'დამტენი (power bank)', 'წიგნი ან ყურსასმენები — პირველი დღე გზაში გადის'],
    note: 'დიდთოვლობისას უშგულის გზა ხანდახან იკეტება. მაშინ პროგრამას ადგილზე ვცვლით ან ტურს სხვა კვირაზე გადავიტანთ — თანხა არ იკარგება.',
  },
  {
    id: 'batumi',
    photo: 'tour/batumi',
    pos: 'object-[50%_55%]',
    alt: 'ღამის ბათუმი, განათებული სანაპირო და ეშმაკის ბორბალი',
    name: 'ბათუმი',
    kind: '2 დღე, 1 ღამე',
    sub: 'ბულვარი, ბოტანიკური ბაღი და მთიანი აჭარა',
    text: 'ზღვა და მთა ორ დღეში. შაბათ საღამოს ძველ ბათუმსა და ბულვარზე ვსეირნობთ, კვირას — ბოტანიკური ბაღი, მახუნცეთის ჩანჩქერი და აჭარული ხაჭაპური.',
    days: 'ყოველ მეორე შაბათს',
    time: 'შაბ 07:30 – კვი 23:00',
    level: 'მსუბუქი',
    price: 420,
    child: 'ბავშვი 12 წლამდე — 310 ₾',
    plan: [
      ['I დღე', 'გზა ბათუმამდე (≈6 სთ, შესვენებებით). საღამოს — ძველი ბათუმი, პიაცა და ბულვარი'],
      ['II დღე', 'ბოტანიკური ბაღი, მახუნცეთის ჩანჩქერი და თამარის თაღოვანი ხიდი. 15:00-ზე — უკან, თბილისისკენ'],
    ],
    inc: ['მიკროავტობუსი და საწვავი', '1 ღამე სასტუმროში, ზღვიდან 5 წუთში', 'საუზმე', 'გიდი'],
    exc: ['ბოტანიკური ბაღის ბილეთი', 'სადილი და ვახშამი', 'ცალკე ოთახი — +60 ₾'],
    bring: ['ქოლგა ან ქარსაცავი — ბათუმში ხშირად წვიმს', 'კომფორტული ფეხსაცმელი', 'საცურაო, თუ ზაფხულია'],
    note: 'ბათუმში წვიმა ჩვეულებრივი ამბავია და ტურს არ აუქმებს. ძლიერი ქარიშხლის დროს ბაღის ნაცვლად სხვა გეგმას შემოგთავაზებთ.',
  },
]

const guides = [
  {
    name: 'ნიკა გაბლიანი',
    tours: 'სვანეთი, ყაზბეგი',
    years: '9 წელია გიდობს',
    langs: 'ქართული, ინგლისური, რუსული',
    text: 'მესტიაში გაიზარდა. ზამთარში სათხილამურო ინსტრუქტორიცაა, ამიტომ თოვლიან გზებს კარგად იცნობს.',
  },
  {
    name: 'თამუნა ბერიძე',
    tours: 'კახეთი, ღვინის ტურები',
    years: '7 წელია გიდობს',
    langs: 'ქართული, ინგლისური, გერმანული',
    text: 'სომელიეს კურსი აქვს გავლილი და კახეთის მარნების ნახევარს პირადად იცნობს.',
  },
  {
    name: 'გოგა მამულაშვილი',
    tours: 'მძღოლი · ბათუმი, ყაზბეგი',
    years: '14 წელია საჭესთან',
    langs: 'ქართული, რუსული',
    text: 'ჩვენი მიკროავტობუსის მძღოლი. სამხედრო გზას ზამთარშიც ზედმიწევნით იცნობს და არასდროს აგვიანებს.',
  },
]

const reviews = [
  {
    name: 'ნინო ქ.',
    when: '2 თვის წინ',
    tour: 'ყაზბეგი',
    color: 'bg-[#3a4a3c]',
    text: 'ნიკასთან ვიყავით ყაზბეგში. სამებასთან ისეთი ნისლი იყო, არაფერი ჩანდა, მაგრამ ნიკამ ჯუთისკენ გადაგვიყვანა და იქ მზე დაგვხვდა. სადილიც ძალიან კარგი იყო.',
  },
  {
    name: 'დავით მ.',
    when: '3 კვირის წინ',
    tour: 'კახეთი',
    color: 'bg-[#4a3d2c]',
    text: 'დედაჩემთან ერთად წავედით ღვინის ტურზე. თამუნამ ქვევრზე ისე ილაპარაკა, რომ დედამ ახლა სახლში ღვინის დაყენება მოინდომა. მიკროავტობუსი სუფთა და თბილი იყო, დროზეც დავბრუნდით.',
  },
  {
    name: 'მარიამ ჯ.',
    when: '5 თვის წინ',
    tour: 'სვანეთი',
    color: 'bg-[#2e3f4a]',
    text: 'სამი დღე სვანეთში. უშგულამდე გზა ცუდია, მაგრამ ნამდვილად ღირს. ერთი რჩევა: პირველი დღე თითქმის მთლიანად გზაში გადის, წიგნი წაიღეთ. ოჯახურ სასტუმროში ვახშამი საოცარი იყო.',
  },
]

const gallery: { src: PhotoKey; alt: string; caption: string }[] = [
  { src: 'tour/g7', alt: 'გერგეტის სამება თოვლში', caption: 'გერგეტი, იანვარი' },
  { src: 'tour/g4', alt: 'სოფელი სვანური კოშკებით, ტყიან ფერდობზე', caption: 'მესტია' },
  { src: 'tour/g3', alt: 'ვარდისფერი მზის ჩასვლა ვენახზე', caption: 'მზის ჩასვლა ალაზნის ველზე' },
  { src: 'tour/g2', alt: 'ცხენები მთის სოფელთან', caption: 'უშგულის გზაზე' },
  { src: 'tour/g6', alt: 'მოგზაური კლდის კიდეზე, ნისლში', caption: 'ნისლი უღელტეხილზე' },
  { src: 'tour/g5', alt: 'მდინარე მთის სოფელში', caption: 'ენგურის ხეობა' },
]

const goodToKnow: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: CreditCard,
    title: 'გადახდა',
    text: 'ადგილს 30 ₾ დეპოზიტით ვიტოვებთ (მრავალდღიანზე — 150 ₾), ბარათით ან გადარიცხვით. დანარჩენს ტურის დღეს იხდით, ნაღდით ან ბარათით.',
  },
  {
    icon: CalendarX,
    title: 'გაუქმება',
    text: 'ერთდღიან ტურს 24 საათით ადრე უფასოდ გააუქმებთ, მრავალდღიანს — 7 დღით ადრე. ამ შემთხვევაში დეპოზიტს სრულად გიბრუნებთ.',
  },
  {
    icon: CloudSnow,
    title: 'ცუდი ამინდი',
    text: 'თუ გზა იკეტება ან ამინდი საშიშია, ტურს ჩვენ ვაუქმებთ: აირჩევთ სხვა დღეს ან თანხას სრულად დაგიბრუნებთ. წვიმა და ნისლი გაუქმების მიზეზი არ არის.',
  },
  {
    icon: Baby,
    title: 'ბავშვები',
    text: '12 წლამდე ფასდაკლებაა, 3 წლამდე — უფასოა. საბავშვო სავარძელი გვაქვს, ოღონდ ჯავშნისას გვითხარით.',
  },
]

const faq = [
  {
    q: 'სასტუმროდან ამიყვანთ?',
    a: 'კი, ძველ თბილისში, სოლოლაკსა და ვაკეში — უფასოდ, გასვლამდე 20 წუთით ადრე. სხვა უბნიდან აყვანა 15 ₾ ღირს, ან პირდაპირ თავისუფლების მოედანზე მოდით.',
  },
  {
    q: 'მარტო მოვდივარ — შეიძლება?',
    a: 'რა თქმა უნდა, ჯგუფში ხშირად ნახევარი მარტო მოდის. მრავალდღიან ტურზე, თუ გინდათ, ოთახს სხვა მოგზაურთან გაგიზიარებთ და ცალკე ოთახის საფასური აღარ დაგჭირდებათ.',
  },
  {
    q: 'ინდივიდუალური ტური თუ გაქვთ?',
    a: 'კი, ნებისმიერ მარშრუტს გავაკეთებთ მხოლოდ თქვენთვის, თქვენთვის სასურველ დღეს. ფასი მთელ მანქანაზეა: მაგალითად, ყაზბეგი 1–7 კაცისთვის — 420 ₾ გიდით, სადილის გარეშე.',
  },
  {
    q: 'ვეგეტარიანელი ვარ, სადილზე რა იქნება?',
    a: 'ჯავშნისას გვითხარით და მასპინძელს წინასწარ ვეტყვით. ქართულ სუფრაზე უხორცო კერძი ბევრია: ლობიო, ბადრიჯანი ნიგვზით, ფხალი, ხაჭაპური.',
  },
  {
    q: 'რა ენაზე მიდის ტური?',
    a: 'ჯგუფური ტურები ქართულად მიდის, უცხოელი სტუმრებისთვის გიდი ინგლისურადაც ყვება. რუსულ და გერმანულ ენებზე ინდივიდუალურ ტურებს ვატარებთ.',
  },
]

function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 34 24" className="h-6 w-8 text-[#e8b04b]" aria-hidden="true">
        <path d="M1 22 12 5l6 9 4-5 11 13Z" fill="currentColor" />
        <path d="m12 5 3.2 4.9-2 1.6L11 9.4Z" fill="#0a0d0b" opacity=".35" />
      </svg>
      <span className={`${head} text-[1.65rem] leading-none`}>ქარავანი</span>
    </span>
  )
}

function Stars({ className = '' }: { className?: string }) {
  return (
    <span className={`flex gap-0.5 text-[#e8b04b] ${className}`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-4 fill-current" strokeWidth={0} />
      ))}
    </span>
  )
}

function Fact({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="flex items-center gap-1.5 text-[12.5px] text-white/50">
        <Icon className="size-3.5 shrink-0" aria-hidden="true" />
        {label}
      </dt>
      <dd className="mt-1 text-[14.5px] leading-snug font-medium">{value}</dd>
    </div>
  )
}

function ItemList({ title, items, icon: Icon, tone }: { title: string; items: string[]; icon: LucideIcon; tone: string }) {
  return (
    <div>
      <h4 className={small}>{title}</h4>
      <ul className="mt-2.5 space-y-2">
        {items.map((x) => (
          <li key={x} className="flex gap-2.5 text-[14.5px] leading-snug text-white/80">
            <Icon className={`mt-0.5 size-4 shrink-0 ${tone}`} aria-hidden="true" />
            {x}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block min-w-0">
      <span className="text-[13.5px] font-medium text-white/70">{label}</span>
      {children}
    </label>
  )
}

const field =
  'tour-field mt-1.5 block h-12 w-full min-w-0 rounded-xl bg-white/[0.06] px-4 text-[15px] text-white ring-1 ring-white/15 outline-none transition [color-scheme:dark] placeholder:text-white/35 focus:ring-2 focus:ring-[#e8b04b]'

export default function TourDemo() {
  return (
    <div className={`demo-root demo-tour tour-calm ${display.variable} min-h-dvh bg-[#0a0d0b] pb-[76px] font-sans text-[#f1efe8] md:pb-0`}>
      <DemoBar />

      <header className="tour-header sticky top-0 z-40 -mb-16 lg:-mb-[4.5rem]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 lg:h-[4.5rem] lg:px-10">
          <a href="#top" aria-label="ქარავანი — მთავარი">
            <Logo />
          </a>
          <nav className="hidden items-center gap-6 text-[14.5px] font-medium md:flex lg:gap-7" aria-label="მთავარი მენიუ">
            {nav.map((l, i) => (
              <a key={l.href} href={l.href} className={`text-white/75 transition hover:text-white ${i === 1 || i === 4 ? 'hidden lg:inline' : ''}`}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-5 md:flex">
            <button type="button" data-demo-action="call" className="hidden items-center gap-2 text-[14.5px] font-semibold text-white/85 transition hover:text-white xl:inline-flex">
              <Phone className="size-4 text-[#e8b04b]" aria-hidden="true" />
              {DEMO_PHONE}
            </button>
            <a href="#book" className="inline-flex h-11 items-center rounded-full bg-[#e8b04b] px-5 text-[14.5px] font-semibold text-[#0a0d0b] transition hover:bg-[#f2c265]">
              დაჯავშნა
            </a>
          </div>
          <MobileMenu
            links={nav}
            top={<Logo />}
            buttonClassName="bg-black/30 text-white ring-1 ring-white/25 backdrop-blur"
            panelClassName="bg-[#0a0d0b] text-[#f1efe8]"
            linkClassName={`${head} block py-2.5 text-[2.5rem]`}
            footer={
              <div>
                <button type="button" data-demo-action="call" className="flex items-center gap-2.5 text-[16px] font-semibold">
                  <Phone className="size-[18px] text-[#e8b04b]" aria-hidden="true" />
                  {DEMO_PHONE}
                </button>
                <OpenNow hours={phoneHours} className="mt-1 text-[14px] text-white/60" />
                <a
                  href="#book"
                  className="mt-5 flex h-14 w-full items-center justify-center rounded-full bg-[#e8b04b] text-[15.5px] font-semibold text-[#0a0d0b]"
                >
                  ადგილის დაჯავშნა
                </a>
              </div>
            }
          />
        </div>
      </header>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="relative isolate overflow-hidden">
          {/* Phones: the photo is a block on top with the text under it; wide screens: full-bleed behind the text. */}
          <div className="absolute inset-x-0 top-0 -z-10 h-[23.5rem] overflow-hidden sm:h-[34rem] lg:inset-y-0 lg:h-auto">
            <Photo
              src="tour/hero"
              mobile="tour/hero-m"
              priority
              alt="გერგეტის სამება მწვანე მთებსა და თოვლიან მწვერვალებს შორის"
              sizes="100vw"
              className="tour-hero-img size-full object-cover object-[50%_70%] lg:object-[50%_40%]"
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(10_13_11/0.6),rgb(10_13_11/0)_24%,rgb(10_13_11/0)_50%,rgb(10_13_11/0.8)_80%,#0a0d0b)] lg:bg-[linear-gradient(to_bottom,rgb(10_13_11/0.55),rgb(10_13_11/0)_22%,rgb(10_13_11/0.35)_50%,rgb(10_13_11/0.9)_82%,#0a0d0b)]"
              aria-hidden="true"
            />
            <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,rgb(10_13_11/0.55),rgb(10_13_11/0)_60%)] lg:block" aria-hidden="true" />
          </div>
          <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-[17rem] pb-12 sm:pt-[27rem] lg:min-h-[calc(100svh-2.25rem)] lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-16 lg:px-10 lg:pt-36 lg:pb-14">
            <div className="min-w-0">
              <p className="fade-up flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-white/80" style={delay(100)}>
                <Stars />
                <span>
                  <span className="font-semibold text-white">4.9</span> · 164 შეფასება Google-ზე
                </span>
              </p>
              <h1 className={`${head} fade-up mt-3 max-w-[22ch] text-[clamp(2.2rem,9.2vw,3.6rem)] lg:mt-4`} style={delay(180)}>
                ერთდღიანი და მრავალდღიანი ტურები თბილისიდან
              </h1>
              <p className="fade-up mt-5 max-w-xl text-[16.5px] leading-relaxed text-pretty text-white/80 sm:text-[17px]" style={delay(280)}>
                ყაზბეგი, კახეთი, სვანეთი და ბათუმი. ჯგუფში არასდროს გვყავს 8 კაცზე მეტი — ერთი მიკროავტობუსი, ერთი გიდი და გაჩერებები იქ, სადაც
                დიდი ავტობუსი ვერ ჩერდება.
              </p>
              <div className="fade-up mt-7 flex flex-wrap gap-3" style={delay(380)}>
                <a href="#tours" className={`${btnMain} h-[3.25rem] px-6 sm:px-7`}>
                  ტურები და ფასები
                </a>
                <a href="#book" className={`${btnGhost} h-[3.25rem] bg-black/20 px-6 backdrop-blur-sm sm:px-7`}>
                  დაჯავშნა
                </a>
              </div>
              <div className="fade-up mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[14px] text-white/65" style={delay(460)}>
                <button type="button" data-demo-action="call" className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-[#e8b04b]">
                  <Phone className="size-4 text-[#e8b04b]" aria-hidden="true" />
                  {DEMO_PHONE}
                </button>
                <span className="inline-flex items-center gap-1.5">
                  ზარებს ვპასუხობთ 09:00–21:00
                </span>
                <OpenNow hours={phoneHours} className="text-white/65" />
              </div>
            </div>

            <aside className="fade-up max-w-xl rounded-2xl bg-[#0a0d0b]/75 p-5 lg:max-w-none ring-1 ring-white/12 backdrop-blur-md sm:p-6" style={delay(520)} aria-labelledby="next-title">
              <h2 id="next-title" className="flex items-center gap-2 text-[15px] font-semibold">
                <CalendarCheck className="size-4 text-[#e8b04b]" aria-hidden="true" />
                უახლოესი გასვლები
              </h2>
              <ul className="mt-2 divide-y divide-white/10">
                {nextDepartures.map((d) => (
                  <li key={d.id}>
                    <a href={`#${d.id}`} className="group flex items-center justify-between gap-4 py-3.5">
                      <span className="min-w-0">
                        <span className="block font-semibold transition group-hover:text-[#e8b04b]">{d.name}</span>
                        <span className="mt-0.5 block text-[14px] text-white/60">{d.when}</span>
                      </span>
                      <span className={`shrink-0 text-right text-[13px] ${d.few ? 'font-medium text-[#e8b04b]' : 'text-white/50'}`}>{d.seats}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-1 border-t border-white/10 pt-3.5 text-[13px] leading-snug text-white/50">ადგილს ტელეფონითაც დაგიტოვებთ — დეპოზიტი 30 ₾.</p>
            </aside>
          </div>
        </section>

        {/* ---------- Tours ---------- */}
        <section id="tours" className="scroll-mt-16 pt-10 pb-16 sm:pt-16 sm:pb-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <div data-reveal className="flex flex-col gap-4 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
              <h2 className={h2}>ტურები და ფასები</h2>
              <p className="max-w-xl text-[15.5px] leading-relaxed text-white/65">
                ფასი ერთ ადამიანზეა. ყველა ტური თავისუფლების მოედნიდან იწყება, ჯგუფში — მაქსიმუმ 8 კაცი. ტური 2 კაციდანაც შედგება, ასე რომ, ცოტა ხალხის
                გამო გასვლას არ ვაუქმებთ.
              </p>
            </div>

            {tours.map((t, i) => (
              <article key={t.id} id={t.id} className="scroll-mt-20 border-b border-white/10 py-10 last:border-b-0 sm:py-14">
                <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
                  <div data-reveal className="relative aspect-[16/10] self-start overflow-hidden rounded-2xl bg-[#0f1a14] lg:aspect-[4/3.3]">
                    <Photo src={t.photo} alt={t.alt} sizes="(min-width: 1024px) 38vw, 92vw" className={`size-full object-cover ${t.pos}`} />
                    <span className="absolute top-3 left-3 rounded-full bg-[#0a0d0b]/75 px-3 py-1.5 text-[13px] font-semibold backdrop-blur">{t.kind}</span>
                  </div>

                  <div data-reveal style={delay(80)} className="min-w-0">
                    <h3 className={`${head} text-[2.3rem] sm:text-[2.7rem]`}>{t.name}</h3>
                    <p className="mt-2 text-[16px] font-medium text-white/90">{t.sub}</p>
                    <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-white/65">{t.text}</p>

                    <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-white/10 py-5 sm:grid-cols-4">
                      <Fact icon={CalendarCheck} label="გასვლა" value={t.days} />
                      <Fact icon={Clock} label="დრო" value={t.time} />
                      <Fact icon={Users} label="ჯგუფი" value="8 კაცამდე" />
                      <Fact icon={Footprints} label="დატვირთვა" value={t.level} />
                    </dl>

                    <p className="mt-5">
                      <span className="text-[2rem] leading-none font-bold">{t.price} ₾</span>{' '}
                      <span className="text-[14.5px] text-white/60">ერთ ადამიანზე</span>
                      <span className="mt-1.5 block text-[14.5px] text-white/60">{t.child}</span>
                    </p>

                    <details className="demo-acc group mt-5 rounded-xl bg-white/[0.025] ring-1 ring-white/12" open={i === 0}>
                      <summary className="flex min-h-12 items-center justify-between gap-3 px-4 py-3 text-[15px] font-semibold">
                        სრული მარშრუტი და დეტალები
                        <ChevronDown className="tour-chev size-5 shrink-0 text-[#e8b04b]" aria-hidden="true" />
                      </summary>
                      <div className="border-t border-white/10 px-4 pt-5 pb-5">
                        <div className="grid gap-7 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-8">
                          <div>
                            <h4 className={small}>მარშრუტი</h4>
                            <ol className="mt-3 space-y-2.5">
                              {t.plan.map(([when, what]) => (
                                <li key={when} className="flex gap-3 text-[14.5px] leading-snug">
                                  <span className="w-[3.4rem] shrink-0 font-semibold text-[#e8b04b] tabular-nums">{when}</span>
                                  <span className="min-w-0 text-white/80">{what}</span>
                                </li>
                              ))}
                            </ol>
                          </div>
                          <div className="space-y-6">
                            <ItemList title="ფასში შედის" items={t.inc} icon={Check} tone="text-[#e8b04b]" />
                            <ItemList title="ფასში არ შედის" items={t.exc} icon={Minus} tone="text-white/60" />
                          </div>
                        </div>
                        <div className="mt-7 grid gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-8">
                          <div>
                            <h4 className={small}>რა წამოიღოთ</h4>
                            <ul className="mt-2.5 space-y-2">
                              {t.bring.map((x) => (
                                <li key={x} className="flex gap-2.5 text-[14.5px] leading-snug text-white/80">
                                  <span className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-white/40" aria-hidden="true" />
                                  {x}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <p className="flex gap-3 self-start rounded-lg bg-white/[0.05] p-4 text-[14px] leading-relaxed text-white/70">
                            <CloudSnow className="mt-0.5 size-4 shrink-0 text-[#e8b04b]" aria-hidden="true" />
                            {t.note}
                          </p>
                        </div>
                      </div>
                    </details>

                    <div className="mt-5 grid grid-cols-[1.25fr_1fr] gap-3 sm:flex">
                      <button type="button" data-demo-action="book" className={`${btnMain} px-4 sm:px-6`}>
                        <span>
                          <span className="hidden sm:inline">ადგილის </span>დაჯავშნა
                        </span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </button>
                      <button type="button" data-demo-action="whatsapp" className={`${btnGhost} px-4 sm:px-6`}>
                        <WhatsAppIcon className="size-[18px] text-[#e8b04b]" />
                        <span>
                          კითხვა<span className="hidden sm:inline"> WhatsApp-ზე</span>
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Reviews ---------- */}
        <section id="reviews" className="scroll-mt-16 border-y border-white/10 bg-[#0f1a14] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <div data-reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className={h2}>შეფასებები</h2>
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] text-white/65">
                <span className="text-[1.6rem] leading-none font-bold text-white">4.9</span>
                <Stars />
                <span>164 შეფასება Google-ზე</span>
              </p>
            </div>
            <ul className="mt-9 grid gap-4 md:grid-cols-3 lg:gap-5">
              {reviews.map((r, i) => (
                <li key={r.name} data-reveal style={delay(i * 90)} className="flex flex-col rounded-2xl bg-[#0a0d0b]/55 p-5 ring-1 ring-white/10 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className={`grid size-10 shrink-0 place-items-center rounded-full text-[15px] font-semibold ${r.color}`} aria-hidden="true">
                      {r.name[0]}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold">{r.name}</p>
                      <p className="text-[13px] text-white/50">
                        {r.when} · {r.tour}
                      </p>
                    </div>
                  </div>
                  <Stars className="mt-4" />
                  <p className="mt-3 text-[15px] leading-relaxed text-white/80">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- About & guides ---------- */}
        <section id="about" className="scroll-mt-16 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
              <div data-reveal>
                <h2 className={h2}>ჩვენ შესახებ</h2>
                <div className="mt-5 max-w-xl space-y-4 text-[16px] leading-relaxed text-white/75">
                  <p>
                    „ქარავანი“ 2016 წელს ორმა მეგობარმა დავიწყეთ — ერთი ნაქირავები მიკროავტობუსით და ერთი ტურით, ყაზბეგში. დღეს ოთხი მარშრუტი და სამი
                    გიდი გვყავს.
                  </p>
                  <p>
                    ჯგუფში კი ისევ 8 კაცზე მეტს არ ვსვამთ. ასე გიდი ყველას ესმის, გაჩერებაზე არავის ელოდები ნახევარი საათი და სადილზეც ერთ მაგიდას
                    ვუსხდებით.
                  </p>
                  <p className="text-white/55">— ლევანი და ანა</p>
                </div>
                <div className="mt-8 flex max-w-xl gap-4 rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10">
                  <Bus className="mt-0.5 size-6 shrink-0 text-[#e8b04b]" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">ჩვენი მიკროავტობუსი</h3>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-white/65">
                      8 სავარძელი, ზამთარში — გათბობა, ზაფხულში — კონდიციონერი. ყველა სავარძელზე ღვედი და USB დამტენია.
                    </p>
                  </div>
                </div>
              </div>
              <figure data-reveal style={delay(100)}>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#0f1a14]">
                  <Photo src="tour/g1" alt="მოგზაური მწვანე ხეობას და თოვლიან მწვერვალებს გაჰყურებს" sizes="(min-width: 1024px) 45vw, 92vw" className="size-full object-cover" />
                </div>
                <figcaption className="mt-2.5 text-[13px] text-white/45">ზემო სვანეთი, აგვისტოს ჯგუფი</figcaption>
              </figure>
            </div>

            <h3 className={`${head} mt-16 text-[1.75rem] sm:mt-20 sm:text-[2rem]`}>გიდები</h3>
            <ul className="mt-6 grid gap-4 md:grid-cols-3 lg:gap-5">
              {guides.map((g, i) => (
                <li key={g.name} data-reveal style={delay(i * 90)} className="rounded-2xl p-5 ring-1 ring-white/10 sm:p-6">
                  <div className="flex items-center gap-3.5">
                    <span className={`${head} grid size-12 shrink-0 place-items-center rounded-full bg-[#e8b04b]/15 text-[1.35rem] text-[#e8b04b]`} aria-hidden="true">
                      {g.name[0]}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[16.5px] font-semibold">{g.name}</p>
                      <p className="text-[13.5px] text-white/55">{g.tours}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-[14.5px] leading-relaxed text-white/70">{g.text}</p>
                  <div className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-[13.5px] text-white/60">
                    <p className="flex items-center gap-2">
                      <Clock className="size-3.5 shrink-0 text-[#e8b04b]" aria-hidden="true" />
                      {g.years}
                    </p>
                    <p className="flex items-center gap-2">
                      <Languages className="size-3.5 shrink-0 text-[#e8b04b]" aria-hidden="true" />
                      {g.langs}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Photos ---------- */}
        <section className="border-t border-white/10 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <h2 data-reveal className={h2}>
              ფოტოები ტურებიდან
            </h2>
            <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-7">
              {gallery.map((g, i) => (
                <li key={g.src} data-reveal style={delay((i % 3) * 80)}>
                  <figure>
                    <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#0f1a14]">
                      <Photo src={g.src} alt={g.alt} sizes="(min-width: 1024px) 30vw, 46vw" className="size-full object-cover" />
                    </div>
                    <figcaption className="mt-2 text-[13px] text-white/50">{g.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Good to know + FAQ ---------- */}
        <section id="faq" className="scroll-mt-16 border-t border-white/10 bg-[#0f1a14] py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:px-10">
            <div>
              <h2 data-reveal className={h2}>
                სანამ დაჯავშნით
              </h2>
              <ul className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {goodToKnow.map((g, i) => (
                  <li key={g.title} data-reveal style={delay((i % 2) * 80)}>
                    <h3 className="flex items-center gap-2.5 text-[16px] font-semibold">
                      <g.icon className="size-5 shrink-0 text-[#e8b04b]" aria-hidden="true" />
                      {g.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-white/65">{g.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal>
              <h2 className={`${head} text-[1.75rem] sm:text-[2rem] lg:mt-3`}>ხშირი კითხვები</h2>
              <div className="mt-5 border-t border-white/12">
                {faq.map((f) => (
                  <details key={f.q} className="demo-acc tour-faq border-b border-white/12">
                    <summary className="flex min-h-14 items-center justify-between gap-4 py-4 text-[15.5px] font-semibold">
                      {f.q}
                      <span className="relative grid size-8 shrink-0 place-items-center rounded-full ring-1 ring-white/20" aria-hidden="true">
                        <span className="absolute h-[1.5px] w-3 rounded-full bg-current" />
                        <span className="tour-plus-v absolute h-3 w-[1.5px] rounded-full bg-current" />
                      </span>
                    </summary>
                    <p className="pr-10 pb-5 text-[15px] leading-relaxed text-white/70">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Booking + meeting point ---------- */}
        <section id="book" className="scroll-mt-16 border-t border-white/10 py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16 lg:px-10">
            <div data-reveal>
              <h2 className={h2}>ადგილის დაჯავშნა</h2>
              <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-white/65">
                შეავსეთ ფორმა და 30 წუთში დაგირეკავთ (09:00–21:00). დეპოზიტს მხოლოდ მას შემდეგ იხდით, რაც ადგილს დაგიდასტურებთ.
              </p>
              <form data-demo-form className="mt-8 grid gap-4 sm:grid-cols-2">
                <Field label="ტური">
                  <span className="relative block">
                    <select name="tour" className={`${field} tour-select pr-10`} defaultValue="kazbegi">
                      <option value="kazbegi">ყაზბეგი — 120 ₾</option>
                      <option value="kakheti">კახეთი — 150 ₾</option>
                      <option value="svaneti">სვანეთი, 3 დღე — 690 ₾</option>
                      <option value="batumi">ბათუმი, 2 დღე — 420 ₾</option>
                      <option value="private">ინდივიდუალური ტური</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-white/50" aria-hidden="true" />
                  </span>
                </Field>
                <Field label="თარიღი">
                  <input type="date" name="date" className={field} />
                </Field>
                <Field label="რამდენი ხართ">
                  <span className="relative block">
                    <select name="people" className={`${field} tour-select pr-10`} defaultValue="2">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={n}>
                          {n} ადამიანი
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-white/50" aria-hidden="true" />
                  </span>
                </Field>
                <Field label="სახელი">
                  <input type="text" name="name" autoComplete="given-name" placeholder="მაგ. ნინო" className={field} />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="ტელეფონი">
                    <input type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="+995" className={field} />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="შენიშვნა (არასავალდებულო)">
                    <textarea
                      name="note"
                      rows={3}
                      placeholder="მაგ. სასტუმროდან აყვანა, საბავშვო სავარძელი, ვეგეტარიანული სადილი"
                      className={`${field} h-auto resize-none py-3 leading-relaxed`}
                    />
                  </Field>
                </div>
                <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
                  <button type="submit" className={`${btnMain} h-[3.25rem] px-8`}>
                    მოთხოვნის გაგზავნა
                  </button>
                  <button type="button" data-demo-action="whatsapp" className={`${btnGhost} h-[3.25rem]`}>
                    <WhatsAppIcon className="size-[18px] text-[#e8b04b]" />
                    ან მოგვწერეთ WhatsApp-ზე
                  </button>
                </div>
              </form>
            </div>

            <div data-reveal style={delay(100)}>
              <h3 className={`${head} text-[1.75rem] sm:text-[2rem] lg:mt-3`}>შეხვედრის ადგილი</h3>
              <RealMap
                lat={41.6934}
                lon={44.8015}
                label="შეხვედრის ადგილი"
                query="თავისუფლების მოედანი, თბილისი"
                className="mt-5 aspect-[4/3] rounded-2xl bg-[#1a1f1c] lg:aspect-[3/2] ring-1 ring-white/10"
                mapClassName="[filter:invert(.92)_hue-rotate(180deg)_saturate(.5)_brightness(.9)]"
                buttonClassName="bg-[#e8b04b] text-[#0a0d0b]"
              />
              <p className="mt-5 text-[15px] leading-relaxed text-white/75">
                <span className="font-semibold text-white">თავისუფლების მოედანი, პუშკინის სკვერთან.</span> მოდით გასვლამდე 10–15 წუთით ადრე —
                მიკროავტობუსს წინა მინაზე „ქარავანი“ აწერია. ტურის წინა საღამოს გიდი თავის ნომერს მოგწერთ.
              </p>
              <ul className="mt-6 space-y-3.5 border-t border-white/10 pt-6 text-[15px]">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-[#e8b04b]" aria-hidden="true" />
                  <button type="button" data-demo-action="call" className="text-left font-semibold transition hover:text-[#e8b04b]">
                    {DEMO_PHONE}
                  </button>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-[#e8b04b]" aria-hidden="true" />
                  <span>
                    ყოველდღე 09:00–21:00
                    <span className="block">
                      <OpenNow hours={phoneHours} className="text-[14px] text-white/60" />
                    </span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-[#e8b04b]" aria-hidden="true" />
                  <span className="text-white/75">ოფისი: კოტე აფხაზის ქუჩა, ძველი თბილისი</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#070908]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-10">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[14.5px] leading-relaxed text-white/55">ერთდღიანი და მრავალდღიანი ტურები თბილისიდან, 2016 წლიდან.</p>
          </div>
          <div>
            <h2 className={small}>ტურები</h2>
            <ul className="mt-3 space-y-2 text-[14.5px]">
              {tours.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="text-white/75 transition hover:text-white">
                    {t.name} <span className="text-white/60">· {t.price} ₾</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={small}>კონტაქტი</h2>
            <ul className="mt-3 space-y-2 text-[14.5px] text-white/75">
              <li>
                <button type="button" data-demo-action="call" className="font-semibold text-white transition hover:text-[#e8b04b]">
                  {DEMO_PHONE}
                </button>
              </li>
              <li>ყოველდღე 09:00–21:00</li>
              <li>კოტე აფხაზის ქუჩა, თბილისი</li>
            </ul>
          </div>
          <p className="border-t border-white/10 pt-6 text-[13px] text-white/45 sm:col-span-2 lg:col-span-3">
            © ქარავანი · ფასები მითითებულია ლარში, ერთ ადამიანზე
          </p>
        </div>
      </footer>

      <CallBar className="bg-[#0a0d0b]/92 backdrop-blur" callClassName="text-white ring-1 ring-white/25" whatsappClassName="bg-[#e8b04b] text-[#0a0d0b]" />
      <DemoRuntime demo="ქარავანი" />
    </div>
  )
}
