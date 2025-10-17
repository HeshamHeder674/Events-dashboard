'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Event, EventSearchParams } from '@/types/event'
import { ticketmasterAPI } from '@/lib/api/ticketmaster'
import SearchBar from '@/components/events/SearchBar'
import EventList from '@/components/events/EventList'
import EventDetailsModal from '@/components/events/EventDetailsModal'
import Pagination from '@/components/ui/Pagination'
import Navbar from '@/components/ui/Navbar'

export default function Home() {
  const [searchParams, setSearchParams] = useState<EventSearchParams>({ countryCode: 'US' })
  const [currentPage, setCurrentPage] = useState(0)
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const { data, isLoading, error } = useQuery({
    queryKey: ['events', searchParams, currentPage],
    queryFn: () => ticketmasterAPI.searchEvents({ ...searchParams, page: currentPage }),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  const handleSearch = (params: EventSearchParams) => {
    setSearchParams(params)
    setCurrentPage(0)
  }

  const handleViewDetails = (event: Event) => {
    setSelectedEvent(event)
    setIsModalOpen(true)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <Navbar currentPage="home" />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Discover Amazing Events
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Search and explore thousands of events from concerts to sports, theater to festivals.
            Find your next unforgettable experience.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">
              {error instanceof Error ? error.message : 'An error occurred while fetching events'}
            </p>
          </div>
        )}

        {/* Results Info */}
        {data && !isLoading && (
          <div className="mb-4 text-sm text-gray-600">
            Showing {data.data.length} of {data.page?.totalElements || 0} events
            {data.page && data.page.totalPages > 1 && (
              <span> (Page {currentPage + 1} of {data.page.totalPages})</span>
            )}
          </div>
        )}

        {/* Event List */}
        <EventList
          events={data?.data || []}
          isLoading={isLoading}
          onViewDetails={handleViewDetails}
        />

        {/* Pagination */}
        {data?.page && (
          <Pagination
            currentPage={currentPage}
            totalPages={data.page.totalPages}
            onPageChange={handlePageChange}
            isLoading={isLoading}
          />
        )}
      </main>

      {/* Event Details Modal */}
      <EventDetailsModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              Event Dashboard - Powered by Ticketmaster API
            </p>
            <p className="text-sm">
              Built with Next.js, TypeScript, and Tailwind CSS
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
