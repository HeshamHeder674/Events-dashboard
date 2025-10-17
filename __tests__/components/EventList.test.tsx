import { render, screen } from '@testing-library/react'
import EventList from '@/components/events/EventList'
import { Event } from '@/types/event'

// Mock EventCard component
jest.mock('@/components/events/EventCard', () => {
  return function MockEventCard({ event }: { event: Event }) {
    return <div data-testid={`event-card-${event.id}`}>{event.name}</div>
  }
})

// Mock favorites manager
jest.mock('@/lib/favorites', () => ({
  favoritesManager: {
    detectConflicts: jest.fn(() => []),
  },
}))

describe('EventList', () => {
  const mockEvents: Event[] = [
    {
      id: 'event1',
      name: 'Event 1',
      startDate: '2024-01-01T10:00:00Z',
    },
    {
      id: 'event2',
      name: 'Event 2',
      startDate: '2024-01-02T10:00:00Z',
    },
    {
      id: 'event3',
      name: 'Event 3',
      startDate: '2024-01-03T10:00:00Z',
    },
  ]

  it('should render all events', () => {
    render(<EventList events={mockEvents} />)

    expect(screen.getByTestId('event-card-event1')).toBeInTheDocument()
    expect(screen.getByTestId('event-card-event2')).toBeInTheDocument()
    expect(screen.getByTestId('event-card-event3')).toBeInTheDocument()
  })

  it('should show loading spinner when isLoading is true', () => {
    render(<EventList events={[]} isLoading={true} />)

    const spinner = document.querySelector('.animate-spin')
    expect(spinner).toBeInTheDocument()
  })

  it('should show empty state when no events', () => {
    render(<EventList events={[]} isLoading={false} />)

    expect(screen.getByText('No events found')).toBeInTheDocument()
    expect(screen.getByText(/Try adjusting your search criteria/)).toBeInTheDocument()
  })

  it('should not show empty state when loading', () => {
    render(<EventList events={[]} isLoading={true} />)

    expect(screen.queryByText('No events found')).not.toBeInTheDocument()
  })

  it('should render events in a grid layout', () => {
    const { container } = render(<EventList events={mockEvents} />)

    const grid = container.querySelector('.grid')
    expect(grid).toBeInTheDocument()
    expect(grid).toHaveClass('grid-cols-1', 'md:grid-cols-2', 'lg:grid-cols-3')
  })
})
