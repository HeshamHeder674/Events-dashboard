'use client'

import { Event } from '@/types/event'
import { X, Calendar, MapPin, ExternalLink, Heart, AlertTriangle } from 'lucide-react'
import Button from '@/components/ui/Button'
import { formatDateTime } from '@/lib/utils'
import { useFavoritesStore } from '@/lib/store/useFavoritesStore'
import { useState, useEffect } from 'react'

interface EventDetailsModalProps {
  event: Event | null
  isOpen: boolean
  onClose: () => void
}

export default function EventDetailsModal({ event, isOpen, onClose }: EventDetailsModalProps) {
  const { isFavorite, toggleFavorite, getConflictsForEvent } = useFavoritesStore()
  const [conflicts, setConflicts] = useState<Event[]>([])
  
  const favorite = event ? isFavorite(event.id) : false

  useEffect(() => {
    if (event) {
      setConflicts(getConflictsForEvent(event))
    }
  }, [event, getConflictsForEvent])

  const handleToggleFavorite = () => {
    if (event) {
      toggleFavorite(event)
      setConflicts(getConflictsForEvent(event))
    }
  }

  if (!isOpen || !event) return null

  const primaryImage = event.images?.find(img => img.ratio === '16_9') || event.images?.[0]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header with image */}
        {primaryImage && (
          <div className="relative h-64 w-full overflow-hidden">
            <img
              src={primaryImage.url}
              alt={event.name}
              className="w-full h-full object-cover"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>
          </div>
        )}

        <div className="p-6">
          {/* Title and favorite button */}
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-3xl font-bold flex-1">{event.name}</h2>
            <button
              onClick={handleToggleFavorite}
              className="ml-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart
                size={28}
                className={favorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}
              />
            </button>
          </div>

          {/* Conflict warning */}
          {conflicts.length > 0 && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertTriangle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-semibold text-red-900 mb-1">
                    Schedule Conflict Detected
                  </h4>
                  <p className="text-sm text-red-800">
                    This event overlaps with {conflicts.length} other favorited event{conflicts.length > 1 ? 's' : ''}:
                  </p>
                  <ul className="mt-2 space-y-1">
                    {conflicts.map(conflict => (
                      <li key={conflict.id} className="text-sm text-red-800">
                        • {conflict.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Classifications */}
          {event.classifications && event.classifications.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {event.classifications[0].segment && (
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                  {event.classifications[0].segment.name}
                </span>
              )}
              {event.classifications[0].genre && (
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {event.classifications[0].genre.name}
                </span>
              )}
              {event.classifications[0].subGenre && (
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {event.classifications[0].subGenre.name}
                </span>
              )}
            </div>
          )}

          {/* Date and time */}
          <div className="space-y-3 mb-6">
            <div className="flex items-start gap-3">
              <Calendar className="text-gray-600 flex-shrink-0 mt-1" size={20} />
              <div>
                <p className="font-medium text-gray-900">Date & Time</p>
                <p className="text-gray-600">{formatDateTime(event.startDate)}</p>
                {event.endDate && (
                  <p className="text-gray-600 text-sm">
                    Ends: {formatDateTime(event.endDate)}
                  </p>
                )}
              </div>
            </div>

            {/* Venue */}
            {event.venue && (
              <div className="flex items-start gap-3">
                <MapPin className="text-gray-600 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-medium text-gray-900">Venue</p>
                  <p className="text-gray-600">{event.venue.name}</p>
                  {event.venue.address && (
                    <p className="text-gray-600 text-sm">
                      {event.venue.address.line1 && `${event.venue.address.line1}, `}
                      {event.venue.address.city && `${event.venue.address.city}, `}
                      {event.venue.address.state && `${event.venue.address.state} `}
                      {event.venue.address.postalCode}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Price range */}
          {event.priceRanges && event.priceRanges.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold text-lg mb-2">Pricing</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-2xl font-bold text-gray-900">
                  {event.priceRanges[0].currency} ${event.priceRanges[0].min} - ${event.priceRanges[0].max}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {event.priceRanges[0].type || 'Standard pricing'}
                </p>
              </div>
            </div>
          )}

          {/* Description */}
          {event.description && (
            <div className="mb-6">
              <h3 className="font-semibold text-lg mb-2">About This Event</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{event.description}</p>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Close
            </Button>
            {event.url && (
              <Button
                variant="primary"
                onClick={() => window.open(event.url, '_blank', 'noopener,noreferrer')}
                className="flex-1"
              >
                <ExternalLink size={20} className="mr-2" />
                Get Tickets
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
