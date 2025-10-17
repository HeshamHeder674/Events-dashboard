import axios, { AxiosError } from 'axios'
import {
  Event,
  EventSearchParams,
  TicketmasterApiResponse,
  TicketmasterEvent,
  ApiResponse,
} from '@/types/event'

const TICKETMASTER_API_BASE = 'https://app.ticketmaster.com/discovery/v2'
const API_KEY = process.env.NEXT_PUBLIC_TICKETMASTER_API_KEY

/**
 * Ticketmaster API client with rate limiting and error handling
 */
class TicketmasterAPI {
  private lastRequestTime = 0
  private minRequestInterval = 200 // 5 requests per second max

  /**
   * Rate limiting wrapper
   */
  private async rateLimit(): Promise<void> {
    const now = Date.now()
    const timeSinceLastRequest = now - this.lastRequestTime
    
    if (timeSinceLastRequest < this.minRequestInterval) {
      await new Promise(resolve => 
        setTimeout(resolve, this.minRequestInterval - timeSinceLastRequest)
      )
    }
    
    this.lastRequestTime = Date.now()
  }

  /**
   * Transform Ticketmaster event to our Event type
   */
  private transformEvent(tmEvent: TicketmasterEvent): Event {
    const venue = tmEvent._embedded?.venues?.[0]
    
    return {
      id: tmEvent.id,
      name: tmEvent.name,
      description: tmEvent.info || tmEvent.pleaseNote,
      startDate: tmEvent.dates?.start?.dateTime || 
                 `${tmEvent.dates?.start?.localDate}T${tmEvent.dates?.start?.localTime || '00:00:00'}`,
      endDate: tmEvent.dates?.end?.dateTime || 
               (tmEvent.dates?.end?.localDate ? 
                `${tmEvent.dates?.end?.localDate}T${tmEvent.dates?.end?.localTime || '23:59:59'}` : 
                undefined),
      url: tmEvent.url,
      images: tmEvent.images?.map(img => ({
        url: img.url,
        ratio: img.ratio,
        width: img.width,
        height: img.height,
      })),
      venue: venue ? {
        name: venue.name,
        address: {
          line1: venue.address?.line1,
          line2: venue.address?.line2,
          city: venue.city?.name,
          state: venue.state?.stateCode,
          postalCode: venue.postalCode,
          country: venue.country?.countryCode,
        },
        location: venue.location ? {
          latitude: venue.location.latitude,
          longitude: venue.location.longitude,
        } : undefined,
      } : undefined,
      priceRanges: tmEvent.priceRanges?.map(pr => ({
        type: pr.type,
        currency: pr.currency,
        min: pr.min,
        max: pr.max,
      })),
      classifications: tmEvent.classifications?.map(c => ({
        primary: c.primary,
        segment: c.segment,
        genre: c.genre,
        subGenre: c.subGenre,
      })),
    }
  }

  /**
   * Search for events with parameters
   */
  async searchEvents(params: EventSearchParams): Promise<ApiResponse<Event[]>> {
    if (!API_KEY) {
      throw new Error('Ticketmaster API key is not configured')
    }

    await this.rateLimit()

    try {
      const queryParams: Record<string, string> = {
        apikey: API_KEY,
        size: (params.size || 20).toString(),
        page: (params.page || 0).toString(),
      }

      if (params.keyword) queryParams.keyword = params.keyword
      if (params.city) queryParams.city = params.city
      if (params.stateCode) queryParams.stateCode = params.stateCode
      if (params.countryCode) queryParams.countryCode = params.countryCode
      if (params.startDateTime) queryParams.startDateTime = params.startDateTime
      if (params.endDateTime) queryParams.endDateTime = params.endDateTime
      if (params.classificationName) queryParams.classificationName = params.classificationName

      console.log('Fetching events from Ticketmaster:', queryParams)

      const response = await axios.get<TicketmasterApiResponse>(
        `${TICKETMASTER_API_BASE}/events.json`,
        {
          params: queryParams,
          timeout: 10000,
        }
      )

      const events = response.data._embedded?.events?.map(e => this.transformEvent(e)) || []

      return {
        data: events,
        page: response.data.page,
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError
        
        if (axiosError.response?.status === 429) {
          throw new Error('Rate limit exceeded. Please try again later.')
        }
        
        if (axiosError.response?.status === 401) {
          throw new Error('Invalid API key. Please check your configuration.')
        }
        
        if (axiosError.code === 'ECONNABORTED') {
          throw new Error('Request timeout. Please try again.')
        }
        
        console.error('Ticketmaster API error:', axiosError.response?.data || axiosError.message)
        throw new Error('Failed to fetch events. Please try again later.')
      }
      
      console.error('Unexpected error:', error)
      throw new Error('An unexpected error occurred.')
    }
  }

  /**
   * Get event details by ID
   */
  async getEventById(eventId: string): Promise<Event> {
    if (!API_KEY) {
      throw new Error('Ticketmaster API key is not configured')
    }

    await this.rateLimit()

    try {
      const response = await axios.get<TicketmasterEvent>(
        `${TICKETMASTER_API_BASE}/events/${eventId}.json`,
        {
          params: { apikey: API_KEY },
          timeout: 10000,
        }
      )

      return this.transformEvent(response.data)
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError
        
        if (axiosError.response?.status === 404) {
          throw new Error('Event not found.')
        }
        
        console.error('Ticketmaster API error:', axiosError.response?.data || axiosError.message)
        throw new Error('Failed to fetch event details.')
      }
      
      throw new Error('An unexpected error occurred.')
    }
  }

  /**
   * Check API health
   */
  async checkHealth(): Promise<{ status: 'healthy' | 'unhealthy'; message: string }> {
    if (!API_KEY) {
      return {
        status: 'unhealthy',
        message: 'API key is not configured',
      }
    }

    try {
      await this.rateLimit()
      
      await axios.get(`${TICKETMASTER_API_BASE}/events.json`, {
        params: {
          apikey: API_KEY,
          size: 1,
        },
        timeout: 5000,
      })

      return {
        status: 'healthy',
        message: 'Ticketmaster API is accessible',
      }
    } catch (error) {
      return {
        status: 'unhealthy',
        message: 'Failed to connect to Ticketmaster API',
      }
    }
  }
}

export const ticketmasterAPI = new TicketmasterAPI()
