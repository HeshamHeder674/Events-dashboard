import { FavoritesManager } from '@/lib/favorites'
import { Event } from '@/types/event'

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString()
    },
    removeItem: (key: string) => {
      delete store[key]
    },
    clear: () => {
      store = {}
    },
  }
})()

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

describe('FavoritesManager', () => {
  let favoritesManager: FavoritesManager

  const mockEvent1: Event = {
    id: 'event1',
    name: 'Test Event 1',
    startDate: '2024-01-01T10:00:00Z',
    endDate: '2024-01-01T12:00:00Z',
  }

  const mockEvent2: Event = {
    id: 'event2',
    name: 'Test Event 2',
    startDate: '2024-01-01T11:00:00Z',
    endDate: '2024-01-01T13:00:00Z',
  }

  const mockEvent3: Event = {
    id: 'event3',
    name: 'Test Event 3',
    startDate: '2024-01-02T10:00:00Z',
    endDate: '2024-01-02T12:00:00Z',
  }

  beforeEach(() => {
    localStorageMock.clear()
    favoritesManager = new FavoritesManager()
  })

  describe('addFavorite', () => {
    it('should add an event to favorites', () => {
      favoritesManager.addFavorite(mockEvent1)
      const favorites = favoritesManager.getFavorites()

      expect(favorites).toHaveLength(1)
      expect(favorites[0].eventId).toBe('event1')
      expect(favorites[0].event.name).toBe('Test Event 1')
    })

    it('should not add duplicate events', () => {
      favoritesManager.addFavorite(mockEvent1)
      favoritesManager.addFavorite(mockEvent1)
      const favorites = favoritesManager.getFavorites()

      expect(favorites).toHaveLength(1)
    })
  })

  describe('removeFavorite', () => {
    it('should remove an event from favorites', () => {
      favoritesManager.addFavorite(mockEvent1)
      favoritesManager.addFavorite(mockEvent2)
      
      favoritesManager.removeFavorite('event1')
      const favorites = favoritesManager.getFavorites()

      expect(favorites).toHaveLength(1)
      expect(favorites[0].eventId).toBe('event2')
    })
  })

  describe('isFavorite', () => {
    it('should return true for favorited events', () => {
      favoritesManager.addFavorite(mockEvent1)
      expect(favoritesManager.isFavorite('event1')).toBe(true)
    })

    it('should return false for non-favorited events', () => {
      expect(favoritesManager.isFavorite('event1')).toBe(false)
    })
  })

  describe('toggleFavorite', () => {
    it('should add event if not favorited', () => {
      const result = favoritesManager.toggleFavorite(mockEvent1)
      expect(result).toBe(true)
      expect(favoritesManager.isFavorite('event1')).toBe(true)
    })

    it('should remove event if already favorited', () => {
      favoritesManager.addFavorite(mockEvent1)
      const result = favoritesManager.toggleFavorite(mockEvent1)
      expect(result).toBe(false)
      expect(favoritesManager.isFavorite('event1')).toBe(false)
    })
  })

  describe('detectConflicts', () => {
    it('should detect overlapping events', () => {
      favoritesManager.addFavorite(mockEvent1)
      favoritesManager.addFavorite(mockEvent2)

      const conflicts = favoritesManager.detectConflicts()

      expect(conflicts).toHaveLength(1)
      expect(conflicts[0].event1.id).toBe('event1')
      expect(conflicts[0].event2.id).toBe('event2')
    })

    it('should not detect conflicts for non-overlapping events', () => {
      favoritesManager.addFavorite(mockEvent1)
      favoritesManager.addFavorite(mockEvent3)

      const conflicts = favoritesManager.detectConflicts()

      expect(conflicts).toHaveLength(0)
    })

    it('should handle events without end dates', () => {
      const eventNoEnd: Event = {
        id: 'event4',
        name: 'Test Event 4',
        startDate: '2024-01-01T10:00:00Z',
      }

      favoritesManager.addFavorite(mockEvent1)
      favoritesManager.addFavorite(eventNoEnd)

      const conflicts = favoritesManager.detectConflicts()

      expect(conflicts).toHaveLength(0)
    })
  })

  describe('clearFavorites', () => {
    it('should clear all favorites', () => {
      favoritesManager.addFavorite(mockEvent1)
      favoritesManager.addFavorite(mockEvent2)
      
      favoritesManager.clearFavorites()
      const favorites = favoritesManager.getFavorites()

      expect(favorites).toHaveLength(0)
    })
  })

  describe('exportFavorites', () => {
    it('should export favorites as JSON', () => {
      favoritesManager.addFavorite(mockEvent1)
      const json = favoritesManager.exportFavorites()
      const parsed = JSON.parse(json)

      expect(Array.isArray(parsed)).toBe(true)
      expect(parsed).toHaveLength(1)
      expect(parsed[0].eventId).toBe('event1')
    })
  })
})
