import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { Event, FavoriteEvent, EventConflict } from '@/types/event'
import { doDateRangesOverlap } from '@/lib/utils'

interface FavoritesState {
  favorites: FavoriteEvent[]
  conflicts: EventConflict[]
  
  // Actions
  addFavorite: (event: Event) => void
  removeFavorite: (eventId: string) => void
  toggleFavorite: (event: Event) => boolean
  isFavorite: (eventId: string) => boolean
  clearFavorites: () => void
  detectConflicts: () => void
  getConflictsForEvent: (event: Event) => Event[]
  exportFavorites: () => string
  importFavorites: (json: string) => void
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      conflicts: [],

      addFavorite: (event: Event) => {
        const { favorites } = get()
        
        // Check if already favorited
        if (favorites.some(f => f.eventId === event.id)) {
          return
        }

        const newFavorite: FavoriteEvent = {
          eventId: event.id,
          event,
          addedAt: new Date().toISOString(),
        }

        set({ favorites: [...favorites, newFavorite] })
        get().detectConflicts()
      },

      removeFavorite: (eventId: string) => {
        const { favorites } = get()
        set({ favorites: favorites.filter(f => f.eventId !== eventId) })
        get().detectConflicts()
      },

      toggleFavorite: (event: Event) => {
        const { isFavorite, addFavorite, removeFavorite } = get()
        
        if (isFavorite(event.id)) {
          removeFavorite(event.id)
          return false
        } else {
          addFavorite(event)
          return true
        }
      },

      isFavorite: (eventId: string) => {
        return get().favorites.some(f => f.eventId === eventId)
      },

      clearFavorites: () => {
        set({ favorites: [], conflicts: [] })
      },

      detectConflicts: () => {
        const { favorites } = get()
        const conflicts: EventConflict[] = []

        for (let i = 0; i < favorites.length; i++) {
          for (let j = i + 1; j < favorites.length; j++) {
            const event1 = favorites[i].event
            const event2 = favorites[j].event

            // Skip if either event doesn't have end date
            if (!event1.endDate || !event2.endDate) continue

            const start1 = new Date(event1.startDate)
            const end1 = new Date(event1.endDate)
            const start2 = new Date(event2.startDate)
            const end2 = new Date(event2.endDate)

            if (doDateRangesOverlap(start1, end1, start2, end2)) {
              conflicts.push({
                event1,
                event2,
                overlapStart: new Date(Math.max(start1.getTime(), start2.getTime())).toISOString(),
                overlapEnd: new Date(Math.min(end1.getTime(), end2.getTime())).toISOString(),
              })
            }
          }
        }

        set({ conflicts })
      },

      getConflictsForEvent: (event: Event) => {
        const { favorites } = get()
        const conflicts: Event[] = []

        if (!event.endDate) return conflicts

        const eventStart = new Date(event.startDate)
        const eventEnd = new Date(event.endDate)

        for (const favorite of favorites) {
          if (favorite.eventId === event.id) continue
          if (!favorite.event.endDate) continue

          const favStart = new Date(favorite.event.startDate)
          const favEnd = new Date(favorite.event.endDate)

          if (doDateRangesOverlap(eventStart, eventEnd, favStart, favEnd)) {
            conflicts.push(favorite.event)
          }
        }

        return conflicts
      },

      exportFavorites: () => {
        return JSON.stringify(get().favorites, null, 2)
      },

      importFavorites: (json: string) => {
        try {
          const favorites = JSON.parse(json) as FavoriteEvent[]
          set({ favorites })
          get().detectConflicts()
        } catch (error) {
          console.error('Error importing favorites:', error)
          throw new Error('Invalid favorites data')
        }
      },
    }),
    {
      name: 'event_dashboard_favorites',
      storage: createJSONStorage(() => localStorage),
      // Rehydrate conflicts after loading from storage
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.detectConflicts()
        }
      },
    }
  )
)
