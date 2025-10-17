import { render, screen, fireEvent } from '@testing-library/react'
import EventCard from '@/components/events/EventCard'
import { Event } from '@/types/event'
import { favoritesManager } from '@/lib/favorites'

// Mock the favorites manager
jest.mock('@/lib/favorites', () => ({
  favoritesManager: {
    isFavorite: jest.fn(),
    toggleFavorite: jest.fn(),
  },
}))

describe('EventCard', () => {
  const mockEvent: Event = {
    id: 'test-event-1',
    name: 'Test Concert',
    startDate: '2024-06-15T19:00:00Z',
    endDate: '2024-06-15T22:00:00Z',
    images: [
      {
        url: 'https://example.com/image.jpg',
        ratio: '16_9',
        width: 1024,
        height: 576,
      },
    ],
    venue: {
      name: 'Test Arena',
      address: {
        city: 'New York',
        state: 'NY',
      },
    },
    priceRanges: [
      {
        currency: 'USD',
        min: 50,
        max: 150,
      },
    ],
    classifications: [
      {
        primary: true,
        genre: {
          id: 'KnvZfZ7vAeA',
          name: 'Rock',
        },
        segment: {
          id: 'KZFzniwnSyZfZ7v7nJ',
          name: 'Music',
        },
      },
    ],
  }

  beforeEach(() => {
    jest.clearAllMocks()
    ;(favoritesManager.isFavorite as jest.Mock).mockReturnValue(false)
  })

  it('should render event information correctly', () => {
    render(<EventCard event={mockEvent} />)

    expect(screen.getByText('Test Concert')).toBeInTheDocument()
    expect(screen.getByText(/Test Arena/)).toBeInTheDocument()
    expect(screen.getByText('Rock')).toBeInTheDocument()
    expect(screen.getByText('Music')).toBeInTheDocument()
  })

  it('should display event image', () => {
    render(<EventCard event={mockEvent} />)

    const image = screen.getByAltText('Test Concert')
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', 'https://example.com/image.jpg')
  })

  it('should display price range', () => {
    render(<EventCard event={mockEvent} />)

    expect(screen.getByText(/USD \$50 - \$150/)).toBeInTheDocument()
  })

  it('should call onViewDetails when View Details button is clicked', () => {
    const mockOnViewDetails = jest.fn()
    render(<EventCard event={mockEvent} onViewDetails={mockOnViewDetails} />)

    const viewDetailsButton = screen.getByText('View Details')
    fireEvent.click(viewDetailsButton)

    expect(mockOnViewDetails).toHaveBeenCalledWith(mockEvent)
  })

  it('should toggle favorite when heart icon is clicked', () => {
    ;(favoritesManager.toggleFavorite as jest.Mock).mockReturnValue(true)
    
    render(<EventCard event={mockEvent} />)

    const favoriteButton = screen.getByLabelText('Add to favorites')
    fireEvent.click(favoriteButton)

    expect(favoritesManager.toggleFavorite).toHaveBeenCalledWith(mockEvent)
  })

  it('should show conflict warning when showConflictWarning is true', () => {
    render(<EventCard event={mockEvent} showConflictWarning={true} />)

    expect(screen.getByText('Conflict')).toBeInTheDocument()
  })

  it('should open ticket link in new window', () => {
    const mockEvent = {
      ...mockEvent,
      url: 'https://example.com/tickets',
    }

    window.open = jest.fn()
    render(<EventCard event={mockEvent} />)

    const ticketsButton = screen.getByText('Tickets')
    fireEvent.click(ticketsButton)

    expect(window.open).toHaveBeenCalledWith(
      'https://example.com/tickets',
      '_blank',
      'noopener,noreferrer'
    )
  })
})
