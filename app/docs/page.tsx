'use client'

import Button from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import Navbar from '@/components/ui/Navbar'
import { FileText, Search, Heart, Calendar, AlertTriangle, Code, Database, Shield } from 'lucide-react'
import Link from 'next/link'

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Navbar 
        title="Documentation" 
        icon={<FileText className="text-blue-600" size={32} />}
        showBackButton={true}
        currentPage="docs"
      />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Event Dashboard Documentation</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none">
            <p className="text-gray-700">
              Welcome to the Event Dashboard! This application helps you discover, search, and manage events
              from the Ticketmaster API. Browse concerts, sports events, theater shows, and more.
            </p>
          </CardContent>
        </Card>

        {/* Features */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar size={24} />
              Features
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <Search size={20} className="text-blue-600" />
                  Event Search
                </h3>
                <p className="text-gray-700 mb-2">
                  Search for events using keywords, location, and date filters:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Search by keyword (artist, venue, event type)</li>
                  <li>Filter by city and state</li>
                  <li>Filter by date range</li>
                  <li>Pagination support for browsing large result sets</li>
                  <li>Real-time search with debouncing</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <Heart size={20} className="text-red-600" />
                  Favorites Management
                </h3>
                <p className="text-gray-700 mb-2">
                  Save events you're interested in:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Add/remove events from favorites with one click</li>
                  <li>View all favorited events in one place</li>
                  <li>Favorites persist in browser local storage</li>
                  <li>Export favorites as JSON</li>
                  <li>Clear all favorites at once</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <AlertTriangle size={20} className="text-yellow-600" />
                  Conflict Detection
                </h3>
                <p className="text-gray-700 mb-2">
                  Automatically detect scheduling conflicts:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Identifies overlapping events in your favorites</li>
                  <li>Visual warnings on conflicting events</li>
                  <li>Detailed conflict information with overlap times</li>
                  <li>Real-time conflict updates</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* How to Use */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>How to Use</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3">1. Setup</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700 mb-2">
                    Get a free API key from Ticketmaster:
                  </p>
                  <ol className="list-decimal list-inside text-sm text-gray-700 space-y-1 ml-4">
                    <li>Visit <a href="https://developer.ticketmaster.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">developer.ticketmaster.com</a></li>
                    <li>Create a free account</li>
                    <li>Generate an API key</li>
                    <li>Add it to your <code className="bg-gray-200 px-1 rounded">.env.local</code> file</li>
                  </ol>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">2. Search for Events</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Enter keywords in the search bar (e.g., "Taylor Swift", "NBA", "Broadway")</li>
                  <li>Use advanced filters to narrow by location and date</li>
                  <li>Browse results and click on events for more details</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">3. Manage Favorites</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Click the heart icon on any event to add it to favorites</li>
                  <li>Visit the Favorites page to see all saved events</li>
                  <li>Check for scheduling conflicts automatically</li>
                  <li>Export your favorites for backup</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">4. Purchase Tickets</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Click "Get Tickets" or "Tickets" button on any event</li>
                  <li>You'll be redirected to Ticketmaster's official site</li>
                  <li>Complete your purchase securely on Ticketmaster</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technical Details */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code size={24} />
              Technical Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Technology Stack</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li><strong>Framework:</strong> Next.js 15 (App Router)</li>
                  <li><strong>Language:</strong> TypeScript</li>
                  <li><strong>Styling:</strong> Tailwind CSS</li>
                  <li><strong>Data Fetching:</strong> TanStack Query (React Query)</li>
                  <li><strong>API:</strong> Ticketmaster Discovery API</li>
                  <li><strong>Icons:</strong> Lucide React</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Database size={20} />
                  Data Storage
                </h3>
                <p className="text-gray-700 mb-2">
                  Favorites are stored locally in your browser using localStorage:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>No server-side storage required</li>
                  <li>Data persists across browser sessions</li>
                  <li>Clearing browser data will remove favorites</li>
                  <li>Export feature allows backup</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Shield size={20} />
                  Security Features
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>API keys stored in environment variables</li>
                  <li>Client-side rate limiting and debouncing</li>
                  <li>XSS protection via sanitization</li>
                  <li>Secure external link handling (noopener, noreferrer)</li>
                  <li>Input validation on all search parameters</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* API Information */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>API Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Ticketmaster Discovery API</h3>
                <p className="text-gray-700 mb-2">
                  This application uses the Ticketmaster Discovery API v2 to fetch event data.
                </p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-900 mb-2">
                    <strong>Rate Limits:</strong>
                  </p>
                  <ul className="list-disc list-inside text-sm text-blue-800 space-y-1 ml-4">
                    <li>5,000 API calls per day (free tier)</li>
                    <li>5 requests per second</li>
                    <li>Rate limiting handled automatically by the app</li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Supported Event Types</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Music concerts and festivals</li>
                  <li>Sports events (NBA, NFL, MLB, NHL, etc.)</li>
                  <li>Theater and Broadway shows</li>
                  <li>Family events and attractions</li>
                  <li>Arts and cultural events</li>
                  <li>And many more...</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Troubleshooting */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Troubleshooting</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">No events found</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Try broadening your search criteria</li>
                  <li>Check if the date range is too narrow</li>
                  <li>Try searching without location filters first</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">API errors</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Verify your API key is correctly set in .env.local</li>
                  <li>Check the Health page for API connectivity</li>
                  <li>Ensure you haven't exceeded rate limits</li>
                  <li>Try refreshing the page</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Favorites not saving</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Ensure cookies and site data are enabled</li>
                  <li>Check if you're in private/incognito mode</li>
                  <li>Try clearing browser cache and reloading</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Support */}
        <Card>
          <CardHeader>
            <CardTitle>Support & Resources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold mb-2">Useful Links</h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      Ticketmaster API Documentation
                    </a>
                  </li>
                  <li>
                    <Link href="/health" className="text-blue-600 hover:underline">
                      System Health Check
                    </Link>
                  </li>
                  <li>
                    <Link href="/favorites" className="text-blue-600 hover:underline">
                      My Favorites
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
