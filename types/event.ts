/**
 * Core Event type representing an event from the API
 */
export interface Event {
  id: string
  name: string
  description?: string
  startDate: string
  endDate?: string
  url?: string
  images?: EventImage[]
  venue?: Venue
  priceRanges?: PriceRange[]
  classifications?: Classification[]
  recurrence?: RecurrenceRule
}

/**
 * Event image data
 */
export interface EventImage {
  url: string
  ratio?: string
  width?: number
  height?: number
}

/**
 * Venue information
 */
export interface Venue {
  name: string
  address?: {
    line1?: string
    line2?: string
    city?: string
    state?: string
    postalCode?: string
    country?: string
  }
  location?: {
    latitude?: string
    longitude?: string
  }
}

/**
 * Price range for events
 */
export interface PriceRange {
  type?: string
  currency?: string
  min?: number
  max?: number
}

/**
 * Event classification (genre, segment, etc.)
 */
export interface Classification {
  primary?: boolean
  segment?: {
    id: string
    name: string
  }
  genre?: {
    id: string
    name: string
  }
  subGenre?: {
    id: string
    name: string
  }
}

/**
 * Recurrence rule for recurring events
 */
export interface RecurrenceRule {
  frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY'
  interval?: number
  count?: number
  until?: string
  byDay?: string[]
}

/**
 * Expanded event instance from recurrence
 */
export interface EventInstance extends Event {
  originalEventId: string
  instanceDate: string
}

/**
 * Favorite event stored locally
 */
export interface FavoriteEvent {
  eventId: string
  event: Event
  addedAt: string
}

/**
 * Event conflict detection result
 */
export interface EventConflict {
  event1: Event
  event2: Event
  overlapStart: string
  overlapEnd: string
}

/**
 * Search parameters for events
 */
export interface EventSearchParams {
  keyword?: string
  city?: string
  stateCode?: string
  countryCode?: string
  startDateTime?: string
  endDateTime?: string
  classificationName?: string
  page?: number
  size?: number
}

/**
 * API response wrapper
 */
export interface ApiResponse<T> {
  data: T
  page?: {
    size: number
    totalElements: number
    totalPages: number
    number: number
  }
}

/**
 * Ticketmaster API Event Response
 */
export interface TicketmasterEvent {
  id: string
  name: string
  type?: string
  url?: string
  locale?: string
  images?: TicketmasterImage[]
  sales?: {
    public?: {
      startDateTime?: string
      endDateTime?: string
    }
  }
  dates?: {
    start?: {
      localDate?: string
      localTime?: string
      dateTime?: string
    }
    end?: {
      localDate?: string
      localTime?: string
      dateTime?: string
    }
    timezone?: string
  }
  classifications?: TicketmasterClassification[]
  priceRanges?: TicketmasterPriceRange[]
  info?: string
  pleaseNote?: string
  _embedded?: {
    venues?: TicketmasterVenue[]
  }
}

export interface TicketmasterImage {
  ratio?: string
  url: string
  width: number
  height: number
  fallback: boolean
}

export interface TicketmasterVenue {
  name: string
  type?: string
  id: string
  url?: string
  locale?: string
  postalCode?: string
  timezone?: string
  city?: {
    name: string
  }
  state?: {
    name: string
    stateCode: string
  }
  country?: {
    name: string
    countryCode: string
  }
  address?: {
    line1?: string
    line2?: string
  }
  location?: {
    longitude?: string
    latitude?: string
  }
}

export interface TicketmasterClassification {
  primary: boolean
  segment?: {
    id: string
    name: string
  }
  genre?: {
    id: string
    name: string
  }
  subGenre?: {
    id: string
    name: string
  }
  type?: {
    id: string
    name: string
  }
  subType?: {
    id: string
    name: string
  }
}

export interface TicketmasterPriceRange {
  type: string
  currency: string
  min: number
  max: number
}

export interface TicketmasterApiResponse {
  _embedded?: {
    events?: TicketmasterEvent[]
  }
  _links?: any
  page?: {
    size: number
    totalElements: number
    totalPages: number
    number: number
  }
}
