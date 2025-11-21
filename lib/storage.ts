const STORAGE_KEYS = {
  SPOTS: "spots",
  EVENTS: "events",
  DEALS: "deals",
  REVIEWS: "reviews",
  BOOKMARKS: "bookmarks",
}

interface Spot {
  id: number
  title: string
  description: string
  category: string
  lat: string
  lng: string
  address: string
}

interface Event {
  id: number
  title: string
  date: string
  location: string
  description?: string
}

interface Deal {
  id: number
  title: string
  business: string
  discount: string
  description: string
  validUntil: string
}

interface Review {
  spotId: number
  rating: number
  comment: string
  createdAt: string
}

const mockSpots: Spot[] = [
  {
    id: 1,
    title: "Hidden Rooftop Cafe",
    description: "A cozy rooftop cafe with great views of the city skyline and incredible coffee.",
    category: "cafe",
    lat: "23.7808",
    lng: "90.2794",
    address: "Dhanmondi, Dhaka",
  },
  {
    id: 2,
    title: "Street Food Haven",
    description: "The best street food in the city. Try their signature dumplings and noodles.",
    category: "restaurant",
    lat: "23.8103",
    lng: "90.4125",
    address: "Gulshan, Dhaka",
  },
  {
    id: 3,
    title: "Central Park Trails",
    description: "Beautiful walking trails with native plants and peaceful natural spaces.",
    category: "park",
    lat: "23.8219",
    lng: "90.3281",
    address: "Banani, Dhaka",
  },
  {
    id: 4,
    title: "Contemporary Art Gallery",
    description: "Showcasing modern and contemporary works from emerging local artists.",
    category: "art",
    lat: "23.7596",
    lng: "90.3831",
    address: "Mirpur, Dhaka",
  },
]

const mockEvents: Event[] = [
  {
    id: 1,
    title: "Weekend Art Fair",
    date: "2025-11-28",
    location: "Gulshan 2",
    description: "A vibrant art fair featuring local artists, crafts, and live performances.",
  },
  {
    id: 2,
    title: "Food & Music Festival",
    date: "2025-12-05",
    location: "Banani Park",
    description: "Celebrate local cuisine and music with live bands and food stalls.",
  },
]

const mockDeals: Deal[] = [
  {
    id: 1,
    title: "Coffee Discount",
    business: "Hidden Rooftop Cafe",
    discount: "20%",
    description: "Get 20% off on all beverages every Tuesday and Wednesday.",
    validUntil: "2025-12-31",
  },
  {
    id: 2,
    title: "Dinner Special",
    business: "Street Food Haven",
    discount: "Buy 2 Get 1",
    description: "Buy any two items and get one free every weekend.",
    validUntil: "2025-12-15",
  },
]

export const useLocalStorage = () => {
  const getSpots = (): Spot[] => {
    if (typeof window === "undefined") return mockSpots
    const stored = localStorage.getItem(STORAGE_KEYS.SPOTS)
    return stored ? JSON.parse(stored) : mockSpots
  }

  const getEvents = (): Event[] => {
    if (typeof window === "undefined") return mockEvents
    const stored = localStorage.getItem(STORAGE_KEYS.EVENTS)
    return stored ? JSON.parse(stored) : mockEvents
  }

  const getDeals = (): Deal[] => {
    if (typeof window === "undefined") return mockDeals
    const stored = localStorage.getItem(STORAGE_KEYS.DEALS)
    return stored ? JSON.parse(stored) : mockDeals
  }

  const getReviews = (spotId: number): Review[] => {
    if (typeof window === "undefined") return []
    const stored = localStorage.getItem(STORAGE_KEYS.REVIEWS)
    if (!stored) return []
    const allReviews = JSON.parse(stored)
    return allReviews.filter((r: Review) => r.spotId === spotId)
  }

  const getBookmarks = (): number[] => {
    if (typeof window === "undefined") return []
    const stored = localStorage.getItem(STORAGE_KEYS.BOOKMARKS)
    return stored ? JSON.parse(stored) : []
  }

  const addSpot = (spot: Spot) => {
    if (typeof window === "undefined") return
    const spots = getSpots()
    spots.push(spot)
    localStorage.setItem(STORAGE_KEYS.SPOTS, JSON.stringify(spots))
  }

  const addEvent = (event: Event) => {
    if (typeof window === "undefined") return
    const events = getEvents()
    events.push(event)
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events))
  }

  const addDeal = (deal: Deal) => {
    if (typeof window === "undefined") return
    const deals = getDeals()
    deals.push(deal)
    localStorage.setItem(STORAGE_KEYS.DEALS, JSON.stringify(deals))
  }

  const addReview = (review: Review) => {
    if (typeof window === "undefined") return
    const reviews = localStorage.getItem(STORAGE_KEYS.REVIEWS)
    const allReviews = reviews ? JSON.parse(reviews) : []
    allReviews.push(review)
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(allReviews))
  }

  const toggleBookmark = (spotId: number) => {
    if (typeof window === "undefined") return
    const bookmarks = getBookmarks()
    const idx = bookmarks.indexOf(spotId)
    if (idx > -1) {
      bookmarks.splice(idx, 1)
    } else {
      bookmarks.push(spotId)
    }
    localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks))
  }

  const isBookmarked = (spotId: number): boolean => {
    return getBookmarks().includes(spotId)
  }

  return {
    getSpots,
    getEvents,
    getDeals,
    getReviews,
    getBookmarks,
    addSpot,
    addEvent,
    addDeal,
    addReview,
    toggleBookmark,
    isBookmarked,
  }
}
