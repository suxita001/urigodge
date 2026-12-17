import type { CategoryId, CuisineId, DayKey, DishTag, NeighborhoodId } from './types'

export const neighborhoods: Record<NeighborhoodId, string> = {
  'old-tbilisi': 'ძველი თბილისი',
  sololaki: 'სოლოლაკი',
  mtatsminda: 'მთაწმინდა',
  vera: 'ვერა',
  vake: 'ვაკე',
  saburtalo: 'საბურთალო',
  chugureti: 'ჩუღურეთი',
  avlabari: 'ავლაბარი',
  ortachala: 'ორთაჭალა',
  isani: 'ისანი',
  didube: 'დიდუბე',
  dighomi: 'დიღომი',
  gldani: 'გლდანი',
}

/** Rough centre of each district, for "near me" when a place has no exact coordinates. */
export const districtCentres: Record<NeighborhoodId, { lat: number; lng: number }> = {
  'old-tbilisi': { lat: 41.6915, lng: 44.8073 },
  sololaki: { lat: 41.6902, lng: 44.7995 },
  mtatsminda: { lat: 41.6962, lng: 44.7925 },
  vera: { lat: 41.7052, lng: 44.7893 },
  vake: { lat: 41.7088, lng: 44.7652 },
  saburtalo: { lat: 41.7262, lng: 44.7505 },
  chugureti: { lat: 41.7178, lng: 44.8008 },
  avlabari: { lat: 41.6932, lng: 44.8155 },
  ortachala: { lat: 41.6752, lng: 44.8203 },
  isani: { lat: 41.6898, lng: 44.8402 },
  didube: { lat: 41.7402, lng: 44.7795 },
  dighomi: { lat: 41.7705, lng: 44.7598 },
  gldani: { lat: 41.7898, lng: 44.8105 },
}

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371
  const dLat = ((b.lat - a.lat) * Math.PI) / 180
  const dLng = ((b.lng - a.lng) * Math.PI) / 180
  const h = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

export const cuisines: Record<CuisineId, string> = {
  georgian: 'ქართული',
  european: 'ევროპული',
  italian: 'იტალიური',
  french: 'ფრანგული',
  spanish: 'ესპანური',
  mediterranean: 'ხმელთაშუაზღვური',
  asian: 'აზიური',
  japanese: 'იაპონური',
  chinese: 'ჩინური',
  korean: 'კორეული',
  thai: 'ტაილანდური',
  indian: 'ინდური',
  turkish: 'თურქული',
  'middle-eastern': 'ახლო აღმოსავლური',
  mexican: 'მექსიკური',
  american: 'ამერიკული',
  ukrainian: 'უკრაინული',
  international: 'საერთაშორისო',
  fusion: 'ფიუჟენი',
  seafood: 'ზღვის პროდუქტები',
  steakhouse: 'სტეიკჰაუსი',
  bbq: 'მაყალი და გრილი',
  'street-food': 'ქუჩის საკვები',
  'fast-food': 'სწრაფი კვება',
  vegetarian: 'ვეგეტარიანული',
  vegan: 'ვეგანური',
  healthy: 'ჯანსაღი',
  bakery: 'საცხობი',
  desserts: 'დესერტები',
  breakfast: 'საუზმე',
  'wine-bar': 'ღვინის ბარი',
  pub: 'პაბი',
}

export const categories: Record<CategoryId, string> = {
  restaurant: 'რესტორანი',
  cafe: 'კაფე',
  bar: 'ბარი',
  burger: 'ბურგერები',
  pizza: 'პიცერია',
  georgian: 'ქართული რესტორანი',
  asian: 'აზიური რესტორანი',
  dessert: 'საკონდიტრო',
  coffee: 'ყავის სახლი',
}

/** Shortcuts people actually search by. Each matches on the stored category and cuisines. */
export type CollectionId =
  | 'georgian'
  | 'italian'
  | 'burgers'
  | 'steak'
  | 'asian'
  | 'sushi'
  | 'seafood'
  | 'vegan'
  | 'desserts'
  | 'coffee'
  | 'wine'
  | 'bars'
  | 'mediterranean'
  | 'mexican'

export type Collection = {
  id: CollectionId
  label: string
  /** lucide icon name, see CollectionIcon. */
  icon: string
  cuisines: CuisineId[]
  categories: CategoryId[]
}

