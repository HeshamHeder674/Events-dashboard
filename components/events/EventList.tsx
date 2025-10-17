'use client'

import { Event } from '@/types/event'
import EventCard from './EventCard'
import { Loader2 } from 'lucide-react'
import { useFavoritesStore } from '@/lib/store/useFavoritesStore'
import { useState, useEffect } from 'react'

interface EventListProps {
  events: Event[]
  isLoading?: boolean
  onViewDetails?: (event: Event) => void
}

export default function EventList({ events, isLoading, onViewDetails }: EventListProps) {
  const conflicts = useFavoritesStore(state => state.conflicts)
  const [conflictingEventIds, setConflictingEventIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    // Detect conflicts and mark events
    const ids = new Set<string>()
    
    conflicts.forEach(conflict => {
      ids.add(conflict.event1.id)
      ids.add(conflict.event2.id)
    })
    
    setConflictingEventIds(ids)
  }, [events, conflicts])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    )
  }

  if (events.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🎭</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          No events found
        </h3>
        <p className="text-gray-600">
          Try adjusting your search criteria or browse popular events
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onViewDetails={onViewDetails}
          showConflictWarning={conflictingEventIds.has(event.id)}
        />
      ))}
    </div>
  )
}
