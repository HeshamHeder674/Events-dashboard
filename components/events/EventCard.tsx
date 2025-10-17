'use client'

import { Event } from '@/types/event'
import { Card, CardContent, CardFooter } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { Heart, MapPin, Calendar, ExternalLink, AlertTriangle } from 'lucide-react'
import { formatDateTime } from '@/lib/utils'
import { useFavoritesStore } from '@/lib/store/useFavoritesStore'

interface EventCardProps {
  event: Event
  onViewDetails?: (event: Event) => void
  showConflictWarning?: boolean
}

export default function EventCard({ event, onViewDetails, showConflictWarning }: EventCardProps) {
  const { isFavorite, toggleFavorite } = useFavoritesStore()
  const favorite = isFavorite(event.id)

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleFavorite(event)
  }

  const handleCardClick = () => {
    if (onViewDetails) {
      onViewDetails(event)
    }
  }

  const primaryImage = event.images?.find(img => img.ratio === '16_9') || event.images?.[0]

  return (
    <Card 
      className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer flex flex-col gap-1"
      onClick={handleCardClick}
    >
      {primaryImage && (
        <div className="relative h-48 w-full overflow-hidden bg-gray-200">
          <img
            src={primaryImage.url}
            alt={event.name}
            className="w-full h-full object-cover"
          />
          {showConflictWarning && (
            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-md flex items-center gap-1 text-sm">
              <AlertTriangle size={16} />
              <span>Conflict</span>
            </div>
          )}
        </div>
      )}
      
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold line-clamp-2 flex-1">
            {event.name}
          </h3>
          <button
            onClick={handleToggleFavorite}
            className="ml-2 p-1 hover:bg-gray-100 rounded-full transition-colors"
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              size={20}
              className={favorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}
            />
          </button>
        </div>

        {event.classifications && event.classifications.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {event.classifications[0].genre && (
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                {event.classifications[0].genre.name}
              </span>
            )}
            {event.classifications[0].segment && (
              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                {event.classifications[0].segment.name}
              </span>
            )}
          </div>
        )}

        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-start gap-2">
            <Calendar size={16} className="mt-0.5 flex-shrink-0" />
            <span>{formatDateTime(event.startDate)}</span>
          </div>
          
          {event.venue && (
            <div className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 flex-shrink-0" />
              <span className="line-clamp-2">
                {event.venue.name}
                {event.venue.address?.city && `, ${event.venue.address.city}`}
                {event.venue.address?.state && `, ${event.venue.address.state}`}
              </span>
            </div>
          )}

          {event.priceRanges && event.priceRanges.length > 0 && (
            <div className="text-sm font-medium text-gray-900">
              {event.priceRanges[0].currency} ${event.priceRanges[0].min} - ${event.priceRanges[0].max}
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2 mt-auto">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={(e) => {
            e.stopPropagation()
            if (onViewDetails) onViewDetails(event)
          }}
        >
          View Details
        </Button>
        {event.url && (
          <Button
            variant="primary"
            size="sm"
            className="flex-1"
            onClick={(e) => {
              e.stopPropagation()
              window.open(event.url, '_blank', 'noopener,noreferrer')
            }}
          >
            <ExternalLink size={16} className="mr-1" />
            Tickets
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
