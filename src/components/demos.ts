/** დემო საიტების ფერები და ტექსტები, რომლებიც მოკაპებში და ნამუშევრების ბარათებში ჩანს. */

export type DemoTheme = 'rose' | 'coffee' | 'teal' | 'forest'

export type Demo = {
  name: string
  domain: string
  kicker: string
  headline: string
  cta: string
  links: [string, string, string]
  services: [string, string, string]
  bg: string
  fg: string
  soft: string
  accent: string
  photo: string
}

export const demos: Record<DemoTheme, Demo> = {
  rose: {
    name: 'შენი სალონი',
    domain: 'shenisaloni.ge',
    kicker: 'სილამაზის სალონი',
    headline: 'სილამაზე, რომელიც გიხდება',
    cta: 'დაჯავშნე',
    links: ['სერვისები', 'გალერეა', 'კონტაქტი'],
    services: ['თმა', 'ფრჩხილები', 'მაკიაჟი'],
    bg: '#fbf4f1',
    fg: '#2a1f1d',
    soft: '#f1e0d9',
    accent: '#9c4632',
    photo: 'linear-gradient(140deg,#f3d6c8 0%,#d9a08a 45%,#9c5a47 100%)',
  },
  coffee: {
    name: 'შენი კაფე',
    domain: 'shenikafe.ge',
    kicker: 'კაფე · საცხობი',
    headline: 'ყავა, რომელსაც დაუბრუნდები',
    cta: 'მენიუ',
    links: ['მენიუ', 'ჩვენ შესახებ', 'მისამართი'],
    services: ['ყავა', 'დესერტები', 'საუზმე'],
    bg: '#f8f3ec',
    fg: '#24170f',
    soft: '#eadccb',
    accent: '#6f4126',
    photo: 'linear-gradient(150deg,#ecd3b4 0%,#b07a4f 50%,#4f301c 100%)',
  },
  teal: {
    name: 'შენი კლინიკა',
    domain: 'shenikliniki.ge',
    kicker: 'სტომატოლოგია',
    headline: 'ღიმილი, რომელსაც ენდობი',
    cta: 'ჩაეწერე',
    links: ['მომსახურება', 'ექიმები', 'კონტაქტი'],
    services: ['მკურნალობა', 'ჰიგიენა', 'იმპლანტი'],
    bg: '#f2f8f8',
    fg: '#10282b',
    soft: '#d6ecec',
    accent: '#0b6b6f',
    photo: 'linear-gradient(150deg,#d4efed 0%,#7cc0bd 50%,#1f6e72 100%)',
  },
  forest: {
    name: 'შენი ტური',
    domain: 'shenituri.ge',
    kicker: 'ტურები საქართველოში',
    headline: 'მთები, რომლებიც დაგამახსოვრდება',
    cta: 'აირჩიე ტური',
    links: ['ტურები', 'გალერეა', 'კონტაქტი'],
    services: ['ლაშქრობა', 'ღვინის ტური', 'ექსკურსია'],
    bg: '#f3f6f0',
    fg: '#17261a',
    soft: '#dde8d6',
    accent: '#2f6b3a',
    photo: 'linear-gradient(180deg,#bcd7ef 0%,#e3e7df 70%,#f2e2c9 100%)',
  },
}