export const collections: Collection[] = [
  { id: 'georgian', label: 'ქართული', icon: 'CookingPot', cuisines: ['georgian'], categories: ['georgian'] },
  { id: 'italian', label: 'იტალიური', icon: 'Pizza', cuisines: ['italian'], categories: ['pizza'] },
  { id: 'burgers', label: 'ბურგერები', icon: 'Hamburger', cuisines: ['american', 'fast-food'], categories: ['burger'] },
  { id: 'steak', label: 'სტეიკი და გრილი', icon: 'Beef', cuisines: ['steakhouse', 'bbq'], categories: [] },
  { id: 'asian', label: 'აზიური', icon: 'Soup', cuisines: ['asian', 'chinese', 'korean', 'thai', 'indian'], categories: ['asian'] },
  { id: 'sushi', label: 'სუში', icon: 'Fish', cuisines: ['japanese'], categories: [] },
  { id: 'seafood', label: 'ზღვის პროდუქტები', icon: 'Shell', cuisines: ['seafood'], categories: [] },
  { id: 'vegan', label: 'ვეგანური', icon: 'Leaf', cuisines: ['vegan', 'vegetarian', 'healthy'], categories: [] },
  { id: 'desserts', label: 'დესერტები', icon: 'CakeSlice', cuisines: ['desserts', 'bakery'], categories: ['dessert'] },
  { id: 'coffee', label: 'ყავა და საუზმე', icon: 'Coffee', cuisines: ['breakfast'], categories: ['coffee', 'cafe'] },
  { id: 'wine', label: 'ღვინის ბარები', icon: 'Wine', cuisines: ['wine-bar'], categories: [] },
  { id: 'bars', label: 'ბარები', icon: 'Martini', cuisines: ['pub'], categories: ['bar'] },
  { id: 'mediterranean', label: 'ხმელთაშუა\u00ADზღვური', icon: 'Salad', cuisines: ['mediterranean', 'middle-eastern', 'turkish', 'spanish'], categories: [] },
  { id: 'mexican', label: 'მექსიკური', icon: 'Flame', cuisines: ['mexican'], categories: [] },
]

export const collectionById = Object.fromEntries(collections.map((c) => [c.id, c])) as Record<CollectionId, Collection>

export function inCollection(v: { category: CategoryId; cuisines: CuisineId[] }, id: CollectionId): boolean {
  const c = collectionById[id]
  if (!c) return false
  return c.categories.includes(v.category) || v.cuisines.some((x) => c.cuisines.includes(x))
}

export const features: Record<string, string> = {
  terrace: 'ტერასა',
  garden: 'ეზო',
  view: 'ხედი ქალაქზე',
  wifi: 'Wi‑Fi',
  parking: 'პარკინგი',
  kids: 'ბავშვებისთვის',
  'live-music': 'ცოცხალი მუსიკა',
  'private-room': 'დახურული დარბაზი',
  card: 'ბარათით გადახდა',
  'pet-friendly': 'ცხოველებთან ერთად',
  wheelchair: 'ეტლით მისაწვდომი',
  'vegan-options': 'ვეგანური კერძები',
  'smoking-area': 'მწეველთა ზონა',
  breakfast: 'საუზმე',
  delivery: 'მიტანა',
  takeaway: 'წასაღები',
  wine: 'ღვინის ბარათი',
}

export const dishTags: Record<DishTag, string> = {
  popular: 'პოპულარული',
  spicy: 'ცხარე',
  vegan: 'ვეგანური',
  vegetarian: 'ვეგეტარიანული',
  new: 'ახალი',
}

export const dayKeys: DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']

export const dayNames: Record<DayKey, string> = {
  mon: 'ორშაბათი',
  tue: 'სამშაბათი',
  wed: 'ოთხშაბათი',
  thu: 'ხუთშაბათი',
  fri: 'პარასკევი',
  sat: 'შაბათი',
  sun: 'კვირა',
}

export const dayShort: Record<DayKey, string> = { mon: 'ორშ', tue: 'სამ', wed: 'ოთხ', thu: 'ხუთ', fri: 'პარ', sat: 'შაბ', sun: 'კვი' }

export const months = ['იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი', 'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი']

export const priceLabels: Record<1 | 2 | 3, string> = { 1: 'ხელმისაწვდომი', 2: 'საშუალო', 3: 'პრემიუმი' }
