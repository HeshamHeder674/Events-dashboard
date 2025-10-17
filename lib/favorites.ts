// import { Event, FavoriteEvent, EventConflict } from '@/types/event'
// import { doDateRangesOverlap } from './utils'

// const FAVORITES_STORAGE_KEY = 'event_dashboard_favorites'

// /**
//  * Favorites management with local storage persistence
//  */
// export class FavoritesManager {
//   /**
//    * Get all favorite events from local storage
//    */
//   getFavorites(): FavoriteEvent[] {
//     if (typeof window === 'undefined') return []
    
//     try {
//       const stored = localStorage.getItem(FAVORITES_STORAGE_KEY)
//       return stored ? JSON.parse(stored) : []
//     } catch (error) {
//       console.error('Error loading favorites:', error)
//       return []
//     }
//   }

//   /**
//    * Save favorites to local storage
//    */
//   private saveFavorites(favorites: FavoriteEvent[]): void {
//     if (typeof window === 'undefined') return
    
//     try {
//       localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites))
//     } catch (error) {
//       console.error('Error saving favorites:', error)
//     }
//   }

//   /**
//    * Add an event to favorites
//    */
//   addFavorite(event: Event): void {
//     const favorites = this.getFavorites()
    
//     // Check if already favorited
//     if (favorites.some(f => f.eventId === event.id)) {
//       return
//     }
    
//     const newFavorite: FavoriteEvent = {
//       eventId: event.id,
//       event,
//       addedAt: new Date().toISOString(),
//     }
    
//     favorites.push(newFavorite)
//     this.saveFavorites(favorites)
//   }

//   /**
//    * Remove an event from favorites
//    */
//   removeFavorite(eventId: string): void {
//     const favorites = this.getFavorites()
//     const filtered = favorites.filter(f => f.eventId !== eventId)
//     this.saveFavorites(filtered)
//   }

//   /**
//    * Check if an event is favorited
//    */
//   isFavorite(eventId: string): boolean {
//     return this.getFavorites().some(f => f.eventId === eventId)
//   }

//   /**
//    * Toggle favorite status
//    */
//   toggleFavorite(event: Event): boolean {
//     if (this.isFavorite(event.id)) {
//       this.removeFavorite(event.id)
//       return false
//     } else {
//       this.addFavorite(event)
//       return true
//     }
//   }

//   /**
//    * Clear all favorites
//    */
//   clearFavorites(): void {
//     this.saveFavorites([])
//   }

//   /**
//    * Detect conflicts between favorited events
//    */
//   detectConflicts(): EventConflict[] {
//     const favorites = this.getFavorites()
//     const conflicts: EventConflict[] = []

//     for (let i = 0; i < favorites.length; i++) {
//       for (let j = i + 1; j < favorites.length; j++) {
//         const event1 = favorites[i].event
//         const event2 = favorites[j].event

//         // Skip if either event doesn't have end date
//         if (!event1.endDate || !event2.endDate) continue

//         const start1 = new Date(event1.startDate)
//         const end1 = new Date(event1.endDate)
//         const start2 = new Date(event2.startDate)
//         const end2 = new Date(event2.endDate)

//         if (doDateRangesOverlap(start1, end1, start2, end2)) {
//           conflicts.push({
//             event1,
//             event2,
//             overlapStart: new Date(Math.max(start1.getTime(), start2.getTime())).toISOString(),
//             overlapEnd: new Date(Math.min(end1.getTime(), end2.getTime())).toISOString(),
//           })
//         }
//       }
//     }

//     return conflicts
//   }

//   /**
//    * Get conflicts for a specific event
//    */
//   getConflictsForEvent(event: Event): Event[] {
//     const favorites = this.getFavorites()
//     const conflicts: Event[] = []

//     if (!event.endDate) return conflicts

//     const eventStart = new Date(event.startDate)
//     const eventEnd = new Date(event.endDate)

//     for (const favorite of favorites) {
//       if (favorite.eventId === event.id) continue
//       if (!favorite.event.endDate) continue

//       const favStart = new Date(favorite.event.startDate)
//       const favEnd = new Date(favorite.event.endDate)

//       if (doDateRangesOverlap(eventStart, eventEnd, favStart, favEnd)) {
//         conflicts.push(favorite.event)
//       }
//     }

//     return conflicts
//   }

//   /**
//    * Export favorites as JSON
//    */
//   exportFavorites(): string {
//     return JSON.stringify(this.getFavorites(), null, 2)
//   }

//   /**
//    * Import favorites from JSON
//    */
//   importFavorites(json: string): void {
//     try {
//       const favorites = JSON.parse(json) as FavoriteEvent[]
//       this.saveFavorites(favorites)
//     } catch (error) {
//       console.error('Error importing favorites:', error)
//       throw new Error('Invalid favorites data')
//     }
//   }
// }

// export const favoritesManager = new FavoritesManager()
