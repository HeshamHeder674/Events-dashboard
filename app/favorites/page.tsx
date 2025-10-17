'use client'

import { useState, useEffect } from 'react'
import { Event, EventConflict } from '@/types/event'
import { useFavoritesStore } from '@/lib/store/useFavoritesStore'
import EventCard from '@/components/events/EventCard'
import EventDetailsModal from '@/components/events/EventDetailsModal'
import Button from '@/components/ui/Button'
import Navbar from '@/components/ui/Navbar'
import { Heart, Calendar, AlertTriangle, Download, Trash2, Filter } from 'lucide-react'
import Link from 'next/link'

type FilterType = 'all' | 'upcoming' | 'conflicts'

export default function FavoritesPage() {
  const { favorites, conflicts, clearFavorites, exportFavorites } = useFavoritesStore()
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState<FilterType>('all')

  // Convert favorites to events array
  const favoriteEvents = favorites.map(f => f.event)

  const handleViewDetails = (event: Event) => {
    setSelectedEvent(event)
    setIsModalOpen(true)
  }

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all favorites?')) {
      clearFavorites()
    }
  }

  const handleExport = () => {
    const json = exportFavorites()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `favorites-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const conflictingEventIds = new Set(
    conflicts.flatMap(c => [c.event1.id, c.event2.id])
  )

  // Filter favorites based on active filter
  const filteredFavorites = favoriteEvents.filter(event => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'upcoming') {
      return new Date(event.startDate) > new Date()
    }
    if (activeFilter === 'conflicts') {
      return conflictingEventIds.has(event.id)
    }
    return true
  })

  const upcomingCount = favoriteEvents.filter(e => new Date(e.startDate) > new Date()).length
  const conflictsCount = conflicts.length

  // Debug info (can be removed in production)
  useEffect(() => {
    if (conflicts.length > 0) {
      console.log('Conflicts detected:', conflicts.length)
      console.log('Conflicting event IDs:', Array.from(conflictingEventIds))
      console.log('Filtered favorites count:', filteredFavorites.length)
    }
  }, [conflicts, conflictingEventIds, filteredFavorites.length])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Navbar 
        title="My Favorites" 
        icon={<Heart className="text-red-500 fill-red-500" size={32} />}
        showBackButton={true}
        currentPage="favorites"
      />

      {/* Action Bar */}
      {favoriteEvents.length > 0 && (
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-end items-center gap-2 py-3">
              <Button variant="outline" size="sm" onClick={handleExport}>
                <Download size={18} className="mr-2" />
                Export
              </Button>
              <Button variant="danger" size="sm" onClick={handleClearAll}>
                <Trash2 size={18} className="mr-2" />
                Clear All
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Conflict Warning */}
        {conflicts.length > 0 && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="text-red-600 flex-shrink-0 mt-1" size={24} />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-red-900 mb-2">
                  {conflicts.length} Schedule Conflict{conflicts.length > 1 ? 's' : ''} Detected
                </h3>
                <div className="space-y-3">
                  {conflicts.map((conflict, index) => (
                    <div key={index} className="bg-white rounded-md p-3">
                      <p className="text-sm text-red-800 font-medium mb-1">
                        Conflict {index + 1}:
                      </p>
                      <p className="text-sm text-red-700">
                        <strong>{conflict.event1.name}</strong> overlaps with{' '}
                        <strong>{conflict.event2.name}</strong>
                      </p>
                      <p className="text-xs text-red-600 mt-1">
                        Overlap period: {new Date(conflict.overlapStart).toLocaleString()} -{' '}
                        {new Date(conflict.overlapEnd).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filter Dropdown */}
        {favoriteEvents.length > 0 && (
          <div className="mb-6 flex items-center gap-3">
            <div className="flex items-center gap-2 text-gray-700">
              <Filter size={20} />
              <span className="font-medium">Filter:</span>
            </div>
            <select
              value={activeFilter}
              onChange={(e) => setActiveFilter(e.target.value as FilterType)}
              className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer hover:border-gray-400 transition-colors"
            >
              <option value="all">All Events ({favoriteEvents.length})</option>
              <option value="upcoming">Upcoming Events ({upcomingCount})</option>
              <option value="conflicts" disabled={conflictsCount === 0}>
                Events with Conflicts ({conflictsCount})
              </option>
            </select>
          </div>
        )}

        {/* Stats */}
        {favoriteEvents.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-3">
                <Heart className="text-red-500" size={24} />
                <div>
                  <p className="text-sm text-gray-600">Total Favorites</p>
                  <p className="text-2xl font-bold text-gray-900">{favoriteEvents.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-3">
                <Calendar className="text-blue-500" size={24} />
                <div>
                  <p className="text-sm text-gray-600">Upcoming Events</p>
                  <p className="text-2xl font-bold text-gray-900">{upcomingCount}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-3">
                <AlertTriangle className="text-red-500" size={24} />
                <div>
                  <p className="text-sm text-gray-600">Conflicts</p>
                  <p className="text-2xl font-bold text-gray-900">{conflictsCount}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Favorites List */}
        {favoriteEvents.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="mx-auto text-gray-300 mb-4" size={64} />
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">
              No favorites yet
            </h3>
            <p className="text-gray-600 mb-6">
              Start adding events to your favorites to see them here
            </p>
            <Link href="/">
              <Button variant="primary">
                Browse Events
              </Button>
            </Link>
          </div>
        ) : filteredFavorites.length === 0 ? (
          <div className="text-center py-16">
            <Filter className="mx-auto text-gray-300 mb-4" size={64} />
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">
              No events match this filter
            </h3>
            <p className="text-gray-600 mb-6">
              {activeFilter === 'upcoming' && 'No upcoming events in your favorites'}
              {activeFilter === 'conflicts' && 'No scheduling conflicts detected'}
            </p>
            <Button variant="outline" onClick={() => setActiveFilter('all')}>
              View All Favorites
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFavorites.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onViewDetails={handleViewDetails}
                showConflictWarning={conflictingEventIds.has(event.id)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Event Details Modal */}
      <EventDetailsModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
        }}
      />
    </div>
  )
}
