/* ------------------------------------------------------------------ Firestore (stored) shape
 * The `restaurants` collection keeps the shape the security rules and the earlier admin used.
 * Everything the site shows is read through `toVenue()` (src/lib/venue-model.ts).
 */

export type Localized = { ka: string; en: string }

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'
export type DayHours = { open: string; close: string; closed?: boolean }
export type OpeningHours = Partial<Record<DayKey, DayHours>>

export type CategoryId = 'restaurant' | 'cafe' | 'bar' | 'burger' | 'pizza' | 'georgian' | 'asian' | 'dessert' | 'coffee'

export type CuisineId =
  | 'georgian'
  | 'european'
  | 'italian'
  | 'french'
  | 'spanish'
  | 'mediterranean'
  | 'asian'
  | 'japanese'
  | 'chinese'
  | 'korean'
  | 'thai'
  | 'indian'
  | 'turkish'
  | 'middle-eastern'
  | 'mexican'
  | 'american'
  | 'ukrainian'
  | 'international'
  | 'fusion'
  | 'seafood'
  | 'steakhouse'
  | 'bbq'
  | 'street-food'
  | 'fast-food'
  | 'vegetarian'
  | 'vegan'
  | 'healthy'
  | 'bakery'
  | 'desserts'
  | 'breakfast'
  | 'wine-bar'
  | 'pub'

export type NeighborhoodId =
  | 'old-tbilisi'
  | 'sololaki'
  | 'mtatsminda'
  | 'vera'
  | 'vake'
  | 'saburtalo'
  | 'chugureti'
  | 'avlabari'
  | 'ortachala'
  | 'isani'
  | 'didube'
  | 'dighomi'
  | 'gldani'

export type PriceLevel = 1 | 2 | 3

export type DishTag = 'popular' | 'spicy' | 'vegan' | 'vegetarian' | 'new'

export type StoredMenuItem = {
  id: string
  name: Localized
  description: Localized
  price: number
  image?: string
  available?: boolean
  tags?: DishTag[]
  options?: { id: string; name: Localized; kind: string; options: { id: string; name: Localized; price: number }[] }[]
}

export type StoredMenuCategory = { id: string; name: Localized; items: StoredMenuItem[] }

export type StoredOffer = {
  id: string
  title: Localized
  text: Localized
  /** Short label on the card, e.g. "−20%". */
  badge?: string
  /** When it runs, in words, e.g. "ორშაბათი–ოთხშაბათი, 12:00–16:00". */
  when?: string
  /** Last day, YYYY-MM-DD. */
  until?: string
  image?: string
  active: boolean
}

export type StoredBranch = {
  id: string
  name: Localized
  address: Localized
  phone?: string
  coordinates?: { lat: number; lng: number }
  mapsUrl?: string
  openingHours?: OpeningHours
  isMain?: boolean
}

export type BookingAccess = { enabled: boolean; floorPlan?: boolean }

export type BookingPrefs = {
  autoConfirm: boolean
  durationMinutes: number
  slotMinutes: number
  maxParty: number
  daysAhead: number
}

export const DEFAULT_BOOKING_PREFS: BookingPrefs = { autoConfirm: false, durationMinutes: 120, slotMinutes: 30, maxParty: 12, daysAhead: 14 }

export type StoredRestaurant = {
  slug: string
  name: Localized
  description: Localized
  shortDescription: Localized
  category: CategoryId
  cuisine: CuisineId[]
  priceLevel: PriceLevel
  /** Average bill per person in lari, [from, to]. */
  avgCheck?: [number, number]
  images: string[]
  coverImage: string
  logo?: string
  address: Localized
  neighborhood: NeighborhoodId | ''
  phone: string
  website?: string
  socialLinks?: { instagram?: string; facebook?: string }
  coordinates?: { lat: number; lng: number }
  mapsUrl?: string
  openingHours?: OpeningHours
  branches?: StoredBranch[]
  menu: StoredMenuCategory[]
  offers?: StoredOffer[]
  features: string[]
  qrEnabled?: boolean
  popularity?: number
  home?: { featured?: boolean; banner?: boolean }
  booking?: BookingAccess
  bookingPrefs?: Partial<BookingPrefs>
  status: 'published' | 'draft'
  createdAt?: unknown
  createdBy?: string
  updatedAt?: unknown
}

/* ------------------------------------------------------------------ What the pages use */

export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  image?: string
  available: boolean
  tags: DishTag[]
  /** Variants and extras in words, e.g. "დიდი — 24 ₾". */
  options: string[]
}

export type MenuSection = { id: string; name: string; items: MenuItem[] }

export type Offer = {
  id: string
  title: string
  text: string
  badge?: string
  when?: string
  until?: string
  image?: string
}

export type Branch = {
  id: string
  name: string
  address: string
  phone?: string
  mapsUrl?: string
  hours?: OpeningHours
  main: boolean
}

export type Booking = BookingPrefs & { enabled: boolean }

export type Venue = {
  id: string
  slug: string
  /** Sample content, not a real business. */
  demo: boolean
  name: string
  tagline: string
  description: string
  category: CategoryId
  cuisines: CuisineId[]
  district?: NeighborhoodId
  address: string
  phone?: string
  website?: string
  instagram?: string
  facebook?: string
  mapsUrl?: string
  coords?: { lat: number; lng: number }
  priceLevel: PriceLevel
  avgCheck?: [number, number]
  /** Only sample restaurants carry a rating for now; real ratings come with reviews. */
  rating?: number
  hours?: OpeningHours
  branches: Branch[]
  cover?: string
  gallery: string[]
  menu: MenuSection[]
  offers: Offer[]
  features: string[]
  popularity: number
  featured: boolean
  booking: Booking
}

/** The small version of a venue sent to the browser for lists, filters and search. */
export type VenueSummary = {
  slug: string
  demo: boolean
  name: string
  tagline: string
  category: CategoryId
  cuisines: CuisineId[]
  district?: NeighborhoodId
  coords?: { lat: number; lng: number }
  priceLevel: PriceLevel
  avgCheck?: [number, number]
  rating?: number
  hours?: OpeningHours
  cover?: string
  offer?: string
  bookable: boolean
  popularity: number
  featured: boolean
  dishes: string[]
}

export type ReservationStatus = 'pending' | 'confirmed' | 'declined' | 'cancelled'

export type Reservation = {
  id: string
  restaurantId: string
  restaurantName: string
  mode: 'table' | 'form'
  date: string
  start: string
  end?: string
  partySize: number
  name: string
  phone: string
  note: string
  status: ReservationStatus
  managerNote?: string
  createdBy: string
  createdAt: Date | null
}

export type Role = 'user' | 'restaurant_manager' | 'admin' | 'super_admin'

export type Profile = {
  uid: string
  name: string
  email: string
  phone?: string
  role: Role
  status: string
  managedRestaurantIds: string[]
}
